using System;
using System.Buffers;
using System.Collections.Generic;
using System.ComponentModel;
using System.Diagnostics.CodeAnalysis;
using System.IO;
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
/// Loads items of type <typeparamref name="TRecord"/> into multiple streams,
/// writing one XML document per stream.
/// </summary>
/// <typeparam name="TRecord">The type of items to load. Must be <c>notnull</c> and have a parameterless constructor.</typeparam>
/// <remarks>
/// For each item in the input sequence, calls a factory function to obtain a <see cref="Stream"/>,
/// serializes the item as a single XML document, and disposes the stream.
/// The factory receives the item being written, allowing stream creation based on item properties
/// (e.g., generating file names from record fields).
/// <para>
/// An exception thrown by the factory, like a serialization failure, goes through the stage's
/// <c>ErrorPolicy</c>, so a skip or dead-letter policy carries on past a destination that cannot be opened.
/// A factory that returns <see langword="null"/> still throws <see cref="InvalidOperationException"/>, and an
/// <see cref="OperationCanceledException"/> always propagates. A record that fails to serialize has already
/// had its destination opened; that destination is left holding the partial output with its elements unclosed,
/// so it does not parse as a well-formed document.
/// </para>
/// <para>
/// Each document is written by <see cref="XmlSerializer"/> with its default namespaces, so the
/// element carries the <c>xmlns:xsi</c> and <c>xmlns:xsd</c> declarations. This differs from
/// <see cref="XmlSingleStreamLoader{TRecord}"/>, which writes its records without them inside a
/// shared root element. Both forms read back through the matching extractor.
/// </para>
/// <para>
/// <b>Synchronous I/O.</b> <see cref="System.Xml.Serialization.XmlSerializer"/> has no asynchronous API, so each
/// record is written with synchronous write calls on the caller's stream even though this stage's API is
/// asynchronous. A stream that forbids synchronous I/O (for example an ASP.NET Core request or response body with
/// <c>AllowSynchronousIO = false</c>) makes the stage throw <see cref="InvalidOperationException"/>, and on file or
/// network streams each buffer flush blocks a thread-pool thread. Workaround: use the
/// <see cref="IBufferWriter{T}"/> overload with an in-memory writer such as <c>ArrayBufferWriter&lt;byte&gt;</c>,
/// then <c>await destination.WriteAsync(writer.WrittenMemory)</c> for each record.
/// Real asynchronous I/O is tracked in https://github.com/Chris-Wolfgang/ETL-Xml/issues/612.
/// </para>
/// </remarks>
/// <example>
/// <code>
/// var loader = new XmlMultiStreamLoader&lt;Person&gt;
/// (
///     person => File.Create($"output/{person.Id}.xml")
/// );
/// await loader.LoadAsync(items, cancellationToken);
/// </code>
/// </example>
public sealed class XmlMultiStreamLoader<[DynamicallyAccessedMembers(XmlSerialization.RecordMembers)] TRecord> : LoaderBase<TRecord, XmlReport>
    where TRecord : notnull, new()
{
    private static readonly string OperationName = $"XML multi-stream loading of {typeof(TRecord).Name}";
    private static readonly KeyValuePair<string, object?>[] MetricTags =
    {
        new("etl.operation", "load"),
        new("etl.component", "XmlMultiStream"),
        new("etl.record_type", typeof(TRecord).Name),
    };
    private readonly Func<TRecord, Stream> _streamFactory;
    private readonly XmlWriterSettings? _writerSettings;
    private static readonly XmlSerializer Serializer = XmlSerialization.CreateSerializer(typeof(TRecord));
    private readonly ILogger _logger;
    private readonly IProgressTimer? _progressTimer;
    private bool _progressTimerWired;



    /// <summary>
    /// Initializes a new instance of the <see cref="XmlMultiStreamLoader{TRecord}"/> class.
    /// </summary>
    /// <param name="streamFactory">
    /// A factory function that receives the item to be written and returns a <see cref="Stream"/> to write it to.
    /// The loader will dispose the stream after writing.
    /// </param>
    /// <exception cref="ArgumentNullException">
    /// Thrown when <paramref name="streamFactory"/> is <c>null</c>.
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
    public XmlMultiStreamLoader(Func<TRecord, Stream> streamFactory)
    {
        _streamFactory = streamFactory ?? throw new ArgumentNullException(nameof(streamFactory));
        _logger = NullLogger.Instance;
        _writerSettings = null;
    }



    /// <summary>
    /// Initializes a new instance of the <see cref="XmlMultiStreamLoader{TRecord}"/> class
    /// with a logger.
    /// </summary>
    /// <param name="streamFactory">
    /// A factory function that receives the item to be written and returns a <see cref="Stream"/> to write it to.
    /// The loader will dispose the stream after writing.
    /// </param>
    /// <param name="logger">
    /// An optional logger instance for diagnostic output. When <c>null</c> — or omitted —
    /// <see cref="NullLogger.Instance"/> is used and logging is disabled.
    /// </param>
    /// <exception cref="ArgumentNullException">
    /// Thrown when <paramref name="streamFactory"/> is <c>null</c>.
    /// </exception>
    [RequiresUnreferencedCode(XmlSerialization.UnreferencedCodeMessage)]
    [RequiresDynamicCode(XmlSerialization.DynamicCodeMessage)]
    public XmlMultiStreamLoader
    (
        Func<TRecord, Stream> streamFactory,
        ILogger<XmlMultiStreamLoader<TRecord>>? logger = null
    )
    {
        _streamFactory = streamFactory ?? throw new ArgumentNullException(nameof(streamFactory));
        _logger = logger ?? (ILogger)NullLogger.Instance;
        _writerSettings = null;
    }



    /// <summary>
    /// Initializes a new instance of the <see cref="XmlMultiStreamLoader{TRecord}"/> class
    /// with custom writer settings.
    /// </summary>
    /// <param name="streamFactory">
    /// A factory function that receives the item to be written and returns a <see cref="Stream"/> to write it to.
    /// The loader will dispose the stream after writing.
    /// </param>
    /// <param name="writerSettings">The XML writer settings to use for serialization.</param>
    /// <param name="logger">
    /// An optional logger instance for diagnostic output. When <c>null</c> — or omitted —
    /// <see cref="NullLogger.Instance"/> is used and logging is disabled.
    /// </param>
    /// <exception cref="ArgumentNullException">
    /// Thrown when <paramref name="streamFactory"/> or <paramref name="writerSettings"/> is <c>null</c>.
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
    public XmlMultiStreamLoader
    (
        Func<TRecord, Stream> streamFactory,
        XmlWriterSettings writerSettings,
        ILogger<XmlMultiStreamLoader<TRecord>>? logger = null
    )
    {
        _streamFactory = streamFactory ?? throw new ArgumentNullException(nameof(streamFactory));
        _writerSettings = writerSettings ?? throw new ArgumentNullException(nameof(writerSettings));
        _logger = logger ?? (ILogger)NullLogger.Instance;
    }



    /// <summary>
    /// Initializes a new instance of the <see cref="XmlMultiStreamLoader{TRecord}"/> class whose
    /// factory returns an <see cref="IBufferWriter{T}"/> of bytes per item instead of a
    /// <see cref="Stream"/> — serialized bytes flow straight into each buffer writer.
    /// </summary>
    /// <param name="bufferWriterFactory">
    /// A factory that receives the item to be written and returns an <see cref="IBufferWriter{T}"/>
    /// of bytes to write it to.
    /// </param>
    /// <exception cref="ArgumentNullException">Thrown when <paramref name="bufferWriterFactory"/> is <c>null</c>.</exception>
    /// <remarks>
    /// Retained for binary compatibility with assemblies compiled before the optional-logger overload existed: a
    /// single-argument call in such an assembly is bound to this exact signature, and removing it would fail at runtime
    /// with <see cref="MissingMethodException"/> with no compile-time signal. Hidden from IntelliSense; source code
    /// binds here too, so nothing changes for callers. New code has no reason to name this overload.
    /// </remarks>
    [RequiresUnreferencedCode(XmlSerialization.UnreferencedCodeMessage)]
    [RequiresDynamicCode(XmlSerialization.DynamicCodeMessage)]
    [EditorBrowsable(EditorBrowsableState.Never)]
    public XmlMultiStreamLoader(Func<TRecord, IBufferWriter<byte>> bufferWriterFactory)
        : this(ToStreamFactory(bufferWriterFactory))
    {
    }



    /// <summary>
    /// Initializes a new instance of the <see cref="XmlMultiStreamLoader{TRecord}"/> class with an
    /// <see cref="IBufferWriter{T}"/>-of-bytes factory and a logger.
    /// </summary>
    /// <param name="bufferWriterFactory">
    /// A factory that receives the item to be written and returns an <see cref="IBufferWriter{T}"/>
    /// of bytes to write it to.
    /// </param>
    /// <param name="logger">
    /// An optional logger instance for diagnostic output. When <c>null</c> — or omitted —
    /// <see cref="NullLogger.Instance"/> is used and logging is disabled.
    /// </param>
    /// <exception cref="ArgumentNullException">
    /// Thrown when <paramref name="bufferWriterFactory"/> is <c>null</c>.
    /// </exception>
    [RequiresUnreferencedCode(XmlSerialization.UnreferencedCodeMessage)]
    [RequiresDynamicCode(XmlSerialization.DynamicCodeMessage)]
    public XmlMultiStreamLoader
    (
        Func<TRecord, IBufferWriter<byte>> bufferWriterFactory,
        ILogger<XmlMultiStreamLoader<TRecord>>? logger = null
    )
        : this(ToStreamFactory(bufferWriterFactory), logger)
    {
    }



    /// <summary>
    /// Initializes a new instance of the <see cref="XmlMultiStreamLoader{TRecord}"/> class with an
    /// <see cref="IBufferWriter{T}"/>-of-bytes factory and custom writer settings.
    /// </summary>
    /// <param name="bufferWriterFactory">
    /// A factory that receives the item to be written and returns an <see cref="IBufferWriter{T}"/>
    /// of bytes to write it to.
    /// </param>
    /// <param name="writerSettings">The XML writer settings to use for serialization.</param>
    /// <param name="logger">
    /// An optional logger instance for diagnostic output. When <c>null</c> — or omitted —
    /// <see cref="NullLogger.Instance"/> is used and logging is disabled.
    /// </param>
    /// <exception cref="ArgumentNullException">
    /// Thrown when <paramref name="bufferWriterFactory"/> or <paramref name="writerSettings"/> is <c>null</c>.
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
    public XmlMultiStreamLoader
    (
        Func<TRecord, IBufferWriter<byte>> bufferWriterFactory,
        XmlWriterSettings writerSettings,
        ILogger<XmlMultiStreamLoader<TRecord>>? logger = null
    )
        : this(ToStreamFactory(bufferWriterFactory), writerSettings, logger)
    {
    }



    /// <summary>
    /// Initializes a new instance of the <see cref="XmlMultiStreamLoader{TRecord}"/> class configured through an options record.
    /// </summary>
    /// <param name="streamFactory">The factory that supplies the destination stream for each record.</param>
    /// <param name="options">The construction-time configuration, including the settings inherited from <see cref="LoaderOptions"/>; <see langword="null"/> keeps every default.</param>
    /// <param name="logger">An optional logger; <see langword="null"/> disables logging.</param>
    /// <exception cref="ArgumentNullException"><paramref name="streamFactory"/> is <see langword="null"/>.</exception>
    [RequiresUnreferencedCode(XmlSerialization.UnreferencedCodeMessage)]
    [RequiresDynamicCode(XmlSerialization.DynamicCodeMessage)]
    public XmlMultiStreamLoader
    (
        Func<TRecord, Stream> streamFactory,
        XmlMultiStreamLoaderOptions? options,
        ILogger<XmlMultiStreamLoader<TRecord>>? logger = null
    )
        : base(options)
    {
        _streamFactory = streamFactory ?? throw new ArgumentNullException(nameof(streamFactory));
        _writerSettings = options?.WriterSettings;
        _logger = logger ?? (ILogger)NullLogger.Instance;
        _isDryRun = options?.IsDryRun ?? false;
    }



    /// <summary>
    /// Initializes a new instance of the <see cref="XmlMultiStreamLoader{TRecord}"/> class writing to buffer writers, configured through an options record.
    /// </summary>
    /// <param name="bufferWriterFactory">The factory that supplies the destination buffer writer for each record.</param>
    /// <param name="options">The construction-time configuration, including the settings inherited from <see cref="LoaderOptions"/>; <see langword="null"/> keeps every default.</param>
    /// <param name="logger">An optional logger; <see langword="null"/> disables logging.</param>
    /// <exception cref="ArgumentNullException"><paramref name="bufferWriterFactory"/> is <see langword="null"/>.</exception>
    [RequiresUnreferencedCode(XmlSerialization.UnreferencedCodeMessage)]
    [RequiresDynamicCode(XmlSerialization.DynamicCodeMessage)]
    public XmlMultiStreamLoader
    (
        Func<TRecord, IBufferWriter<byte>> bufferWriterFactory,
        XmlMultiStreamLoaderOptions? options,
        ILogger<XmlMultiStreamLoader<TRecord>>? logger = null
    )
        : this(ToStreamFactory(bufferWriterFactory), options, logger)
    {
    }



    // Wraps a per-item IBufferWriter<byte> factory as a Stream factory (each buffer writer wrapped
    // in a write-only BufferWriterStream). Validated here so the ArgumentNullException reports the
    // public 'bufferWriterFactory' parameter name.
    private static Func<TRecord, Stream> ToStreamFactory(Func<TRecord, IBufferWriter<byte>> bufferWriterFactory)
    {
        if (bufferWriterFactory is null)
        {
            throw new ArgumentNullException(nameof(bufferWriterFactory));
        }

        // Map a null buffer writer to a null Stream so the loader's existing StreamFactoryReturnedNull
        // guard runs (logging + a consistent InvalidOperationException), rather than the adapter
        // throwing a different exception from a different place.
        return item =>
        {
            var bufferWriter = bufferWriterFactory(item);
            // null! is deliberate: the public constructors take Func<TRecord, Stream>, and the
            // null check in SerializeItemOrHandleErrorAsync is what handles a null result.
            return bufferWriter is null ? null! : new BufferWriterStream(bufferWriter);
        };
    }



    /// <summary>
    /// Initializes a new instance of the <see cref="XmlMultiStreamLoader{TRecord}"/> class
    /// with an injected progress timer for testing.
    /// </summary>
    /// <param name="streamFactory">
    /// A factory function that receives the item to be written and returns a <see cref="Stream"/> to write it to.
    /// </param>
    /// <param name="writerSettings">The XML writer settings to use for serialization.</param>
    /// <param name="timer">The progress timer to inject.</param>
    /// <param name="logger">An optional logger instance for diagnostic output.</param>
    internal XmlMultiStreamLoader
    (
        Func<TRecord, Stream> streamFactory,
        XmlWriterSettings writerSettings,
        IProgressTimer timer,
        ILogger? logger = null
    )
    {
        _streamFactory = streamFactory ?? throw new ArgumentNullException(nameof(streamFactory));
        _writerSettings = writerSettings ?? throw new ArgumentNullException(nameof(writerSettings));
        _logger = logger ?? NullLogger.Instance;
        _progressTimer = timer ?? throw new ArgumentNullException(nameof(timer));
    }



    private bool _isDryRun;



    /// <summary>
    /// Gets or sets a value indicating whether the loader runs in <em>dry-run</em> mode.
    /// When <see langword="true"/>, the load enumerates the source, honours
    /// <see cref="LoaderBase{TRecord, TProgress}.SkipItemCount"/> /
    /// <see cref="LoaderBase{TRecord, TProgress}.MaximumItemCount"/>, advances the progress
    /// counters, and logs as usual, but never invokes the destination-stream factory and
    /// writes nothing. Defaults to <see langword="false"/>.
    /// </summary>
    public bool IsDryRun { get => _isDryRun; [Obsolete("Configure IsDryRun through XmlMultiStreamLoaderOptions passed to the constructor instead. The setter will be removed in a later release.")] set => _isDryRun = value; }



    /// <inheritdoc />
    protected override async Task LoadWorkerAsync
    (
        IAsyncEnumerable<TRecord> items,
        CancellationToken token
    )
    {
        // Honour a token that is already cancelled before pulling the first item from the
        // source or opening any destination stream — a pre-cancelled load must consume nothing.
        token.ThrowIfCancellationRequested();

        XmlLogMessages.StartingOperation(_logger, OperationName, null);
        using var operationScope = XmlMetrics.StartOperation(MetricTags);

        var streamIndex = 0;
        var itemNumber = 0;

        await foreach (var item in items.WithCancellation(token).ConfigureAwait(false))
        {
            token.ThrowIfCancellationRequested();
            itemNumber++;

            if (CurrentSkippedItemCount < SkipItemCount)
            {
                IncrementCurrentSkippedItemCount();
                XmlMetrics.RecordSkipped(MetricTags);
                XmlLogMessages.SkippedItem(_logger, CurrentSkippedItemCount, SkipItemCount, null);
                continue;
            }

            if (CurrentItemCount >= MaximumItemCount)
            {
                XmlLogMessages.ReachedMaximumItemCount(_logger, MaximumItemCount, null);
                break;
            }

            // Dry run (#176): count and log the item exactly as a real load would, but never
            // invoke the stream factory or write — no destination stream is opened.
            if (IsDryRun)
            {
                IncrementCurrentItemCount();
                XmlMetrics.RecordLoaded(MetricTags);
                XmlLogMessages.LoadedItemToStream(_logger, CurrentItemCount, streamIndex, null);
                streamIndex++;
                continue;
            }

            if (await SerializeItemOrHandleErrorAsync(item, itemNumber, streamIndex, token).ConfigureAwait(false))
            {
                streamIndex++;
            }
        }

        XmlLogMessages.MultiStreamLoadingCompleted(_logger, CurrentItemCount, CurrentSkippedItemCount, streamIndex, null);
    }



    // Writes one item to a factory-supplied stream (disposing it), routing a stream-factory or
    // serialization failure through the configurable ErrorPolicy. Returns true when the item was
    // loaded, false when the policy skipped a failed item — each item writes an independent
    // document, so Skip genuinely skips and continues; re-throws the original exception when the
    // policy aborts. A factory that returns null is a broken contract, not a per-item failure, so
    // it still throws InvalidOperationException whatever the policy.
    private async Task<bool> SerializeItemOrHandleErrorAsync(TRecord item, int oneBasedItemNumber, int streamIndex, CancellationToken token)
    {
        // Stryker disable once Statement : the only caller checks the same token at the top of the loop iteration, with no await in between.
        token.ThrowIfCancellationRequested();

        Stream? stream;
        try
        {
            stream = _streamFactory(item);
        }
#pragma warning disable CA1031 // catch general exception to route it through the error policy
        catch (Exception ex) when (ex is not OperationCanceledException)
#pragma warning restore CA1031
        {
            return SkipFailedItemOrRethrow(oneBasedItemNumber, ex);
        }

        if (stream is null)
        {
            XmlLogMessages.StreamFactoryReturnedNull(_logger, oneBasedItemNumber, null);
            throw new InvalidOperationException($"Stream factory returned null for item number {oneBasedItemNumber}.");
        }

        Exception? error = null;
        try
        {
            SerializeToStream(stream, item);
#if NETSTANDARD2_0 || NET462 || NET481
#pragma warning disable CA2016, MA0040, S8949 // FlushAsync(CancellationToken) does not exist on this TFM
            await stream.FlushAsync().ConfigureAwait(false);
#pragma warning restore CA2016, MA0040, S8949
#else
            await stream.FlushAsync(token).ConfigureAwait(false);
#endif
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

        if (error is null)
        {
            IncrementCurrentItemCount();
            XmlMetrics.RecordLoaded(MetricTags);
            XmlLogMessages.LoadedItemToStream(_logger, CurrentItemCount, streamIndex, null);
            return true;
        }

        return SkipFailedItemOrRethrow(oneBasedItemNumber, error);
    }



    // Asks the ErrorPolicy what to do with a failed item: re-throws the original exception when it
    // aborts, otherwise records the skipped / dead-lettered item and returns false.
    private bool SkipFailedItemOrRethrow(int oneBasedItemNumber, Exception error)
    {
        if (HandleItemError(new ItemErrorContext(oneBasedItemNumber, error)) == ItemErrorAction.Abort)
        {
            ExceptionDispatchInfo.Capture(error).Throw();
        }

        XmlMetrics.RecordErrored(MetricTags);
        return false;
    }



    // One path whether or not settings were supplied (#571): the writer is always built from a clone of the
    // caller's settings, or from the library default (UTF-8 with a BOM, Indent = true), matching the
    // single-stream loader.
    //
    // A record that fails part-way must NOT dispose the writer (#647): XmlWriter.Dispose auto-closes
    // every open element, which would leave a complete, well-formed document that is missing the
    // members after the failure point and reads back as a valid record. Instead the buffered bytes
    // are flushed and the caller closes the stream, so the open elements stay unclosed and the
    // truncation is visible to any consumer that parses the destination (the same rule as #570 for
    // the single-stream loader).
    private void SerializeToStream(Stream stream, TRecord item)
    {
        var settings = _writerSettings?.Clone() ?? new XmlWriterSettings { Indent = true };
        settings.CloseOutput = false;
        var writer = XmlWriter.Create(stream, settings);
        try
        {
            XmlSerialization.Serialize(Serializer, writer, item);
        }
        catch
        {
            FlushAbandonedWriter(writer);
            throw;
        }

        // Stryker disable once Statement : XmlSerializer writes the record's end tags and flushes the writer itself, and CloseOutput is false, so Dispose has nothing a caller can see left to do.
        writer.Dispose();
    }



    // Best effort: the record already failed, so a flush error must not replace the original exception.
    private void FlushAbandonedWriter(XmlWriter writer)
    {
        try
        {
            writer.Flush();
        }
#pragma warning disable CA1031 // the original failure is the one to surface
        catch (Exception ex)
#pragma warning restore CA1031
        {
            XmlLogMessages.AbandonedWriterFlushFailed(_logger, ex);
        }
    }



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
