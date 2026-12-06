using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using System.Xml;
using Microsoft.Extensions.Logging;
using Wolfgang.Etl.ErrorPolicies;
using Wolfgang.Etl.TestKit.Xunit;
using Wolfgang.Etl.Xml.Tests.Unit.TestModels;
using static Wolfgang.Etl.Xml.Tests.Unit.TestModels.XmlTestData;
using Xunit;

namespace Wolfgang.Etl.Xml.Tests.Unit;

/// <summary>
/// Behavioural tests that pin the diagnostic side effects — the structured log events (their
/// message templates and the running item / stream counters baked into them) and the structural
/// reader logic — that the contract base and happy-path tests leave under-asserted. These assert
/// observable behaviour rather than internals, but they close the mutation-testing gaps where a
/// dropped log call, a corrupted counter, or an inverted reader guard would otherwise go unnoticed.
/// </summary>
public sealed class XmlDiagnosticsMutationTests
{
    private static readonly PersonRecord[] ThreePeople = XmlTestData.People.Take(3).ToArray();


    private static readonly PersonRecord[] TwoPeople = XmlTestData.People.Take(2).ToArray();


    // ── SingleStream extractor: log sequence + running counts ─────────────────

    [Fact]
    public async Task SingleStreamExtractor_when_run_with_a_skip_logs_start_skip_extract_and_completion_with_counts()
    {
        using var source = await BuildXmlAsync(ThreePeople);
        var logger = new CapturingLogger<XmlSingleStreamExtractor<PersonRecord>>();

        var extractor = new XmlSingleStreamExtractor<PersonRecord>(source, new XmlSingleStreamExtractorOptions { SkipItemCount = 1 }, logger);

        await DrainAsync(extractor);

        Assert.Contains(logger.Messages, m => m.Contains("Starting XML single-stream extraction of PersonRecord.", StringComparison.Ordinal));
        Assert.Contains(logger.Messages, m => m.Contains("Skipped item 1 of 1.", StringComparison.Ordinal));
        Assert.Contains(logger.Messages, m => m.Contains("Extracted item 1.", StringComparison.Ordinal));
        Assert.Contains(logger.Messages, m => m.Contains("Extracted item 2.", StringComparison.Ordinal));
        Assert.Contains(logger.Messages, m => m.Contains("Extracted: 2, skipped: 1.", StringComparison.Ordinal));
    }


    // ── SingleStream loader: log sequence + running counts ────────────────────

    [Fact]
    public async Task SingleStreamLoader_when_run_with_a_skip_logs_start_skip_load_and_completion_with_counts()
    {
        using var stream = new MemoryStream();
        var logger = new CapturingLogger<XmlSingleStreamLoader<PersonRecord>>();

        var loader = new XmlSingleStreamLoader<PersonRecord>
        (
            stream,
            new XmlWriterSettings(),
            logger,
            new XmlSingleStreamLoaderOptions { LeaveOpen = true, SkipItemCount = 1 }
        );

        await loader.LoadAsync(ThreePeople.ToAsyncEnumerable());

        Assert.Contains(logger.Messages, m => m.Contains("Starting XML single-stream loading of PersonRecord.", StringComparison.Ordinal));
        Assert.Contains(logger.Messages, m => m.Contains("Skipped item 1 of 1.", StringComparison.Ordinal));
        Assert.Contains(logger.Messages, m => m.Contains("Loaded item 1.", StringComparison.Ordinal));
        Assert.Contains(logger.Messages, m => m.Contains("Loaded item 2.", StringComparison.Ordinal));
        Assert.Contains(logger.Messages, m => m.Contains("Loaded: 2, skipped: 1.", StringComparison.Ordinal));
    }


    // ── MultiStream extractor: per-stream index in log messages ───────────────

    [Fact]
    public async Task MultiStreamExtractor_when_run_logs_reading_and_extracted_with_stream_index()
    {
        var logger = new CapturingLogger<XmlMultiStreamExtractor<PersonRecord>>();
        var extractor = new XmlMultiStreamExtractor<PersonRecord>(SerializeEach(TwoPeople), logger);

        await DrainAsync(extractor);

        Assert.Contains(logger.Messages, m => m.Contains("Starting XML multi-stream extraction of PersonRecord.", StringComparison.Ordinal));

        Assert.Contains(logger.Messages, m => m.Contains("Reading stream 0.", StringComparison.Ordinal));
        Assert.Contains(logger.Messages, m => m.Contains("Reading stream 1.", StringComparison.Ordinal));
        Assert.Contains(logger.Messages, m => m.Contains("Extracted item 1 from stream 0.", StringComparison.Ordinal));
        Assert.Contains(logger.Messages, m => m.Contains("Extracted item 2 from stream 1.", StringComparison.Ordinal));
        Assert.Contains(logger.Messages, m => m.Contains("Extracted: 2, skipped: 0, streams: 2.", StringComparison.Ordinal));
    }


    // ── MultiStream loader: per-stream index in log messages ──────────────────

    [Fact]
    public async Task MultiStreamLoader_when_run_logs_loaded_with_stream_index_and_completion()
    {
        var logger = new CapturingLogger<XmlMultiStreamLoader<PersonRecord>>();
        var loader = new XmlMultiStreamLoader<PersonRecord>(_ => new MemoryStream(), logger);

        await loader.LoadAsync(TwoPeople.ToAsyncEnumerable());

        Assert.Contains(logger.Messages, m => m.Contains("Starting XML multi-stream loading of PersonRecord.", StringComparison.Ordinal));
        Assert.Contains(logger.Messages, m => m.Contains("Loaded item 1 to stream 0.", StringComparison.Ordinal));
        Assert.Contains(logger.Messages, m => m.Contains("Loaded item 2 to stream 1.", StringComparison.Ordinal));
        Assert.Contains(logger.Messages, m => m.Contains("Loaded: 2, skipped: 0, streams: 2.", StringComparison.Ordinal));
    }


    // ── Every logger-taking constructor forwards the logger (Stryker: `logger ?? NullLogger`
    //    remove-left survivors on the settings, options and timer overloads) ──────────

    [Fact]
    public async Task MultiStreamExtractor_ctor_when_given_readerSettings_forwards_the_logger()
    {
        var logger = new CapturingLogger<XmlMultiStreamExtractor<PersonRecord>>();
        var extractor = new XmlMultiStreamExtractor<PersonRecord>(SerializeEach(TwoPeople), new XmlReaderSettings(), logger);

        await DrainAsync(extractor);

        Assert.Contains(logger.Messages, m => m.Contains("Reading stream 0.", StringComparison.Ordinal));
    }



    [Fact]
    public async Task MultiStreamExtractor_ctor_when_given_options_forwards_the_logger()
    {
        var logger = new CapturingLogger<XmlMultiStreamExtractor<PersonRecord>>();
        var extractor = new XmlMultiStreamExtractor<PersonRecord>(SerializeEach(TwoPeople), new XmlMultiStreamExtractorOptions(), logger);

        await DrainAsync(extractor);

        Assert.Contains(logger.Messages, m => m.Contains("Reading stream 0.", StringComparison.Ordinal));
    }



    [Fact]
    public async Task MultiStreamExtractor_ctor_when_given_a_timer_forwards_the_logger()
    {
        var logger = new CapturingLogger<XmlMultiStreamExtractor<PersonRecord>>();
        var extractor = new XmlMultiStreamExtractor<PersonRecord>
        (
            SerializeEach(TwoPeople),
            new XmlReaderSettings(),
            new ManualProgressTimer(),
            logger
        );

        await DrainAsync(extractor);

        Assert.Contains(logger.Messages, m => m.Contains("Reading stream 0.", StringComparison.Ordinal));
    }



    [Fact]
    public async Task MultiStreamLoader_ctor_when_given_writerSettings_forwards_the_logger()
    {
        var logger = new CapturingLogger<XmlMultiStreamLoader<PersonRecord>>();
        var loader = new XmlMultiStreamLoader<PersonRecord>(_ => new MemoryStream(), new XmlWriterSettings(), logger);

        await loader.LoadAsync(TwoPeople.ToAsyncEnumerable());

        Assert.Contains(logger.Messages, m => m.Contains("Loaded item 1 to stream 0.", StringComparison.Ordinal));
    }



    [Fact]
    public async Task MultiStreamLoader_ctor_when_given_a_timer_forwards_the_logger()
    {
        var logger = new CapturingLogger<XmlMultiStreamLoader<PersonRecord>>();
        var loader = new XmlMultiStreamLoader<PersonRecord>
        (
            _ => new MemoryStream(),
            new XmlWriterSettings(),
            new ManualProgressTimer(),
            logger
        );

        await loader.LoadAsync(TwoPeople.ToAsyncEnumerable());

        Assert.Contains(logger.Messages, m => m.Contains("Loaded item 1 to stream 0.", StringComparison.Ordinal));
    }


    // ── Exception messages (Stryker string-mutation survivors) ───────────────

    [Fact]
    public void SingleStreamLoader_when_RootElementName_is_whitespace_message_names_the_problem()
    {
        var ex = Assert.Throws<ArgumentException>
        (
            () => new XmlSingleStreamLoader<PersonRecord>(new MemoryStream(), new XmlSingleStreamLoaderOptions { RootElementName = " " })
        );

        Assert.StartsWith("Root element name cannot be empty or whitespace.", ex.Message, StringComparison.Ordinal);
    }



    [Fact]
    public void SingleStreamLoader_when_RootElementName_is_not_an_NCName_message_quotes_the_name()
    {
        var ex = Assert.Throws<ArgumentException>
        (
            () => new XmlSingleStreamLoader<PersonRecord>(new MemoryStream(), new XmlSingleStreamLoaderOptions { RootElementName = "1bad" })
        );

        Assert.StartsWith("Root element name '1bad' is not a valid XML local name.", ex.Message, StringComparison.Ordinal);
    }



    [Fact]
    public async Task MultiStreamLoader_when_factory_returns_null_message_names_the_item_number()
    {
        var loader = new XmlMultiStreamLoader<PersonRecord>((Func<PersonRecord, Stream>)(_ => null!));

        var ex = await Assert.ThrowsAsync<InvalidOperationException>
        (
            () => loader.LoadAsync(TwoPeople.ToAsyncEnumerable())
        );

        Assert.Equal("Stream factory returned null for item number 1.", ex.Message);
    }



    [Fact]
    public async Task MultiStreamLoader_when_factory_returns_null_logs_the_same_item_number_as_the_exception()
    {
        var logger = new CapturingLogger<XmlMultiStreamLoader<PersonRecord>>();
        var loader = new XmlMultiStreamLoader<PersonRecord>((Func<PersonRecord, Stream>)(_ => null!), logger);

        await Assert.ThrowsAsync<InvalidOperationException>
        (
            () => loader.LoadAsync(TwoPeople.ToAsyncEnumerable())
        );

        Assert.Contains("Stream factory returned null for item number 1.", logger.Messages);
    }



    [Fact]
    public async Task MultiStreamExtractor_when_a_stream_deserializes_to_null_logs_the_skip_at_Debug()
    {
        const string nilXml =
            "<PersonRecord xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xsi:nil=\"true\" />";
        var logger = new CapturingLogger<XmlMultiStreamExtractor<PersonRecord>>();
        var extractor = new XmlMultiStreamExtractor<PersonRecord>
        (
            new[] { new MemoryStream(Encoding.UTF8.GetBytes(nilXml)) },
            logger
        );

        await DrainAsync(extractor);

        var index = logger.Messages.ToList().IndexOf("Skipping stream 0: it deserialized to null.");
        Assert.NotEqual(-1, index);
        Assert.Equal(LogLevel.Debug, logger.Levels[index]);
    }


    // ── SingleStream extractor: skip non-element nodes before the root ─────────

    [Fact]
    public async Task SingleStreamExtractor_when_declaration_and_comment_precede_the_root_advances_past_them()
    {
        // An XML declaration and a comment sit at depth 0 ahead of the real root element. The
        // extractor must keep advancing until the depth-0 *element* — a guard that mutates to
        // "stop at the first depth-0 node" would break on the declaration/comment and extract
        // nothing.
        const string xml =
            "<?xml version=\"1.0\"?><!-- leading comment -->" +
            "<ArrayOfPersonRecord>" +
            "<PersonRecord><FirstName>Alice</FirstName><LastName>Smith</LastName><Age>30</Age></PersonRecord>" +
            "<PersonRecord><FirstName>Bob</FirstName><LastName>Jones</LastName><Age>25</Age></PersonRecord>" +
            "</ArrayOfPersonRecord>";
        using var source = new MemoryStream(Encoding.UTF8.GetBytes(xml));

        var extractor = new XmlSingleStreamExtractor<PersonRecord>(source);

        var results = new List<PersonRecord>();
        await foreach (var item in extractor.ExtractAsync())
        {
            results.Add(item);
        }

        Assert.Equal(2, results.Count);
        Assert.Equal("Alice", results[0].FirstName);
        Assert.Equal("Bob", results[1].FirstName);
    }


    // ── SingleStream extractor: non-element nodes between and after records ───

    [Fact]
    public async Task SingleStreamExtractor_when_text_sits_between_records_ignores_it()
    {
        // Only an element at depth 1 is a record. A guard that mutates to "an element OR anything
        // at depth 1" hands the stray text node to the serializer, which rejects it.
        const string xml =
            "<ArrayOfPersonRecord>" +
            "<PersonRecord><FirstName>Alice</FirstName><LastName>Smith</LastName><Age>30</Age></PersonRecord>" +
            "stray text" +
            "<PersonRecord><FirstName>Bob</FirstName><LastName>Jones</LastName><Age>25</Age></PersonRecord>" +
            "</ArrayOfPersonRecord>";
        using var source = new MemoryStream(Encoding.UTF8.GetBytes(xml));

        var extractor = new XmlSingleStreamExtractor<PersonRecord>(source);

        var results = await extractor.ExtractAsync().ToListAsync();

        Assert.Equal
        (
            new[] { "Alice", "Bob" },
            results.Select(r => r.FirstName).ToArray()
        );
    }



    [Fact]
    public async Task SingleStreamExtractor_when_the_document_holds_exactly_MaximumItemCount_records_does_not_log_reaching_the_maximum()
    {
        // The maximum stops the run only when another record follows. The comment after the last
        // record is a non-element node, which must be stepped over rather than tested against
        // the maximum.
        const string xml =
            "<ArrayOfPersonRecord>" +
            "<PersonRecord><FirstName>Alice</FirstName><LastName>Smith</LastName><Age>30</Age></PersonRecord>" +
            "<PersonRecord><FirstName>Bob</FirstName><LastName>Jones</LastName><Age>25</Age></PersonRecord>" +
            "<!-- end of records -->" +
            "</ArrayOfPersonRecord>";
        using var source = new MemoryStream(Encoding.UTF8.GetBytes(xml));
        var logger = new CapturingLogger<XmlSingleStreamExtractor<PersonRecord>>();

        var extractor = new XmlSingleStreamExtractor<PersonRecord>
        (
            source,
            new XmlSingleStreamExtractorOptions { MaximumItemCount = 2 },
            logger
        );

        await DrainAsync(extractor);

        Assert.Equal(2, extractor.CurrentItemCount);
        Assert.DoesNotContain(logger.Messages, m => m.Contains("Reached MaximumItemCount", StringComparison.Ordinal));
    }


    // ── SingleStream extractor: a child that deserializes to null is skipped ──

    [Fact]
    public async Task SingleStreamExtractor_when_a_child_deserializes_to_null_skips_it()
    {
        // An xsi:nil child deserializes to a null record. The extractor must drop it — a mutated
        // "keep it" guard would yield a null into the sequence.
        const string xml =
            "<?xml version=\"1.0\"?>" +
            "<ArrayOfPersonRecord xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\">" +
            "<PersonRecord xsi:nil=\"true\" />" +
            "</ArrayOfPersonRecord>";
        using var source = new MemoryStream(Encoding.UTF8.GetBytes(xml));

        var extractor = new XmlSingleStreamExtractor<PersonRecord>(source);

        var results = await extractor.ExtractAsync().ToListAsync();

        Assert.Empty(results);
    }



    [Fact]
    public async Task SingleStreamExtractor_when_a_child_deserializes_to_null_logs_the_skip()
    {
        const string xml =
            "<ArrayOfPersonRecord xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\">" +
            "<PersonRecord xsi:nil=\"true\" />" +
            "</ArrayOfPersonRecord>";
        using var source = new MemoryStream(Encoding.UTF8.GetBytes(xml));
        var logger = new CapturingLogger<XmlSingleStreamExtractor<PersonRecord>>();
        var extractor = new XmlSingleStreamExtractor<PersonRecord>(source, logger);

        await DrainAsync(extractor);

        Assert.Contains("Skipping element that deserialized to null.", logger.Messages);
    }



    [Fact]
    public async Task SingleStreamExtractor_settings_ctor_when_options_also_carry_ReaderSettings_uses_the_settings_argument()
    {
        // The explicit settings argument wins over options.ReaderSettings. The argument's tiny
        // document limit makes the read fail; the options' default settings would read it fine.
        using var source = await BuildXmlAsync(TwoPeople);
        var extractor = new XmlSingleStreamExtractor<PersonRecord>
        (
            source,
            new XmlReaderSettings { MaxCharactersInDocument = 10 },
            new CapturingLogger<XmlSingleStreamExtractor<PersonRecord>>(),
            new XmlSingleStreamExtractorOptions { ReaderSettings = new XmlReaderSettings() }
        );

        await Assert.ThrowsAsync<XmlException>(() => DrainAsync(extractor));
    }



    [Fact]
    public async Task SingleStreamLoader_settings_ctor_when_options_also_carry_WriterSettings_uses_the_settings_argument()
    {
        using var stream = new MemoryStream();
        var loader = new XmlSingleStreamLoader<PersonRecord>
        (
            stream,
            new XmlWriterSettings { Indent = true },
            new CapturingLogger<XmlSingleStreamLoader<PersonRecord>>(),
            new XmlSingleStreamLoaderOptions
            {
                LeaveOpen = true,
                WriterSettings = new XmlWriterSettings { Indent = false },
            }
        );

        await loader.LoadAsync(TwoPeople.ToAsyncEnumerable());

        // Only the indented (settings-argument) output puts the records on their own lines.
        var content = Encoding.UTF8.GetString(stream.ToArray());
        Assert.Matches("\r?\n  <PersonRecord>", content);
    }


    // ── MultiStream loader: dry-run counts / logs but never opens a stream ─────

    [Fact]
    public async Task MultiStreamLoader_when_IsDryRun_logs_stream_index_and_never_invokes_factory()
    {
        var factory = new CountingStreamFactory();
        var logger = new CapturingLogger<XmlMultiStreamLoader<PersonRecord>>();
        var loader = new XmlMultiStreamLoader<PersonRecord>
        (
            factory.Create,
            new XmlMultiStreamLoaderOptions { IsDryRun = true },
            logger
        );

        await loader.LoadAsync(TwoPeople.ToAsyncEnumerable());

        Assert.Equal(0, factory.CallCount);
        Assert.Equal(2, loader.CurrentItemCount);
        Assert.Contains(logger.Messages, m => m.Contains("Loaded item 1 to stream 0.", StringComparison.Ordinal));
        Assert.Contains(logger.Messages, m => m.Contains("Loaded item 2 to stream 1.", StringComparison.Ordinal));
        Assert.Contains(logger.Messages, m => m.Contains("Loaded: 2, skipped: 0, streams: 2.", StringComparison.Ordinal));
    }


    // ── SingleStream loader: default root name via the (stream, logger) ctor ──

    [Fact]
    public async Task SingleStreamLoader_ctor_when_given_stream_and_logger_wraps_items_in_default_root_element()
    {
        using var stream = new MemoryStream();
        var logger = new CapturingLogger<XmlSingleStreamLoader<PersonRecord>>();
        var loader = new XmlSingleStreamLoader<PersonRecord>(stream, logger);

        await loader.LoadAsync(TwoPeople.ToAsyncEnumerable());

        var content = Encoding.UTF8.GetString(stream.ToArray());
        Assert.Contains("<ArrayOfPersonRecord>", content, StringComparison.Ordinal);
        Assert.Contains("</ArrayOfPersonRecord>", content, StringComparison.Ordinal);
    }


    // ── SingleStream loader: no namespace declarations on the output ──────────

    [Fact]
    public async Task SingleStreamLoader_when_writing_emits_no_namespace_declarations()
    {
        using var stream = new MemoryStream();
        var loader = new XmlSingleStreamLoader<PersonRecord>
        (
            stream,
            new XmlSingleStreamLoaderOptions { LeaveOpen = true }
        );

        await loader.LoadAsync(TwoPeople.ToAsyncEnumerable());

        var content = Encoding.UTF8.GetString(stream.ToArray());
        // The loader passes an empty-namespace set to the serializer; the default xsi/xsd
        // declarations must not appear.
        Assert.DoesNotContain("xmlns:xsi", content, StringComparison.Ordinal);
        Assert.DoesNotContain("xmlns:xsd", content, StringComparison.Ordinal);
    }



    [Fact]
    public async Task SingleStreamLoader_when_writing_declares_no_namespace_prefix_at_all()
    {
        using var stream = new MemoryStream();
        var loader = new XmlSingleStreamLoader<PersonRecord>
        (
            stream,
            new XmlSingleStreamLoaderOptions { LeaveOpen = true }
        );

        await loader.LoadAsync(TwoPeople.ToAsyncEnumerable());

        // The empty-namespace set must be exactly one empty prefix/namespace pair; any other
        // entry would surface as an extra xmlns declaration.
        var content = Encoding.UTF8.GetString(stream.ToArray());
        Assert.DoesNotContain("xmlns", content, StringComparison.Ordinal);
    }


    // ── LeaveOpen=false honoured through the settings constructors ────────────

    [Fact]
    public async Task SingleStreamExtractor_settings_ctor_when_LeaveOpen_is_false_closes_stream()
    {
        using var source = await BuildXmlAsync(TwoPeople);
        var extractor = new XmlSingleStreamExtractor<PersonRecord>
        (
            source,
            new XmlReaderSettings(),
            new CapturingLogger<XmlSingleStreamExtractor<PersonRecord>>(),
            new XmlSingleStreamExtractorOptions { LeaveOpen = false }
        );

        await DrainAsync(extractor);

        Assert.False(source.CanRead);
    }


    [Fact]
    public async Task SingleStreamLoader_settings_ctor_when_LeaveOpen_is_false_closes_stream()
    {
        var stream = new MemoryStream();
        var loader = new XmlSingleStreamLoader<PersonRecord>
        (
            stream,
            new XmlWriterSettings(),
            new CapturingLogger<XmlSingleStreamLoader<PersonRecord>>(),
            new XmlSingleStreamLoaderOptions { LeaveOpen = false }
        );

        await loader.LoadAsync(TwoPeople.ToAsyncEnumerable());

        Assert.False(stream.CanWrite);
    }


    // ── Skip and MaximumItemCount log lines, per stage ────────────────────────

    [Fact]
    public async Task MultiStreamExtractor_when_SkipItemCount_is_set_logs_the_skip()
    {
        var logger = new CapturingLogger<XmlMultiStreamExtractor<PersonRecord>>();
        var extractor = new XmlMultiStreamExtractor<PersonRecord>
        (
            SerializeEach(TwoPeople),
            new XmlMultiStreamExtractorOptions { SkipItemCount = 1 },
            logger
        );

        await DrainAsync(extractor);

        Assert.Contains("Skipped item 1 of 1.", logger.Messages);
    }



    [Fact]
    public async Task MultiStreamLoader_when_SkipItemCount_is_set_logs_the_skip()
    {
        var logger = new CapturingLogger<XmlMultiStreamLoader<PersonRecord>>();
        var loader = new XmlMultiStreamLoader<PersonRecord>
        (
            _ => new MemoryStream(),
            new XmlMultiStreamLoaderOptions { SkipItemCount = 1 },
            logger
        );

        await loader.LoadAsync(TwoPeople.ToAsyncEnumerable());

        Assert.Contains("Skipped item 1 of 1.", logger.Messages);
    }



    [Fact]
    public async Task SingleStreamExtractor_when_MaximumItemCount_is_reached_logs_the_stop()
    {
        using var source = await BuildXmlAsync(TwoPeople);
        var logger = new CapturingLogger<XmlSingleStreamExtractor<PersonRecord>>();
        var extractor = new XmlSingleStreamExtractor<PersonRecord>
        (
            source,
            new XmlSingleStreamExtractorOptions { MaximumItemCount = 1 },
            logger
        );

        await DrainAsync(extractor);

        Assert.Contains("Reached MaximumItemCount of 1. Stopping.", logger.Messages);
    }



    [Fact]
    public async Task SingleStreamLoader_when_MaximumItemCount_is_reached_logs_the_stop()
    {
        using var stream = new MemoryStream();
        var logger = new CapturingLogger<XmlSingleStreamLoader<PersonRecord>>();
        var loader = new XmlSingleStreamLoader<PersonRecord>
        (
            stream,
            new XmlSingleStreamLoaderOptions { LeaveOpen = true, MaximumItemCount = 1 },
            logger
        );

        await loader.LoadAsync(TwoPeople.ToAsyncEnumerable());

        Assert.Contains("Reached MaximumItemCount of 1. Stopping.", logger.Messages);
    }



    [Fact]
    public async Task MultiStreamExtractor_when_MaximumItemCount_is_reached_logs_the_stop()
    {
        var logger = new CapturingLogger<XmlMultiStreamExtractor<PersonRecord>>();
        var extractor = new XmlMultiStreamExtractor<PersonRecord>
        (
            SerializeEach(TwoPeople),
            new XmlMultiStreamExtractorOptions { MaximumItemCount = 1 },
            logger
        );

        await DrainAsync(extractor);

        Assert.Contains("Reached MaximumItemCount of 1. Stopping.", logger.Messages);
    }



    [Fact]
    public async Task MultiStreamLoader_when_MaximumItemCount_is_reached_logs_the_stop()
    {
        var logger = new CapturingLogger<XmlMultiStreamLoader<PersonRecord>>();
        var loader = new XmlMultiStreamLoader<PersonRecord>
        (
            _ => new MemoryStream(),
            new XmlMultiStreamLoaderOptions { MaximumItemCount = 1 },
            logger
        );

        await loader.LoadAsync(TwoPeople.ToAsyncEnumerable());

        Assert.Contains("Reached MaximumItemCount of 1. Stopping.", logger.Messages);
    }



    // ── SingleStream loader: a failed load flushes its partial output ─────────

    private const string AbandonedFlushFailedMessage =
        "Flushing the partial output of a failed load also failed; the original failure is reported.";


    [Fact]
    public async Task SingleStreamLoader_when_source_fails_before_the_first_record_flushes_the_unclosed_root()
    {
        // XmlSerializer flushes the writer after each record, so only a failure before the first
        // record leaves the prolog and root start tag in the writer's buffer.
        using var stream = new MemoryStream();
        var loader = new XmlSingleStreamLoader<PersonRecord>(stream, new XmlSingleStreamLoaderOptions { LeaveOpen = true });

        await Assert.ThrowsAsync<InvalidOperationException>(() => loader.LoadAsync(FailOnFirstRecord()));

        var content = Encoding.UTF8.GetString(stream.ToArray());
        Assert.Contains("<ArrayOfPersonRecord", content, StringComparison.Ordinal);
        Assert.DoesNotContain("</ArrayOfPersonRecord>", content, StringComparison.Ordinal);
    }


    [Fact]
    public async Task SingleStreamLoader_when_flushing_a_failed_load_fails_logs_the_flush_failure()
    {
        var logger = new CapturingLogger<XmlSingleStreamLoader<PersonRecord>>();
        var loader = new XmlSingleStreamLoader<PersonRecord>
        (
            new ThrowingFlushStream(),
            new XmlWriterSettings(),
            logger,
            new XmlSingleStreamLoaderOptions { LeaveOpen = true }
        );

        await Assert.ThrowsAsync<InvalidOperationException>(() => loader.LoadAsync(FailOnFirstRecord()));

        Assert.Contains(logger.Messages, m => string.Equals(m, AbandonedFlushFailedMessage, StringComparison.Ordinal));
    }


    [Fact]
    public async Task SingleStreamLoader_when_a_dry_run_fails_does_not_log_a_flush_failure()
    {
        using var stream = new MemoryStream();
        var logger = new CapturingLogger<XmlSingleStreamLoader<PersonRecord>>();
        var loader = new XmlSingleStreamLoader<PersonRecord>
        (
            stream,
            new XmlWriterSettings(),
            logger,
            new XmlSingleStreamLoaderOptions { LeaveOpen = true, IsDryRun = true }
        );

        await Assert.ThrowsAsync<InvalidOperationException>(() => loader.LoadAsync(FailOnFirstRecord()));

        Assert.DoesNotContain(logger.Messages, m => string.Equals(m, AbandonedFlushFailedMessage, StringComparison.Ordinal));
    }


    // ── MultiStream loader: a skipped record does not use up a stream index ───

    [Fact]
    public async Task MultiStreamLoader_when_a_record_is_skipped_by_the_error_policy_does_not_advance_the_stream_index()
    {
        var logger = new CapturingLogger<XmlMultiStreamLoader<XmlMultiStreamErrorPolicyTests.ConditionalRecord>>();
        var loader = new XmlMultiStreamLoader<XmlMultiStreamErrorPolicyTests.ConditionalRecord>(_ => new MemoryStream(), logger)
        {
            ErrorPolicy = ItemErrorPolicy.Skip,
        };
        var items = new[]
        {
            new XmlMultiStreamErrorPolicyTests.ConditionalRecord { Explode = false },
            new XmlMultiStreamErrorPolicyTests.ConditionalRecord { Explode = true },
            new XmlMultiStreamErrorPolicyTests.ConditionalRecord { Explode = false },
        };

        await loader.LoadAsync(items.ToAsyncEnumerable());

        Assert.Contains(logger.Messages, m => m.Contains("Loaded item 1 to stream 0.", StringComparison.Ordinal));
        Assert.Contains(logger.Messages, m => m.Contains("Loaded item 2 to stream 1.", StringComparison.Ordinal));
    }


    // ── MultiStream loader: a failed record leaves a visibly truncated document (#647) ──

    [Fact]
    public async Task MultiStreamLoader_when_flushing_a_failed_record_fails_logs_the_flush_failure_and_skips_the_record()
    {
        var logger = new CapturingLogger<XmlMultiStreamLoader<XmlMultiStreamErrorPolicyTests.ConditionalRecord>>();
        var loader = new XmlMultiStreamLoader<XmlMultiStreamErrorPolicyTests.ConditionalRecord>(_ => new ThrowingFlushStream(), logger)
        {
            ErrorPolicy = ItemErrorPolicy.Skip,
        };
        var items = new[] { new XmlMultiStreamErrorPolicyTests.ConditionalRecord { Explode = true } };

        await loader.LoadAsync(items.ToAsyncEnumerable());

        Assert.Contains(logger.Messages, m => string.Equals(m, AbandonedFlushFailedMessage, StringComparison.Ordinal));
        Assert.Equal(1, loader.CurrentErrorItemCount);
    }


    private static IAsyncEnumerable<PersonRecord> FailOnFirstRecord() =>
        TwoPeople
            .ToAsyncEnumerable()
            .Select<PersonRecord, PersonRecord>(_ => throw new InvalidOperationException("source failed"));


    // Accepts writes but fails every flush, so the abandoned-writer flush of a failed load fails.
    [System.Diagnostics.CodeAnalysis.ExcludeFromCodeCoverage]
    private sealed class ThrowingFlushStream : MemoryStream
    {
        public override void Flush()
            => throw new IOException("disk full");


        public override Task FlushAsync(CancellationToken cancellationToken)
            => throw new IOException("disk full");
    }


    // ── Test logger ───────────────────────────────────────────────────────────

    [Fact]
    public void CapturingLogger_BeginScope_when_called_returns_null()
    {
        var logger = new CapturingLogger<XmlMultiStreamLoader<PersonRecord>>();

        Assert.Null(logger.BeginScope("scope"));
    }


    private sealed class CapturingLogger<T> : ILogger<T>
    {
        private readonly List<string> _messages = new();
        private readonly List<LogLevel> _levels = new();


        public IReadOnlyList<string> Messages => _messages;


        // Parallel to Messages: the level each message was logged at.
        public IReadOnlyList<LogLevel> Levels => _levels;


        // Scopes are never inspected by these tests; MEL allows a null scope (IDisposable?).
        public IDisposable? BeginScope<TState>(TState state)
            where TState : notnull => null;


        public bool IsEnabled(LogLevel logLevel) => true;


        public void Log<TState>
        (
            LogLevel logLevel,
            EventId eventId,
            TState state,
            Exception? exception,
            Func<TState, Exception?, string> formatter
        )
        {
            _messages.Add(formatter(state, exception));
            _levels.Add(logLevel);
        }

    }
}
