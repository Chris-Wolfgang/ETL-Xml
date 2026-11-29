using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using System.Xml;
using System.Xml.Serialization;
using Microsoft.Extensions.Logging.Abstractions;
using Wolfgang.Etl.Xml.Tests.Unit.TestModels;
using Wolfgang.Etl.TestKit.Xunit;
using Xunit;

namespace Wolfgang.Etl.Xml.Tests.Unit;

public class XmlMultiStreamLoaderTests
    : LoaderBaseContractTests
    <
        XmlMultiStreamLoader<PersonRecord>,
        PersonRecord,
        XmlReport
    >
{
    private static readonly IReadOnlyList<PersonRecord> SourceItems = XmlTestData.People;



    protected override XmlMultiStreamLoader<PersonRecord> CreateSut(int itemCount, int maximumItemCount, int skipItemCount, int reportingInterval) =>
        new
        (
            NewMemoryStream,
            new XmlMultiStreamLoaderOptions
            {
                MaximumItemCount = maximumItemCount,
                SkipItemCount = skipItemCount,
                ReportingInterval = reportingInterval,
            }
        );



    protected override IReadOnlyList<PersonRecord> CreateSourceItems() => SourceItems;



    // Shared stream factory: CreateSut invokes it; the constructor-argument tests that never
    // load an item pass it as a method group instead of a lambda that would never run.
    private static Stream NewMemoryStream(PersonRecord _) => new MemoryStream();



    [Fact]
    public async Task LoadAsync_writes_one_xml_document_per_stream()
    {
        var buffers = new List<byte[]>();
        var sut = new XmlMultiStreamLoader<PersonRecord>
        (
            _ =>
            {
                var stream = new CapturingMemoryStream(buffers);
                return stream;
            }
        );

        var items = new List<PersonRecord>
        {
            new() { FirstName = "Alice", LastName = "Smith", Age = 30 },
            new() { FirstName = "Bob", LastName = "Jones", Age = 25 },
        };

        await sut.LoadAsync(items.ToAsyncEnumerable());

        Assert.Equal(2, buffers.Count);

        var serializer = new XmlSerializer(typeof(PersonRecord));

        var person1 = (PersonRecord?)serializer.Deserialize(new MemoryStream(buffers[0]));
        Assert.NotNull(person1);
        Assert.Equal("Alice", person1.FirstName);

        var person2 = (PersonRecord?)serializer.Deserialize(new MemoryStream(buffers[1]));
        Assert.NotNull(person2);
        Assert.Equal("Bob", person2.FirstName);
    }



    [Fact]
    public async Task LoadAsync_when_options_record_is_null_writes_every_record()
    {
        // A null options record keeps every default, IsDryRun = false included: the loader writes.
        var streams = new List<MemoryStream>();
        var sut = new XmlMultiStreamLoader<PersonRecord>
        (
            _ =>
            {
                var stream = new MemoryStream();
                streams.Add(stream);
                return stream;
            },
            (XmlMultiStreamLoaderOptions?)null
        );

        await sut.LoadAsync(new[] { new PersonRecord { FirstName = "Alice", LastName = "Smith", Age = 30 } }.ToAsyncEnumerable());

        Assert.Single(streams);
        Assert.True(streams[0].ToArray().Length > 0);
    }



    [Fact]
    public Task LoadAsync_when_stream_factory_returns_null_throws_InvalidOperationException()
    {
        var sut = new XmlMultiStreamLoader<PersonRecord>(_ => (Stream)null!);

        var items = new List<PersonRecord>
        {
            new() { FirstName = "Alice", LastName = "Smith", Age = 30 },
        };

        return Assert.ThrowsAsync<InvalidOperationException>
        (
            () => sut.LoadAsync(items.ToAsyncEnumerable())
        );
    }



    [Fact]
    public async Task LoadAsync_disposes_streams_after_writing()
    {
        var streams = new List<MemoryStream>();
        var sut = new XmlMultiStreamLoader<PersonRecord>
        (
            _ =>
            {
                var stream = new MemoryStream();
                streams.Add(stream);
                return stream;
            }
        );

        var items = new List<PersonRecord>
        {
            new() { FirstName = "Alice", LastName = "Smith", Age = 30 },
        };

        await sut.LoadAsync(items.ToAsyncEnumerable());

        Assert.Single(streams);
        Assert.Throws<ObjectDisposedException>(() => streams[0].ReadByte());
    }



    [Fact]
    public async Task LoadAsync_when_empty_sequence_creates_no_streams()
    {
        var factory = new CountingStreamFactory();
        var sut = new XmlMultiStreamLoader<PersonRecord>(factory.Create);

        await sut.LoadAsync(AsyncEnumerable.Empty<PersonRecord>());

        Assert.Equal(0, factory.CallCount);
    }



    [Fact]
    public async Task LoadAsync_when_two_items_creates_one_stream_per_item()
    {
        var factory = new CountingStreamFactory();
        var sut = new XmlMultiStreamLoader<PersonRecord>(factory.Create);

        await sut.LoadAsync(SourceItems.Take(2).ToAsyncEnumerable());

        Assert.Equal(2, factory.CallCount);
    }



    [Fact]
    public async Task LoadAsync_when_XmlElement_attributes_writes_mapped_names()
    {
        var buffers = new List<byte[]>();
        var sut = new XmlMultiStreamLoader<XmlAttributePersonRecord>
        (
            _ => new CapturingMemoryStream(buffers)
        );

        var items = new List<XmlAttributePersonRecord>
        {
            new() { FirstName = "Alice", LastName = "Smith", Age = 30 },
        };

        await sut.LoadAsync(items.ToAsyncEnumerable());

        Assert.Single(buffers);
        var content = Encoding.UTF8.GetString(buffers[0]);

        Assert.Contains("<first_name>Alice</first_name>", content, StringComparison.Ordinal);
        Assert.Contains("<last_name>Smith</last_name>", content, StringComparison.Ordinal);
        Assert.DoesNotContain("<FirstName>", content, StringComparison.Ordinal);
    }



    [Fact]
    public async Task LoadAsync_when_writing_a_document_emits_the_default_xsi_and_xsd_declarations()
    {
        var buffers = new List<byte[]>();
        var sut = new XmlMultiStreamLoader<PersonRecord>
        (
            _ => new CapturingMemoryStream(buffers)
        );

        await sut.LoadAsync(SourceItems.Take(1).ToAsyncEnumerable());

        var content = Encoding.UTF8.GetString(Assert.Single(buffers));
        // Pins the documented difference from XmlSingleStreamLoader, which omits both.
        Assert.Contains("xmlns:xsi=", content, StringComparison.Ordinal);
        Assert.Contains("xmlns:xsd=", content, StringComparison.Ordinal);
    }



    [Fact]
    public async Task LoadAsync_round_trips_correctly()
    {
        var buffers = new List<byte[]>();
        var loader = new XmlMultiStreamLoader<PersonRecord>
        (
            _ => new CapturingMemoryStream(buffers)
        );

        var items = new List<PersonRecord>
        {
            new() { FirstName = "Alice", LastName = "Smith", Age = 30 },
        };

        await loader.LoadAsync(items.ToAsyncEnumerable());

        Assert.Single(buffers);

        var extractor = new XmlMultiStreamExtractor<PersonRecord>
        (
            new[] { (Stream)new MemoryStream(buffers[0]) }
        );

        var results = new List<PersonRecord>();
        await foreach (var item in extractor.ExtractAsync())
        {
            results.Add(item);
        }

        Assert.Single(results);
        Assert.Equal("Alice", results[0].FirstName);
        Assert.Equal("Smith", results[0].LastName);
        Assert.Equal(30, results[0].Age);
    }



    [Fact]
    public void Constructor_when_streamFactory_is_null_throws_ArgumentNullException()
    {
        Assert.Throws<ArgumentNullException>
        (
            () => new XmlMultiStreamLoader<PersonRecord>((Func<PersonRecord, Stream>)null!)
        );
    }



    [Fact]
    public async Task Constructor_StreamFactory_Logger_when_logger_is_null_uses_NullLogger()
    {
        // logger is now an optional trailing parameter: null means "no logging"
        // (NullLogger.Instance) rather than an argument error.
        var sut = new XmlMultiStreamLoader<PersonRecord>
        (
            NewMemoryStream,
            logger: null
        );

        await sut.LoadAsync(SourceItems.ToAsyncEnumerable());

        Assert.Equal(SourceItems.Count, sut.CurrentItemCount);
    }



    [Fact]
    public void Constructor_with_settings_when_settings_is_null_throws_ArgumentNullException()
    {
        Assert.Throws<ArgumentNullException>
        (
            () => new XmlMultiStreamLoader<PersonRecord>
            (
                NewMemoryStream,
                writerSettings: null!,
                NullLogger<XmlMultiStreamLoader<PersonRecord>>.Instance
            )
        );
    }



    [Fact]
    public void Internal_constructor_when_streamFactory_is_null_throws_ArgumentNullException()
    {
        Assert.Throws<ArgumentNullException>
        (
            () => new XmlMultiStreamLoader<PersonRecord>
            (
                null!,
                new XmlWriterSettings(),
                new ManualProgressTimer(),
                NullLogger<XmlMultiStreamLoader<PersonRecord>>.Instance
            )
        );
    }



    [Fact]
    public async Task Internal_constructor_when_logger_is_null_uses_NullLogger()
    {
        var sut = new XmlMultiStreamLoader<PersonRecord>
        (
            NewMemoryStream,
            new XmlWriterSettings(),
            new ManualProgressTimer(),
            logger: null
        );

        await sut.LoadAsync(SourceItems.ToAsyncEnumerable());

        // A full run with the NullLogger fallback loads and counts every item.
        Assert.Equal(SourceItems.Count, sut.CurrentItemCount);
    }



    [Fact]
    public void Internal_constructor_when_timer_is_null_throws_ArgumentNullException()
    {
        Assert.Throws<ArgumentNullException>
        (
            () => new XmlMultiStreamLoader<PersonRecord>
            (
                NewMemoryStream,
                new XmlWriterSettings(),
                timer: null!,
                NullLogger<XmlMultiStreamLoader<PersonRecord>>.Instance
            )
        );
    }



    [Fact]
    public async Task LoadAsync_when_IsDryRun_and_the_token_is_cancelled_mid_run_stops_before_the_next_item()
    {
        using var cts = new CancellationTokenSource();
        var sut = new XmlMultiStreamLoader<PersonRecord>
        (
            NewMemoryStream,
            new XmlMultiStreamLoaderOptions { IsDryRun = true }
        );

        // The source ignores the token, so only the loader's own per-item check can stop the run.
        await Assert.ThrowsAnyAsync<OperationCanceledException>
        (
            () => sut.LoadAsync(CancelAfterFirstItemAsync(cts), cts.Token)
        );

        Assert.Equal(1, sut.CurrentItemCount);
    }



    // Yields the first item, then cancels the token and keeps yielding without observing it.
    private static async IAsyncEnumerable<PersonRecord> CancelAfterFirstItemAsync(CancellationTokenSource cts)
    {
        await Task.Yield();
        yield return SourceItems[0];

#if NET8_0_OR_GREATER
        await cts.CancelAsync();
#else
        cts.Cancel();
#endif

        foreach (var item in SourceItems.Skip(1))
        {
            yield return item;
        }
    }
}
