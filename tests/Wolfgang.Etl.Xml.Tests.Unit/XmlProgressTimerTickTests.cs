using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading.Tasks;
using Wolfgang.Etl.TestKit;
using Wolfgang.Etl.TestKit.Xunit;
using Wolfgang.Etl.Xml.Tests.Unit.TestModels;
using Xunit;
using static Wolfgang.Etl.Xml.Tests.Unit.TestModels.XmlTestData;

namespace Wolfgang.Etl.Xml.Tests.Unit;

/// <summary>
/// Pins the progress path of each stage: a <see cref="ManualProgressTimerCore"/> attached with
/// <c>WithManualProgressTimer</c> ticks mid-run, and the stage reports an <see cref="XmlReport"/>
/// that reflects the records processed so far.
/// </summary>
public sealed class XmlProgressTimerTickTests
{
    private static readonly PersonRecord[] TwoPeople = People.Take(2).ToArray();



    [Fact]
    public async Task SingleStreamExtractor_when_the_progress_timer_ticks_reports_progress()
    {
        using var source = await BuildXmlAsync(TwoPeople);
        var timer = new ManualProgressTimerCore();
        var sut = new XmlSingleStreamExtractor<PersonRecord>(source, new XmlSingleStreamExtractorOptions());
        sut.WithManualProgressTimer(timer);
        var reports = new List<XmlReport>();

        await using (var enumerator = sut.ExtractAsync(new SynchronousProgress<XmlReport>(reports.Add)).GetAsyncEnumerator())
        {
            Assert.True(await enumerator.MoveNextAsync());
            timer.Tick();
            while (await enumerator.MoveNextAsync())
            {
            }
        }

        Assert.Contains(reports, r => r.CurrentItemCount == 1);
    }



    [Fact]
    public async Task MultiStreamExtractor_when_the_progress_timer_ticks_reports_progress()
    {
        var timer = new ManualProgressTimerCore();
        var sut = new XmlMultiStreamExtractor<PersonRecord>(SerializeEach(TwoPeople), new XmlMultiStreamExtractorOptions());
        sut.WithManualProgressTimer(timer);
        var reports = new List<XmlReport>();

        await using (var enumerator = sut.ExtractAsync(new SynchronousProgress<XmlReport>(reports.Add)).GetAsyncEnumerator())
        {
            Assert.True(await enumerator.MoveNextAsync());
            timer.Tick();
            while (await enumerator.MoveNextAsync())
            {
            }
        }

        Assert.Contains(reports, r => r.CurrentItemCount == 1);
    }



    [Fact]
    public async Task SingleStreamLoader_when_the_progress_timer_ticks_reports_progress()
    {
        using var destination = new MemoryStream();
        var timer = new ManualProgressTimerCore();
        var sut = new XmlSingleStreamLoader<PersonRecord>(destination, new XmlSingleStreamLoaderOptions());
        sut.WithManualProgressTimer(timer);
        var reports = new List<XmlReport>();

        await sut.LoadAsync(TickAfterFirstAsync(timer), new SynchronousProgress<XmlReport>(reports.Add));

        Assert.Contains(reports, r => r.CurrentItemCount == 1);
    }



    [Fact]
    public async Task MultiStreamLoader_when_the_progress_timer_ticks_reports_progress()
    {
        var timer = new ManualProgressTimerCore();
        var sut = new XmlMultiStreamLoader<PersonRecord>(_ => new MemoryStream(), new XmlMultiStreamLoaderOptions());
        sut.WithManualProgressTimer(timer);
        var reports = new List<XmlReport>();

        await sut.LoadAsync(TickAfterFirstAsync(timer), new SynchronousProgress<XmlReport>(reports.Add));

        Assert.Contains(reports, r => r.CurrentItemCount == 1);
    }



    // Yields one record, ticks the timer once the loader has asked for the next one (so the first
    // record is loaded and counted), then yields the second.
    private static async IAsyncEnumerable<PersonRecord> TickAfterFirstAsync(ManualProgressTimerCore timer)
    {
        await Task.Yield();
        yield return TwoPeople[0];
        timer.Tick();
        yield return TwoPeople[1];
    }
}
