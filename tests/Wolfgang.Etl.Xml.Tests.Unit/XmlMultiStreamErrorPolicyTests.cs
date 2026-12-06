using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Xml;
using System.Xml.Linq;
using Wolfgang.Etl.Abstractions;
using Wolfgang.Etl.ErrorPolicies;
using Wolfgang.Etl.Xml.Tests.Unit.TestModels;
using Xunit;

namespace Wolfgang.Etl.Xml.Tests.Unit;

/// <summary>
/// Per-item error-handling (#11) on the multi-stream extractor and loader. Each stream/record is
/// independent, so an assignable <c>ErrorPolicy</c> (inherited from the base stages, Abstractions
/// 0.21+) can skip or dead-letter a failed record and keep going, instead of aborting the whole run.
/// </summary>
public sealed class XmlMultiStreamErrorPolicyTests
{
    // A record that serializes fine unless Explode is set, in which case the getter throws — so
    // XmlSerializer.Serialize fails for exactly the Explode instances (the loader-side failure).
    public sealed class ConditionalRecord
    {
        public bool Explode { get; set; }

        public string Value
        {
            get => Explode ? throw new InvalidOperationException("boom") : "ok";
            // XmlSerializer requires a public setter to round-trip the property; the
            // value is never read back, so it is deliberately discarded.
            set => _ = value;
        }
    }


    [Fact]
    public void ConditionalRecord_when_not_exploding_returns_ok_and_discards_set()
    {
        var record = new ConditionalRecord { Value = "ignored" };

        Assert.Equal("ok", record.Value);
    }


    // === Extractor: a stream that fails to deserialize ===

    [Fact]
    public async Task Extractor_default_policy_aborts_on_a_bad_stream()
    {
        var streams = new List<Stream> { PersonStream("Alice"), BadStream(), PersonStream("Bob") };
        var extractor = new XmlMultiStreamExtractor<PersonRecord>(streams);

        await Assert.ThrowsAnyAsync<Exception>(async () =>
        {
            await foreach (var _ in extractor.ExtractAsync())
            {
            }
        });
    }


    [Fact]
    public async Task Extractor_Skip_policy_skips_the_bad_stream_and_continues()
    {
        var streams = new List<Stream> { PersonStream("Alice"), BadStream(), PersonStream("Bob") };
        var extractor = new XmlMultiStreamExtractor<PersonRecord>(streams) { ErrorPolicy = ItemErrorPolicy.Skip };

        var got = new List<PersonRecord>();
        await foreach (var record in extractor.ExtractAsync())
        {
            got.Add(record);
        }

        Assert.Equal(new[] { "Alice", "Bob" }, got.Select(p => p.FirstName).ToArray());
        Assert.Equal(1, extractor.CurrentErrorItemCount);
    }


    [Fact]
    public async Task Extractor_dead_letter_policy_captures_the_failed_record()
    {
        var deadLetters = new List<ItemErrorContext>();
        var streams = new List<Stream> { PersonStream("Alice"), BadStream(), PersonStream("Bob") };
        var extractor = new XmlMultiStreamExtractor<PersonRecord>(streams)
        {
            ErrorPolicy = ItemErrorPolicy.SkipAndDeadLetter(deadLetters),
        };

        var got = new List<PersonRecord>();
        await foreach (var record in extractor.ExtractAsync())
        {
            got.Add(record);
        }

        Assert.Equal(2, got.Count);
        var dead = Assert.Single(deadLetters);
        Assert.Equal(2, dead.ItemNumber);              // the second stream (1-based)
        Assert.NotNull(dead.Exception);
    }


    // === Loader: a record that fails to serialize ===

    [Fact]
    public async Task Loader_default_policy_aborts_on_a_bad_record()
    {
        var loader = new XmlMultiStreamLoader<ConditionalRecord>(_ => new MemoryStream());

        await Assert.ThrowsAnyAsync<Exception>(async () =>
            await loader.LoadAsync(new[] { new ConditionalRecord { Explode = true } }.ToAsyncEnumerable()))
            ;
    }


    [Fact]
    public async Task Loader_Skip_policy_skips_the_bad_record_and_loads_the_rest()
    {
        var loader = new XmlMultiStreamLoader<ConditionalRecord>(_ => new MemoryStream())
        {
            ErrorPolicy = ItemErrorPolicy.Skip,
        };

        var items = new[]
        {
            new ConditionalRecord { Explode = false },
            new ConditionalRecord { Explode = true },
            new ConditionalRecord { Explode = false },
        };

        await loader.LoadAsync(items.ToAsyncEnumerable());

        Assert.Equal(2, loader.CurrentItemCount);
        Assert.Equal(1, loader.CurrentErrorItemCount);
    }


    [Fact]
    public async Task Loader_default_policy_when_the_stream_factory_throws_aborts_with_that_exception()
    {
        var loader = new XmlMultiStreamLoader<PersonRecord>(FactoryFailingFor("Bob"));

        await Assert.ThrowsAsync<IOException>(async () =>
            await loader.LoadAsync(People("Alice", "Bob", "Carol").ToAsyncEnumerable()));

        Assert.Equal(1, loader.CurrentItemCount);
        Assert.Equal(0, loader.CurrentErrorItemCount);
    }


    [Fact]
    public async Task Loader_Skip_policy_when_the_stream_factory_throws_skips_that_record_and_loads_the_rest()
    {
        var loader = new XmlMultiStreamLoader<PersonRecord>(FactoryFailingFor("Bob"))
        {
            ErrorPolicy = ItemErrorPolicy.Skip,
        };

        await loader.LoadAsync(People("Alice", "Bob", "Carol").ToAsyncEnumerable());

        Assert.Equal(2, loader.CurrentItemCount);
        Assert.Equal(1, loader.CurrentErrorItemCount);
    }


    [Fact]
    public async Task Loader_dead_letter_policy_when_the_stream_factory_throws_captures_the_item_number_and_exception()
    {
        var deadLetters = new List<ItemErrorContext>();
        var loader = new XmlMultiStreamLoader<PersonRecord>(FactoryFailingFor("Bob"))
        {
            ErrorPolicy = ItemErrorPolicy.SkipAndDeadLetter(deadLetters),
        };

        await loader.LoadAsync(People("Alice", "Bob", "Carol").ToAsyncEnumerable());

        var dead = Assert.Single(deadLetters);
        Assert.Equal(2, dead.ItemNumber);
        Assert.IsType<IOException>(dead.Exception);
    }


    [Fact]
    public async Task Loader_Skip_policy_when_the_stream_factory_throws_OperationCanceledException_propagates_it()
    {
        var loader = new XmlMultiStreamLoader<PersonRecord>(new Func<PersonRecord, Stream>(_ => throw new OperationCanceledException()))
        {
            ErrorPolicy = ItemErrorPolicy.Skip,
        };

        await Assert.ThrowsAsync<OperationCanceledException>(async () =>
            await loader.LoadAsync(People("Alice").ToAsyncEnumerable()));

        Assert.Equal(0, loader.CurrentErrorItemCount);
    }


    [Fact]
    public async Task Loader_Skip_policy_when_the_stream_factory_returns_null_still_throws_InvalidOperationException()
    {
        var loader = new XmlMultiStreamLoader<PersonRecord>(new Func<PersonRecord, Stream>(_ => null!))
        {
            ErrorPolicy = ItemErrorPolicy.Skip,
        };

        await Assert.ThrowsAsync<InvalidOperationException>(async () =>
            await loader.LoadAsync(People("Alice").ToAsyncEnumerable()));
    }


    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task Loader_when_a_record_fails_part_way_leaves_its_destination_visibly_truncated(bool skip)
    {
        var destinations = new List<MemoryStream>();
        Stream Factory(ConditionalRecord _)
        {
            var stream = new MemoryStream();
            destinations.Add(stream);
            return stream;
        }

        var loader = skip
            ? new XmlMultiStreamLoader<ConditionalRecord>(new Func<ConditionalRecord, Stream>(Factory)) { ErrorPolicy = ItemErrorPolicy.Skip }
            : new XmlMultiStreamLoader<ConditionalRecord>(new Func<ConditionalRecord, Stream>(Factory));

        var items = new[] { new ConditionalRecord { Explode = true } }.ToAsyncEnumerable();
        if (skip)
        {
            await loader.LoadAsync(items);
        }
        else
        {
            await Assert.ThrowsAnyAsync<Exception>(async () => await loader.LoadAsync(items));
        }

        var bytes = Assert.Single(destinations).ToArray();
        var content = Encoding.UTF8.GetString(bytes);
        Assert.Contains("<Explode>true</Explode>", content, StringComparison.Ordinal);
        Assert.DoesNotContain("</ConditionalRecord>", content, StringComparison.Ordinal);
        Assert.Throws<XmlException>(() => XDocument.Load(new MemoryStream(bytes)));
    }


    [Fact]
    public async Task Loader_when_a_record_succeeds_writes_a_complete_document()
    {
        var destinations = new List<MemoryStream>();
        var loader = new XmlMultiStreamLoader<ConditionalRecord>
        (
            new Func<ConditionalRecord, Stream>(_ =>
            {
                var stream = new MemoryStream();
                destinations.Add(stream);
                return stream;
            })
        );

        await loader.LoadAsync(new[] { new ConditionalRecord { Explode = false } }.ToAsyncEnumerable());

        var document = XDocument.Load(new MemoryStream(Assert.Single(destinations).ToArray()));
        Assert.Equal("ok", document.Root!.Element("Value")!.Value);
    }


    private static Func<PersonRecord, Stream> FactoryFailingFor(string firstName) =>
        person => string.Equals(person.FirstName, firstName, StringComparison.Ordinal)
            ? throw new IOException($"cannot open the destination for {firstName}")
            : new MemoryStream();


    private static PersonRecord[] People(params string[] firstNames) =>
        firstNames.Select(name => new PersonRecord { FirstName = name, LastName = "X", Age = 1 }).ToArray();


    private static Stream PersonStream(string firstName)
    {
        var record = new PersonRecord { FirstName = firstName, LastName = "X", Age = 1 };
        var serializer = new System.Xml.Serialization.XmlSerializer(typeof(PersonRecord));
        var ms = new MemoryStream();
        serializer.Serialize(ms, record);
        ms.Position = 0;
        return ms;
    }


    private static Stream BadStream() =>
        new MemoryStream(System.Text.Encoding.UTF8.GetBytes("<NotAPersonRecord><garbage/></NotAPersonRecord>"));
}
