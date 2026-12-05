using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Diagnostics.CodeAnalysis;
using System.IO;
using System.Runtime.CompilerServices;
using System.Runtime.ExceptionServices;
using System.Threading;
using System.Threading.Tasks;
using System.Xml;
using System.Xml.Serialization;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Wolfgang.Etl.Abstractions;

namespace Wolfgang.Etl.Xml;

/// <summary>
/// Extracts items of type <typeparamref name="TRecord"/> from multiple streams,
/// reading one XML document per stream.
/// </summary>
/// <typeparam name="TRecord">The type of items to extract. Must be <c>notnull</c> and have a parameterless constructor.</typeparam>
/// <remarks>
/// Iterates over an <see cref="IEnumerable{T}"/> of <see cref="Stream"/> instances,
/// deserializing a single <typeparamref name="TRecord"/> from each stream.
/// Each stream the enumeration reaches is disposed after its item is read. Streams it never reaches
/// (it stopped at <see cref="ExtractorBase{TSource, TProgress}.MaximumItemCount"/>, was cancelled, or the
/// error policy aborted) are not opened or disposed by the extractor; the caller still owns them, which is
/// why a lazy sequence such as <c>Select(File.OpenRead)</c> is the intended shape.
/// Extraction stops when the enumerable is exhausted or <see cref="ExtractorBase{TSource, TProgress}.MaximumItemCount"/> is reached.
/// <para>
/// <b>Synchronous I/O.</b> <see cref="System.Xml.Serialization.XmlSerializer"/> has no asynchronous API, so each
/// record is read with synchronous read calls on the caller's stream even though this stage's API is
/// asynchronous. A stream that forbids synchronous I/O (for example an ASP.NET Core request or response body with
/// <c>AllowSynchronousIO = false</c>) makes the stage throw <see cref="InvalidOperationException"/>, and on file or
/// network streams each buffer fill blocks a thread-pool thread. Workaround: buffer each input first with
/// <c>await source.CopyToAsync(memoryStream)</c>, rewind it, and extract from the <see cref="MemoryStream"/>.
/// Real asynchronous I/O is tracked in https://github.com/Chris-Wolfgang/ETL-Xml/issues/612.
/// </para>
/// </remarks>
/// <example>
/// <code>
/// var streams = Directory.GetFiles("data/", "*.xml").Select(File.OpenRead);
/// var extractor = new XmlMultiStreamExtractor&lt;Person&gt;
/// (
///     streams,
///     new XmlMultiStreamExtractorOptions
///     {
///         ReaderSettings = new XmlReaderSettings { DtdProcessing = DtdProcessing.Prohibit },
///     },
///     logger
/// );
/// await foreach (var person in extractor.ExtractAsync(cancellationToken))
/// {
///     Console.WriteLine(person.Name);
/// }
/// </code>
/// </example>
public sealed class XmlMultiStreamExtractor<[DynamicallyAccessedMembers(XmlSerialization.RecordMembers)] TRecord> : ExtractorBase<TRecord, XmlReport>
    where TRecord : notnull, new()
{
    private static readonly string OperationName = $"XML multi-stream extraction of {typeof(TRecord).Name}";
    private static readonly KeyValuePair<string, object?>[] MetricTags =
    {
        new("etl.operation", "extract"),
        new("etl.component", "XmlMultiStream"),
        new("etl.record_type", typeof(TRecord).Name),
    };
    private readonly IEnumerable<Stream> _streams;
    private readonly XmlReaderSettings? _readerSettings;
    private static readonly XmlSerializer Serializer = XmlSerialization.CreateSerializer(typeof(TRecord));
    private readonly ILogger _logger;
    private readonly IProgressTimer? _progressTimer;
    private bool _progressTimerWired;



    /// <summary>
    /// Initializes a new instance of the <see cref="XmlMultiStreamExtractor{TRecord}"/> class.
    /// </summary>
    /// <param name="streams">An enumerable of streams, each containing a single XML document.</param>
    /// <exception cref="ArgumentNullException">
    /// Thrown when <paramref name="streams"/> is <c>null</c>.
    /// </exception>
    /// <remarks>
    /// Retained for binary compatibility with assemblies compiled before the optional-logger overload existed: a
    /// single-argument call in such an assembly is bound to this exact signature, and removing it would fail at runtime
    /// with <see cref="MissingMethodException"/> with no compile-time signal. Hidden from IntelliSense; source code
    /// binds here too, so nothing changes for callers. New code has no reason to name this overload.
    /// </remarks>
    [RequiresUnreferencedCode(XmlSerialization.UnreferencedCodeMessage)]
    [RequiresDynamicCode(XmlSerialization.DynamicCodeMessage)]
    [EditorBrowsable(EditorBrowsableState.Never)]
    public XmlMultiStreamExtractor(IEnumerable<Stream> streams)
    {
        _streams = streams ?? throw new ArgumentNullException(nameof(streams));
        _readerSettings = null;
        _logger = NullLogger.Instance;
    }



    /// <summary>
    /// Initializes a new instance of the <see cref="XmlMultiStreamExtractor{TRecord}"/> class
    /// with a logger.
    /// </summary>
    /// <param name="streams">An enumerable of streams, each containing a single XML document.</param>
    /// <param name="logger">
    /// An optional logger instance for diagnostic output. When <c>null</c> — or omitted —
    /// <see cref="NullLogger.Instance"/> is used and logging is disabled.
    /// </param>
    /// <exception cref="ArgumentNullException">
    /// Thrown when <paramref name="streams"/> is <c>null</c>.
    /// </exception>
    [RequiresUnreferencedCode(XmlSerialization.UnreferencedCodeMessage)]
    [RequiresDynamicCode(XmlSerialization.DynamicCodeMessage)]
    public XmlMultiStreamExtractor
    (
        IEnumerable<Stream> streams,
        ILogger<XmlMultiStreamExtractor<TRecord>>? logger = null
    )
    {
        _streams = streams ?? throw new ArgumentNullException(nameof(streams));
        _logger = logger ?? (ILogger)NullLogger.Instance;
        _readerSettings = null;
    }



    /// <summary>
    /// Initializes a new instance of the <see cref="XmlMultiStreamExtractor{TRecord}"/> class
    /// with custom reader settings.
    /// </summary>
    /// <param name="streams">An enumerable of streams, each containing a single XML document.</param>
    /// <param name="readerSettings">The XML reader settings to use for deserialization.</param>
    /// <param name="logger">
    /// An optional logger instance for diagnostic output. When <c>null</c> — or omitted —
    /// <see cref="NullLogger.Instance"/> is used and logging is disabled.
    /// </param>
    /// <exception cref="ArgumentNullException">
    /// Thrown when <paramref name="streams"/> or <paramref name="readerSettings"/> is <c>null</c>.
    /// </exception>
    /// <remarks>
    /// Superseded by <c>(source, options, logger)</c>: the record carries the reader/writer settings (ADR-0009). Retained
    /// permanently for binary compatibility with assemblies compiled against 0.8.x, which are bound to this exact signature;
    /// removing it would fail them at runtime with <see cref="MissingMethodException"/> with no compile-time signal.
    /// Hidden from IntelliSense; source code binds here too, so nothing changes for callers. New code passes the record.
    /// </remarks>
    [RequiresUnreferencedCode(XmlSerialization.UnreferencedCodeMessage)]
    [RequiresDynamicCode(XmlSerialization.DynamicCodeMessage)]
    [EditorBrowsable(EditorBrowsableState.Never)]
    public XmlMultiStreamExtractor
    (
        IEnumerable<Stream> streams,
        XmlReaderSettings readerSettings,
        ILogger<XmlMultiStreamExtractor<TRecord>>? logger = null
    )
    {
        _streams = streams ?? throw new ArgumentNullException(nameof(streams));
        _readerSettings = readerSettings ?? throw new ArgumentNullException(nameof(readerSettings));
        _logger = logger ?? (ILogger)NullLogger.Instance;
    }



    /// <summary>
    /// Initializes a new instance of the <see cref="XmlMultiStreamExtractor{TRecord}"/> class configured through an options record.
    /// </summary>
    /// <param name="streams">The streams to read, one XML document each, in order.</param>
    /// <param name="options">The construction-time configuration, including the settings inherited from <see cref="ExtractorOptions"/>; <see langword="null"/> keeps every default.</param>
    /// <param name="logger">An optional logger; <see langword="null"/> disables logging.</param>
    /// <exception cref="ArgumentNullException"><paramref name="streams"/> is <see langword="null"/>.</exception>
    [RequiresUnreferencedCode(XmlSerialization.UnreferencedCodeMessage)]
    [RequiresDynamicCode(XmlSerialization.DynamicCodeMessage)]
    public XmlMultiStreamExtractor
    (
        IEnumerable<Stream> streams,
        XmlMultiStreamExtractorOptions? options,
        ILogger<XmlMultiStreamExtractor<TRecord>>? logger = null
    )
        : base(options)
    {
        _streams = streams ?? throw new ArgumentNullException(nameof(streams));
        _readerSettings = options?.ReaderSettings;
        _logger = logger ?? (ILogger)NullLogger.Instance;
    }



    /// <summary>
    /// Initializes a new instance of the <see cref="XmlMultiStreamExtractor{TRecord}"/> class
    /// with an injected progress timer for testing.
    /// </summary>
    /// <param name="streams">An enumerable of streams, each containing a single XML document.</param>
    /// <param name="readerSettings">The XML reader settings to use for deserialization.</param>
    /// <param name="timer">The progress timer to inject.</param>
    /// <param name="logger">An optional logger instance for diagnostic output.</param>
    internal XmlMultiStreamExtractor
    (
        IEnumerable<Stream> streams,
        XmlReaderSettings readerSettings,
        IProgressTimer timer,
        ILogger? logger = null
    )
    {
        _streams = streams ?? throw new ArgumentNullException(nameof(streams));
        _readerSettings = readerSettings ?? throw new ArgumentNullException(nameof(readerSettings));
        _logger = logger ?? NullLogger.Instance;
        _progressTimer = timer ?? throw new ArgumentNullException(nameof(timer));
    }



    /// <inheritdoc />
    protected override async IAsyncEnumerable<TRecord> ExtractWorkerAsync
    (
        [EnumeratorCancellation] CancellationToken token
    )
    {
        XmlLogMessages.StartingOperation(_logger, OperationName, null);
        using var operationScope = XmlMetrics.StartOperation(MetricTags);

        var skipBudget = SkipItemCount;
        var streamIndex = 0;

        using var enumerator = _streams.GetEnumerator();
        while (true)
        {
            // Cancellation and the maximum are checked BEFORE MoveNext(): for a lazy sequence such
            // as Select(File.OpenRead), MoveNext() is what opens the next stream, so checking after
            // it would open one stream past the limit and leak it — the caller never sees it.
            token.ThrowIfCancellationRequested();

            if (skipBudget == 0 && CurrentItemCount >= MaximumItemCount)
            {
                XmlLogMessages.ReachedMaximumItemCount(_logger, MaximumItemCount, null);
                break;
            }

            if (!enumerator.MoveNext())
            {
                break;
            }

            // The sequence is caller-supplied, so an element can be null whatever its annotation says.
            // Fail with the same exception the multi-stream loader throws for a null stream, rather
            // than a NullReferenceException from the dispose in DeserializeStreamOrHandleErrorAsync.
            var stream = enumerator.Current
                ?? throw new InvalidOperationException($"The stream sequence yielded null for stream number {streamIndex + 1}.");

            XmlLogMessages.ReadingStream(_logger, streamIndex, null);

            streamIndex++;

            var item = await DeserializeStreamOrHandleErrorAsync(stream, streamIndex).ConfigureAwait(false);
            if (item is null)
            {
                // Either skipped by the ErrorPolicy or deserialized to null (both logged in the helper).
                continue;
            }

            if (skipBudget > 0)
            {
                skipBudget--;
                IncrementCurrentSkippedItemCount();
                XmlMetrics.RecordSkipped(MetricTags);
                XmlLogMessages.SkippedItem(_logger, CurrentSkippedItemCount, SkipItemCount, null);
                continue;
            }

            IncrementCurrentItemCount();
            XmlMetrics.RecordExtracted(MetricTags);
            XmlLogMessages.ExtractedItemFromStream(_logger, CurrentItemCount, streamIndex - 1, null);

            yield return item;
        }

        XmlLogMessages.MultiStreamExtractionCompleted(_logger, CurrentItemCount, CurrentSkippedItemCount, streamIndex, null);
    }



    /// <summary>
    /// Deserializes one stream and disposes it, routing any deserialization failure through the
    /// configurable ErrorPolicy. Returns the deserialized record, or null when the policy skipped
    /// a failed stream — each stream is one independent record, so Skip genuinely skips and
    /// continues. Rethrows the original exception when the policy aborts.
    /// </summary>
    private async Task<TRecord?> DeserializeStreamOrHandleErrorAsync(Stream stream, int oneBasedStreamNumber)
    {
        TRecord? item = default;
        Exception? error = null;
        try
        {
            item = DeserializeFromStream(stream);
        }
#pragma warning disable CA1031 // catch general exception to route it through the error policy
        catch (Exception ex) when (ex is not OperationCanceledException)
#pragma warning restore CA1031
        {
            error = ex;
        }
        finally
        {
#if NETSTANDARD2_0 || NET462 || NET481
            stream.Dispose();
#else
            await stream.DisposeAsync().ConfigureAwait(false);
#endif
        }

        if (error is not null)
        {
            if (HandleItemError(new ItemErrorContext(oneBasedStreamNumber, error)) == ItemErrorAction.Abort)
            {
                ExceptionDispatchInfo.Capture(error).Throw();
            }

            // The policy skipped / dead-lettered a failed stream.
            XmlMetrics.RecordErrored(MetricTags);
            return default;
        }

        if (item is null)
        {
            XmlLogMessages.StreamDeserializedToNull(_logger, oneBasedStreamNumber - 1, null);
        }

        return item;
    }



    // One path whether or not settings were supplied (#571): the reader is always built from a clone of the
    // caller's settings, or from the library default (DTDs prohibited, no resolver), matching the single-stream
    // extractor on every target framework.
    private TRecord? DeserializeFromStream(Stream stream)
    {
        var settings = _readerSettings?.Clone() ?? CreateDefaultReaderSettings();
        // Stryker disable once Boolean : the caller disposes the stream in its finally block right after this returns, so closing it here only closes it earlier.
        settings.CloseInput = false;
        using var reader = XmlReader.Create(stream, settings);
        return (TRecord?)XmlSerialization.Deserialize(Serializer, reader);
    }



    private static XmlReaderSettings CreateDefaultReaderSettings() =>
        new()
        {
            DtdProcessing = DtdProcessing.Prohibit,
            XmlResolver = null,
        };



    /// <inheritdoc />
    protected override XmlReport CreateProgressReport() =>
        new
        (
            CurrentItemCount,
            CurrentSkippedItemCount
        );



    /// <inheritdoc />
    protected override IProgressTimer CreateProgressTimer(IProgress<XmlReport> progress)
    {
        if (_progressTimer is not null)
        {
            if (!_progressTimerWired)
            {
                _progressTimerWired = true;
                _progressTimer.Elapsed += () => progress.Report(CreateProgressReport());
            }

            return _progressTimer;
        }

        return base.CreateProgressTimer(progress);
    }
}
