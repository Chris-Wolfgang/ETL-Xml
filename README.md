# Wolfgang.Etl.Xml

Extractors and loaders for working with XML files using the Wolfgang.Etl design pattern

[![NuGet](https://img.shields.io/nuget/v/Wolfgang.Etl.Xml.svg?logo=nuget&label=NuGet)](https://www.nuget.org/packages/Wolfgang.Etl.Xml/)
[![Downloads](https://img.shields.io/nuget/dt/Wolfgang.Etl.Xml.svg?logo=nuget&label=downloads)](https://www.nuget.org/packages/Wolfgang.Etl.Xml/)
[![PR build](https://img.shields.io/github/actions/workflow/status/Chris-Wolfgang/ETL-Xml/pr.yaml?event=pull_request&label=PR%20build&logo=github)](https://github.com/Chris-Wolfgang/ETL-Xml/actions/workflows/pr.yaml)
[![release](https://img.shields.io/github/actions/workflow/status/Chris-Wolfgang/ETL-Xml/release.yaml?event=release&label=release&logo=github)](https://github.com/Chris-Wolfgang/ETL-Xml/actions/workflows/release.yaml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![.NET](https://img.shields.io/badge/.NET-Multi--Targeted-purple.svg)](https://dotnet.microsoft.com/)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?logo=github)](https://github.com/Chris-Wolfgang/ETL-Xml)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/Chris-Wolfgang/ETL-Xml/badge)](https://scorecard.dev/viewer/?uri=github.com/Chris-Wolfgang/ETL-Xml)

---

## 📦 Installation

```bash
dotnet add package Wolfgang.Etl.Xml
```

---

## 📄 License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

---

## 📚 Documentation

- **GitHub Repository:** [https://github.com/Chris-Wolfgang/ETL-Xml](https://github.com/Chris-Wolfgang/ETL-Xml)
- **API Documentation:** https://Chris-Wolfgang.github.io/ETL-Xml/
- **Formatting Guide:** [README-FORMATTING.md](docs/README-FORMATTING.md)
- **Contributing Guide:** [CONTRIBUTING.md](CONTRIBUTING.md)

---

## 🚀 Quick Start

Extract items from an XML stream through a full ETL pipeline:

```csharp
using Wolfgang.Etl.TestKit;
using Wolfgang.Etl.Xml;

// Extract from XML → Transform → Load into memory
var extractor = new XmlSingleStreamExtractor<Person>(xmlStream);

var transformer = new TestTransformer<Person>();
var loader = new TestLoader<Person>(collectItems: true);

await loader.LoadAsync(transformer.TransformAsync(extractor.ExtractAsync()));

var items = loader.GetCollectedItems();
```

Load items to an XML stream from an in-memory source:

```csharp
// Extract from memory → Transform → Load to XML
var extractor = new TestExtractor<Person>(people);
var transformer = new TestTransformer<Person>();

var loader = new XmlSingleStreamLoader<Person>(outputStream);

await loader.LoadAsync(transformer.TransformAsync(extractor.ExtractAsync()));
```

### Fluent pipeline (`EtlPipeline`)

For end-to-end wiring, the XML source and sink factories plug straight into the
`EtlPipeline` chain — no explicit extractor, transformer, or loader variables. The
factories read the same as the CSV/JSON siblings:

```csharp
using Wolfgang.Etl.Abstractions;
using Wolfgang.Etl.Xml;

// Read a single-root XML file → write a single-root XML file.
await EtlPipeline
    .Create()
    .XmlSingleStreamExtractor<Person>("people.xml")
    .XmlSingleStreamLoader<Person>("people-copy.xml")
    .RunAsync();
```

Insert a `Through` stage to transform or filter records mid-stream. The stage receives an
`IAsyncEnumerable<Person>`, so LINQ operators such as `Where` need an async LINQ provider
(the `System.Linq.Async` package, or `System.Linq.AsyncEnumerable` on .NET 10); without one,
write the filter as an `async` iterator:

```csharp
await EtlPipeline
    .Create()
    .XmlSingleStreamExtractor<Person>("people.xml")
    .Through<Person>(people => people.Where(p => p.Age >= 18))
    .XmlSingleStreamLoader<Person>("adults.xml")
    .RunAsync(progress, cancellationToken);
```

Mix and match the single- and multi-stream shapes — e.g. fan a single XML document
out to one file per record:

```csharp
await EtlPipeline
    .Create()
    .XmlSingleStreamExtractor<Person>(sourceStream)
    .XmlMultiStreamLoader<Person>(person => File.Create($"{person.LastName}.xml"))
    .RunAsync();
```

…or fan the mirror direction — merge many single-document XML files back into one
root document:

```csharp
await EtlPipeline
    .Create()
    .XmlMultiStreamExtractor<Person>(Directory.EnumerateFiles("inbox", "*.xml").Select(File.OpenRead))
    .XmlSingleStreamLoader<Person>("people.xml")
    .RunAsync();
```

**Stream ownership:** path-based factories own the file stream they open and close
it when the run finishes — on success **and** failure. Stream-based factories leave
the caller's stream alone (honouring `XmlSingleStream…Options.LeaveOpen`), so the
caller controls its lifetime.

### Compressed streams (`.xml.gz`)

Every extractor and loader works against a plain `Stream`, so compression is
transparent — wrap the underlying stream in a `GZipStream` (or any
`System.IO.Compression` codec):

```csharp
using System.IO.Compression;

// Write gzip-compressed XML. LeaveOpen = false lets the loader dispose the
// GZipStream when the load completes, flushing the gzip footer.
using (var file = File.Create("people.xml.gz"))
{
    var gzip = new GZipStream(file, CompressionMode.Compress);
    var loader = new XmlSingleStreamLoader<Person>
    (
        gzip,
        new XmlSingleStreamLoaderOptions { LeaveOpen = false }
    );
    await loader.LoadAsync(people);
}

// Read it back — decompress on the way in.
using (var file = File.OpenRead("people.xml.gz"))
using (var gunzip = new GZipStream(file, CompressionMode.Decompress))
{
    var extractor = new XmlSingleStreamExtractor<Person>(gunzip);
    await foreach (var person in extractor.ExtractAsync())
    {
        // ...
    }
}
```

See the runnable `CompressedStreamRoundTripAsync` example in
[`examples/Wolfgang.Etl.Xml.Examples`](examples/Wolfgang.Etl.Xml.Examples/Program.cs).

### XSD validation during extraction

`XmlSingleStreamExtractor<T>` accepts a custom `XmlReaderSettings` (and clones it
before use), so an XSD is validated as the document is read — no extra pass:

```csharp
using System.Xml;
using System.Xml.Schema;

var schemas = new XmlSchemaSet();
schemas.Add(targetNamespace: null, "person.xsd");

var settings = new XmlReaderSettings
{
    ValidationType = ValidationType.Schema,
    Schemas = schemas,
};

var extractor = new XmlSingleStreamExtractor<Person>
(
    stream,
    new XmlSingleStreamExtractorOptions { ReaderSettings = settings },
    logger
);
await foreach (var person in extractor.ExtractAsync())
{
    // only schema-valid records reach here
}
```

A schema violation surfaces from `ExtractAsync` as an `InvalidOperationException`
whose `InnerException` is the `XmlSchemaValidationException` (with the offending
line and reason) — `XmlSerializer` wraps the reader's validation error. See the
runnable `XsdValidationAsync` example in
[`examples/Wolfgang.Etl.Xml.Examples`](examples/Wolfgang.Etl.Xml.Examples/Program.cs).

### Customizing the serialized XML

Both the extractors and loaders build an `XmlSerializer` from your record type
(`new XmlSerializer(typeof(T))`) — loaders to serialize, extractors to deserialize — so
they honour the standard [`System.Xml.Serialization`](https://learn.microsoft.com/dotnet/api/system.xml.serialization)
attributes on your record type — element/attribute names, ignored members, the
root element, collection shaping, and namespaces:

```csharp
[XmlRoot("Employee")]
public sealed class Person
{
    [XmlElement("FullName")]          // <FullName> instead of <FirstName>
    public string FirstName { get; set; } = "";

    [XmlAttribute("years")]           // age as an attribute: <Employee years="30">
    public int Age { get; set; }

    [XmlIgnore]                        // never serialized
    public string InternalId { get; set; } = "";
}
```

**Attribute-free customization (`XmlAttributeOverrides`) is not currently
supported.** Because the serializer is constructed from the type alone, there is
no hook to inject an `XmlAttributeOverrides` instance. If you don't own the type
or want to keep it attribute-free, project it onto a small DTO you *do* control
(and decorate that), or open an issue for first-class `XmlAttributeOverrides`
support.

### Per-item error handling & dead-lettering

By default a stream/record that fails to deserialize or serialize aborts the run.
On the **multi-stream** classes — where each stream is an independent record — you
can instead skip or **dead-letter** the failed record and keep going by assigning
an `ErrorPolicy` (inherited from the Abstractions base stages). Ready-made policies
live in the `Wolfgang.Etl.ErrorPolicies` package:

```csharp
using Wolfgang.Etl.ErrorPolicies;

var deadLetters = new List<ItemErrorContext>();

var extractor = new XmlMultiStreamExtractor<Person>
(
    streams,
    new XmlMultiStreamExtractorOptions
    {
        // Skip / SkipAndLog(logger) / SkipAndDeadLetter(...) / SkipDeadLetterAndLog(...)
        ErrorPolicy = ItemErrorPolicy.SkipAndDeadLetter(deadLetters),
    }
);

await foreach (var person in extractor.ExtractAsync())
{
    // only successfully-deserialized records reach here
}

// extractor.CurrentErrorItemCount == deadLetters.Count;
// each ItemErrorContext carries the 1-based item number and the exception.
```

The dead-letter policies are also overloaded for a
`System.Threading.Channels.ChannelWriter<ItemErrorContext>`. See the runnable
`ErrorPolicyDeadLetterAsync` example in
[`examples/Wolfgang.Etl.Xml.Examples`](examples/Wolfgang.Etl.Xml.Examples/Program.cs).

On `XmlMultiStreamLoader<T>` the policy also sees an exception thrown by the stream
factory (for example a file name built from a record field that the file system
rejects), so one destination that cannot be opened does not stop the run. A factory
that returns `null` is a broken contract and still throws `InvalidOperationException`,
and an `OperationCanceledException` always propagates.

A record that fails to serialize has already had its destination opened by the
factory. The loader leaves that destination holding the partial output with its
elements unclosed, so it does not parse as XML and cannot be mistaken for a
successfully written record; delete or quarantine it if a file-per-record factory
created it.

> **Single-stream classes keep fail-fast semantics.** `XmlSingleStreamExtractor<T>`
> and `XmlSingleStreamLoader<T>` read/write one shared streaming document, which
> cannot resume mid-record after a partial failure, so a bad record aborts the
> run. Use the multi-stream variants for per-record error capture.

---

### Metrics & observability

Every extractor and loader emits `System.Diagnostics.Metrics` measurements to the
**`Wolfgang.Etl.Xml`** meter — no configuration required, and zero measurable
overhead when nothing is listening. Point OpenTelemetry (or any `MeterListener`) at
the meter to get throughput, skip/error rates, and operation latency:

```csharp
using var meterProvider = Sdk.CreateMeterProviderBuilder()
    .AddMeter("Wolfgang.Etl.Xml")
    .AddPrometheusExporter()
    .Build();
```

| Instrument | Type | Description |
|---|---|---|
| `wolfgang.etl.xml.items.extracted` | Counter | Items successfully extracted |
| `wolfgang.etl.xml.items.loaded` | Counter | Items successfully loaded |
| `wolfgang.etl.xml.items.skipped` | Counter | Items skipped by the skip budget |
| `wolfgang.etl.xml.items.errored` | Counter | Items skipped / dead-lettered by the error policy |
| `wolfgang.etl.xml.operation.duration` | Histogram (ms) | Duration of an extract / load operation |

Every measurement is tagged with `etl.operation` (`extract` / `load`),
`etl.component` (`XmlSingleStream` / `XmlMultiStream`), and `etl.record_type`.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| Single-stream XML | Read/write multiple items from/to a single XML document with a root element wrapper |
| Multi-stream XML | Read/write one item per XML stream (one file per record) |
| Streaming deserialization | Uses `XmlReader` for memory-efficient forward-only parsing |
| Progress reporting | Built-in `IProgress<XmlReport>` support with configurable reporting intervals |
| Skip and maximum | `SkipItemCount` and `MaximumItemCount` for paging through large XML sources |
| Custom XML settings | Accept `XmlReaderSettings` and `XmlWriterSettings` for full control over XML behavior |
| Compressed streams | Works over any `Stream`, so gzip/deflate/Brotli is transparent — wrap in `GZipStream` for `.xml.gz` |
| Structured logging | High-performance `LoggerMessage`-based logging with categorized event IDs |
| Multi-TFM | Targets .NET Framework 4.6.2+, .NET Standard 2.0, .NET 5.0–7.0, .NET 8.0, .NET 10.0, and .NET 11.0 |

### Extractors

- **`XmlSingleStreamExtractor<T>`** — Extracts items from a single XML stream containing a root element with child elements (e.g. `<ArrayOfPerson><Person/>...</ArrayOfPerson>`).
- **`XmlMultiStreamExtractor<T>`** — Extracts items from multiple XML streams, one document per stream.

### Loaders

- **`XmlSingleStreamLoader<T>`** — Loads items into a single XML stream wrapped in a root element.
- **`XmlMultiStreamLoader<T>`** — Loads items into multiple XML streams via a factory function, one document per stream.

### Progress

- **`XmlReport`** — Progress report for all four stages, returned via `IProgress<XmlReport>`. Properties: `CurrentItemCount`, `CurrentSkippedItemCount`.

### `EtlPipeline` factories

Class-named factories over the fluent `EtlPipeline` chain, so XML sources and sinks compose without hand-wiring an extractor/loader:

- **`XmlSingleStreamExtractor<T>(path)` / `(stream, options?)`** — seeds a pipeline from a single-root XML source. The path overload owns and closes the file stream.
- **`XmlMultiStreamExtractor<T>(streams)`** — seeds a pipeline from a sequence of single-document XML streams (one record each).
- **`XmlSingleStreamLoader<T>(path, options?)` / `(stream, options?)`** — terminates a pipeline into a single-root XML document. The path overload owns and closes the file stream.
- **`XmlMultiStreamLoader<T>(streamFactory)`** — terminates a pipeline, writing one XML document per record to a per-record stream.
- **Progress overloads** — `XmlSingleStreamExtractor<T>(path, progress)` / `(stream, progress)`, `XmlMultiStreamExtractor<T>(streams, progress)`, `XmlSingleStreamLoader<T>(path, progress)` / `(stream, progress)` and `XmlMultiStreamLoader<T>(streamFactory, progress)` take an `IProgress<XmlReport>` that receives that stage's own typed reports.

### Constructor overloads

Every extractor and loader takes its source, an optional options record, and an optional logger, in that order
(`(source, options, logger)`). The record carries the stage's own settings — the `XmlReaderSettings` /
`XmlWriterSettings`, `LeaveOpen`, the loader's `RootElementName` and `IsDryRun` — together with the ones every
extractor or loader shares (`ReportingInterval`, `MaximumItemCount`, `SkipItemCount`, `ErrorPolicy`):

```csharp
var extractor = new XmlSingleStreamExtractor<Person>
(
    stream,
    new XmlSingleStreamExtractorOptions
    {
        ReaderSettings = new XmlReaderSettings { IgnoreComments = true },
        MaximumItemCount = 1_000,
    }
);

var loader = new XmlMultiStreamLoader<Person>(record => OpenFile(record), new XmlMultiStreamLoaderOptions { IsDryRun = true });
```

| Stage | Record | Own members |
|-------|--------|-------------|
| `XmlSingleStreamExtractor<T>` | `XmlSingleStreamExtractorOptions` | `ReaderSettings`, `LeaveOpen` |
| `XmlMultiStreamExtractor<T>` | `XmlMultiStreamExtractorOptions` | `ReaderSettings` |
| `XmlSingleStreamLoader<T>` | `XmlSingleStreamLoaderOptions` | `WriterSettings`, `RootElementName`, `LeaveOpen`, `IsDryRun` |
| `XmlMultiStreamLoader<T>` | `XmlMultiStreamLoaderOptions` | `WriterSettings`, `IsDryRun` |

A stage constructed without a record keeps every default. The older overloads that took the settings or a logger
positionally still exist for binary compatibility but are hidden from IntelliSense.

### Progress reporting

```csharp
var extractor = new XmlSingleStreamExtractor<Person>
(
    xmlStream,
    new XmlSingleStreamExtractorOptions { ReportingInterval = 100 } // Report every 100ms
);

var progress = new Progress<XmlReport>(report =>
    Console.WriteLine($"Progress: {report.CurrentItemCount} items, {report.CurrentSkippedItemCount} skipped")
);

var transformer = new TestTransformer<Person>();
var loader = new TestLoader<Person>(collectItems: true);

await loader.LoadAsync(transformer.TransformAsync(extractor.ExtractAsync(progress)));
```

### Skip and maximum item count

```csharp
var extractor = new XmlSingleStreamExtractor<Person>
(
    xmlStream,
    new XmlSingleStreamExtractorOptions
    {
        SkipItemCount = 10,     // Skip first 10 items
        MaximumItemCount = 5,   // Then take 5 items
    }
);

var transformer = new TestTransformer<Person>();
var loader = new TestLoader<Person>(collectItems: true);

await loader.LoadAsync(transformer.TransformAsync(extractor.ExtractAsync()));
// extractor.CurrentItemCount == 5, extractor.CurrentSkippedItemCount == 10
```

### Synchronous I/O inside the async APIs

`XmlSerializer` has no asynchronous API, so all four stages read and write each record with **synchronous**
calls on the stream you pass in, even though `ExtractAsync` / `LoadAsync` are asynchronous:

- A stream that forbids synchronous I/O makes the stage throw `InvalidOperationException`, for example an
  ASP.NET Core request or response body with the default `AllowSynchronousIO = false`.
- On file and network streams, each buffer fill or flush blocks a thread-pool thread, and the cancellation
  token cannot interrupt a blocked read or write.

Workaround: keep the stage on an in-memory buffer and do the real I/O asynchronously yourself.

```csharp
// Extract: copy the request body into memory first.
var buffer = new MemoryStream();
await request.Body.CopyToAsync(buffer, cancellationToken);
buffer.Position = 0;
var extractor = new XmlSingleStreamExtractor<Person>(buffer);

// Load: serialize into memory, then write it out asynchronously.
var output = new ArrayBufferWriter<byte>();
await new XmlSingleStreamLoader<Person>(output).LoadAsync(people, cancellationToken);
await response.Body.WriteAsync(output.WrittenMemory, cancellationToken);
```

Real asynchronous stream I/O is tracked in [#612](https://github.com/Chris-Wolfgang/ETL-Xml/issues/612).

---

## 🎯 Supported Frameworks

This library targets:

- **.NET Framework:** 4.6.2, 4.8.1
- **.NET Standard:** 2.0
- **.NET:** 5.0, 6.0, 7.0, 8.0, 10.0, 11.0

See the [NuGet package page](https://www.nuget.org/packages/Wolfgang.Etl.Xml/) for the authoritative per-TFM compatibility matrix.

## 🔍 Code Quality & Static Analysis

This project enforces **strict code quality standards** through **8 specialized analyzers** and custom async-first rules:

### Analyzers in Use

1. **Microsoft.CodeAnalysis.NetAnalyzers** - Built-in .NET analyzers for correctness and performance
2. **Roslynator.Analyzers** - Advanced refactoring and code quality rules
3. **AsyncFixer** - Async/await best practices and anti-pattern detection
4. **Microsoft.VisualStudio.Threading.Analyzers** - Thread safety and async patterns
5. **Microsoft.CodeAnalysis.BannedApiAnalyzers** - Prevents usage of banned synchronous APIs
6. **Meziantou.Analyzer** - Comprehensive code quality rules
7. **SonarAnalyzer.CSharp** - Industry-standard code analysis
8. **Microsoft.CodeAnalysis.PublicApiAnalyzers** - Tracks the shipped public surface (RS0016/RS0017)

### Async-First Enforcement

The library's own code uses **`BannedSymbols.txt`** to prohibit synchronous APIs and enforce async-first patterns.
This covers the code in this repository only: `XmlSerializer` itself still does synchronous I/O on the caller's
stream (see [Synchronous I/O inside the async APIs](#synchronous-io-inside-the-async-apis)).

**Blocked APIs Include:**
- `Task.Wait()`, `Task.Result` - Use `await` instead
- `Thread.Sleep()` - Use `await Task.Delay()` instead
- Synchronous file I/O (`File.ReadAllText`) - Use async versions
- Synchronous stream operations - Use `ReadAsync()`, `WriteAsync()`
- `Parallel.For/ForEach` - Use `Task.WhenAll()` or `Parallel.ForEachAsync()`
- Obsolete APIs (`WebClient`, `BinaryFormatter`)

---

## Building from Source

### Prerequisites
- [.NET 11.0 SDK](https://dotnet.microsoft.com/download) (older SDKs work for restoring the older TFMs but the build/test matrix targets the full range up to .NET 11.0)
- Optional: [PowerShell Core](https://github.com/PowerShell/PowerShell) for formatting scripts

### Test matrix

Every pull request runs the test suite on five legs (`.github/workflows/pr.yaml`), each over the target frameworks that runtime supports there:

| Leg | Job | Target frameworks |
|-----|-----|-------------------|
| linux-x64 | Stage 1 (coverage gate) | netcoreapp3.1, net5.0 and later |
| windows-x64 | Stage 2 | every TFM, net462 to net11.0 |
| macos-arm64 | Stage 3 | net6.0 and later |
| linux-arm64 | Stage 4 (`ubuntu-24.04-arm`) | net6.0 and later |
| windows-arm64 | Stage 5 (`windows-11-arm`) | net6.0 and later |

The Native-AOT smoke consumer is published and run on linux-x64 and linux-arm64 (`.github/workflows/aot-smoke.yaml`).

### Build Steps

```bash
# Clone the repository
git clone https://github.com/Chris-Wolfgang/ETL-Xml.git
cd ETL-Xml

# Restore dependencies
dotnet restore

# Build the solution
dotnet build --configuration Release

# Run tests
dotnet test --configuration Release

# Run code formatting (PowerShell Core)
pwsh ./scripts/format.ps1
```

### Code Formatting

This project uses `.editorconfig` and `dotnet format`:

```bash
# Format code
dotnet format

# Verify formatting
dotnet format --verify-no-changes
```

See [README-FORMATTING.md](docs/README-FORMATTING.md) for detailed formatting guidelines.

### Building Documentation

This project uses [DocFX](https://dotnet.github.io/docfx/) to generate API documentation:

```bash
# Install DocFX (one-time setup)
dotnet tool install -g docfx

# Generate API metadata and build documentation
cd docfx_project
docfx metadata  # Extract API metadata from source code
docfx build     # Build HTML documentation

# Documentation is generated in docfx_project/_site
```

The documentation is automatically built and deployed to GitHub Pages when changes are pushed to the `main` branch.

**Local Preview:**
```bash
# Serve documentation locally (with live reload)
cd docfx_project
docfx build --serve

# Open http://localhost:8080 in your browser
```

**Documentation Structure:**
- `docfx_project/` - DocFX configuration and source files
- `docfx_project/_site/` - Generated HTML documentation (deployed to GitHub Pages by `docfx.yaml`)
- `docs/` - ADRs, migration guides and CI/release notes (not generated)
- `docfx_project/index.md` - Main landing page content
- `docfx_project/docs/` - Additional documentation articles
- `docfx_project/api/` - Auto-generated API reference YAML files

---

## 🤝 Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for:
- Code quality standards
- Build and test instructions
- Pull request guidelines
- Analyzer configuration details

---

## Acknowledgments

- [Wolfgang.Etl.Abstractions](https://github.com/Chris-Wolfgang/ETL-Abstractions) — the base class framework this library builds on
- [Wolfgang.Etl.TestKit](https://github.com/Chris-Wolfgang/ETL-Test-Kit) — test doubles and contract test base classes for pipeline development
