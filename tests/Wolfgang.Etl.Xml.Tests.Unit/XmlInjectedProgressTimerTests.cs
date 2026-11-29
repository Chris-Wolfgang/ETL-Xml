using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading.Tasks;
using System.Xml;
using Wolfgang.Etl.Abstractions;
using Wolfgang.Etl.TestKit.Xunit;
using Wolfgang.Etl.Xml.Tests.Unit.TestModels;
using Xunit;
using static Wolfgang.Etl.Xml.Tests.Unit.TestModels.XmlTestData;

namespace Wolfgang.Etl.Xml.Tests.Unit;

/// <summary>
/// Pins the <c>CreateProgressTimer</c> override of each stage: a timer injected through the
/// internal constructor is the one the stage subscribes to, so firing it mid-run reports progress.
/// The contract base attaches its own manual timer and never reaches this override, which left the
/// subscription unasserted (Stryker reported its mutants as NoCoverage).
/// </summary>
public sealed class XmlInjectedProgressTimerTests
{
    private static readonly PersonRecord[] TwoPeople = People.Take(2).ToArray();


    [Fact]
    public async Task SingleStreamExtractor_when_the_injected_timer_fires_reports_progress()
    {
        using var source = await BuildXmlAsync(TwoPeople);
        var timer = new ManualProgressTimer();
        var sut = new XmlSingleStreamExtractor<PersonRecord>(source, new XmlReaderSettings(), timer);
        var reports = new List<XmlReport>();

        await using (var enumerator = sut.ExtractAsync(new SynchronousProgress<XmlReport>(reports.Add)).GetAsyncEnumerator())
        {
            Assert.True(await enumerator.MoveNextAsync());
            timer.Fire();
            while (await enumerator.MoveNextAsync())
            {
            }
        }

        Assert.Contains(reports, r => r.CurrentItemCount == 1);
    }


    [Fact]
    public async Task MultiStreamExtractor_when_the_injected_timer_fires_reports_progress()
    {
        var timer = new ManualProgressTimer();
        var sut = new XmlMultiStreamExtractor<PersonRecord>
        (
            SerializeEach(TwoPeople),
            new XmlReaderSettings(),
            timer,
            logger: null
        );
        var reports = new List<XmlReport>();

        await using (var enumerator = sut.ExtractAsync(new SynchronousProgress<XmlReport>(reports.Add)).GetAsyncEnumerator())
        {
            Assert.True(await enumerator.MoveNextAsync());
            timer.Fire();
            while (await enumerator.MoveNextAsync())
            {
            }
        }

        Assert.Contains(reports, r => r.CurrentItemCount == 1);
    }


    [Fact]
    public async Task SingleStreamLoader_when_the_injected_timer_fires_reports_progress()
    {
        using var destination = new MemoryStream();
        var timer = new ManualProgressTimer();
        var sut = new XmlSingleStreamLoader<PersonRecord>(destination, new XmlWriterSettings(), timer);
        var reports = new List<XmlReport>();

        await sut.LoadAsync(FireAfterFirstAsync(timer), new SynchronousProgress<XmlReport>(reports.Add));

        Assert.Contains(reports, r => r.CurrentItemCount == 1);
    }


    [Fact]
    public async Task MultiStreamLoader_when_the_injected_timer_fires_reports_progress()
    {
        var timer = new ManualProgressTimer();
        var sut = new XmlMultiStreamLoader<PersonRecord>
        (
            _ => new MemoryStream(),
            new XmlWriterSettings(),
            timer,
            logger: null
        );
        var reports = new List<XmlReport>();

        await sut.LoadAsync(FireAfterFirstAsync(timer), new SynchronousProgress<XmlReport>(reports.Add));

        Assert.Contains(reports, r => r.CurrentItemCount == 1);
    }


    // ── One Elapsed subscription per injected timer, however many runs ────────

    [Fact]
    public async Task SingleStreamExtractor_when_run_twice_subscribes_to_the_injected_timer_once()
    {
        using var source = await BuildXmlAsync(TwoPeople);
        var timer = new SubscriptionCountingTimer();
        var sut = new XmlSingleStreamExtractor<PersonRecord>
        (
            source,
            new XmlReaderSettings(),
            timer,
            new XmlSingleStreamExtractorOptions { LeaveOpen = true }
        );

        await DrainAsync(sut.ExtractAsync(new SynchronousProgress<XmlReport>(_ => { })));
        source.Position = 0;
        await DrainAsync(sut.ExtractAsync(new SynchronousProgress<XmlReport>(_ => { })));

        Assert.Equal(1, timer.Subscriptions);
    }


    [Fact]
    public async Task MultiStreamExtractor_when_run_twice_subscribes_to_the_injected_timer_once()
    {
        var timer = new SubscriptionCountingTimer();
        var sut = new XmlMultiStreamExtractor<PersonRecord>
        (
            SerializeEach(TwoPeople),
            new XmlReaderSettings(),
            timer,
            logger: null
        );

        await DrainAsync(sut.ExtractAsync(new SynchronousProgress<XmlReport>(_ => { })));
        await DrainAsync(sut.ExtractAsync(new SynchronousProgress<XmlReport>(_ => { })));

        Assert.Equal(1, timer.Subscriptions);
    }


    [Fact]
    public async Task SingleStreamLoader_when_run_twice_subscribes_to_the_injected_timer_once()
    {
        using var destination = new MemoryStream();
        var timer = new SubscriptionCountingTimer();
        var sut = new XmlSingleStreamLoader<PersonRecord>
        (
            destination,
            new XmlWriterSettings(),
            timer,
            new XmlSingleStreamLoaderOptions { LeaveOpen = true }
        );

        await sut.LoadAsync(TwoPeople.ToAsyncEnumerable(), new SynchronousProgress<XmlReport>(_ => { }));
        await sut.LoadAsync(TwoPeople.ToAsyncEnumerable(), new SynchronousProgress<XmlReport>(_ => { }));

        Assert.Equal(1, timer.Subscriptions);
    }


    [Fact]
    public async Task MultiStreamLoader_when_run_twice_subscribes_to_the_injected_timer_once()
    {
        var timer = new SubscriptionCountingTimer();
        var sut = new XmlMultiStreamLoader<PersonRecord>
        (
            _ => new MemoryStream(),
            new XmlWriterSettings(),
            timer,
            logger: null
        );

        await sut.LoadAsync(TwoPeople.ToAsyncEnumerable(), new SynchronousProgress<XmlReport>(_ => { }));
        await sut.LoadAsync(TwoPeople.ToAsyncEnumerable(), new SynchronousProgress<XmlReport>(_ => { }));

        Assert.Equal(1, timer.Subscriptions);
    }


    private static async Task DrainAsync(IAsyncEnumerable<PersonRecord> items)
    {
        await foreach (var _ in items)
        {
        }
    }


    // Counts Elapsed subscriptions. Unlike ManualProgressTimer it stays usable after Dispose, so a
    // second run on the same stage reaches CreateProgressTimer again.
    [System.Diagnostics.CodeAnalysis.ExcludeFromCodeCoverage]
    private sealed class SubscriptionCountingTimer : IProgressTimer
    {
        private readonly List<System.Action?> _handlers = new();


        public int Subscriptions => _handlers.Count;


        public event System.Action? Elapsed
        {
            add => _handlers.Add(value);
            remove => _handlers.Remove(value);
        }


        public void Start(int intervalMilliseconds) { }


        public void StopTimer() { }


        public void Dispose() { }
    }


    // Yields one record, fires the timer once the loader has asked for the next one (so the first
    // record is loaded and counted), then yields the second.
    private static async IAsyncEnumerable<PersonRecord> FireAfterFirstAsync(ManualProgressTimer timer)
    {
        await Task.Yield();
        yield return TwoPeople[0];
        timer.Fire();
        yield return TwoPeople[1];
    }
}
