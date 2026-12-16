# Review flow map — ETL-Xml

The thorough code review (`claude-sessions/standards/code-review.md`) uses this map. A **file pass** reads every file. A **flow pass** traces each flow below end to end, through every file it crosses, and checks the invariants listed against it. When a reviewer finds a flow that is missing, they add it here in the ledger PR.

The library builds on ETL-Abstractions (`ExtractorBase`, `LoaderBase`, `EtlPipeline`), so invariants I1–I4 are the ETL-Abstractions ones applied to this repo's workers; I5–I10 are specific to XML and `XmlSerializer`.

## Areas

A file belongs to the first area whose pattern it matches.

| # | Area | Paths | Files | Lines (approx.) |
|---|---|---|---|---|
| 1 | library | `src/`, `tests/` (the library, unit tests, doc-example compilation tests, SourceLink tests, AOT smoke app) | 81 | 12.1k |
| 2 | examples-docs | `examples/`, `samples/`, `benchmarks/`, `tools/`, `docs/`, `docfx_project/`, `changelog/`, `assets/`, root `*.md`, `LICENSE` | 66 | 4.8k |
| 3 | ci-build | `.github/`, `scripts/`, `.githooks/`, `.config/`, and the root build and config files (`Directory.Build.*`, `.editorconfig`, `.globalconfig`, `BannedSymbols.txt`, `global.json`, `*.slnx`, `*.slnx.DotSettings`, `coverlet.runsettings`, `.gitleaks*`, `.gitattributes`, `.gitignore`, `.template-version`) | 70 | 16.4k |

## Invariants

| Id | Name | Meaning |
|---|---|---|
| I1 | count-exact | `IncrementCurrentItemCount` / `IncrementCurrentSkippedItemCount` run exactly once per record. `SkipItemCount` and `MaximumItemCount` are honoured exactly (0, `int.MaxValue`, beyond the input), across stream boundaries in the multi-stream types, and a record skipped by the `ErrorPolicy` or deserialized to null lands in exactly one counter. |
| I2 | cancel | A cancelled token stops the work promptly and surfaces as `OperationCanceledException`; no stream is opened, read or written after the call returns. |
| I3 | progress | `XmlReport` values are monotonic, the final report reflects the true end state on success, failure and cancellation, and an injected `IProgressTimer` is wired once. |
| I4 | cleanup-ownership | `LeaveOpen` (default `true`) is honoured on every path: the caller's `Stream` is closed only when `LeaveOpen = false`. Multi-stream types dispose each stream they reach (from the enumerable or `streamFactory`) after use, including on error, and leave the ones they never reach (maximum reached, cancelled, aborted) unopened and caller-owned, as documented. The documented synchronous-I/O limit of `XmlSerializer` holds for every stream type and is not silently worse. `DeferredFileStream` opens the file only on first use and disposes once. |
| I5 | secure-xml | Readers never process DTDs or resolve external entities by default (`DtdProcessing.Prohibit`, `XmlResolver = null`) on every constructor and every TFM; caller `ReaderSettings` are cloned, not mutated, and the library-required settings (`Async`, `CloseInput`) are applied on top. |
| I6 | document-shape | The single-stream loader writes one well-formed document: root element `RootElementName` or `ArrayOf{TypeName}` (generic names encoded the way `XmlSerializer` names them, via `XmlConvert.EncodeLocalName`), an empty source writes an empty root, and no `xmlns` noise (`XmlSerializerNamespacesCache.Empty`). The single-stream extractor reads exactly the direct children of the root, and a loader's output extracts back to the same records (round-trip). |
| I7 | error-policy | A malformed element or a serialization failure goes through the options' `ErrorPolicy` once: `Abort` rethrows the original exception, `Skip` counts and continues; in the multi-stream loader a destination that cannot be opened is also an item error. |
| I8 | buffer-writer | `IBufferWriter<byte>` loaders write through `BufferWriterStream` with no extra copies and no lost or duplicated bytes; flush and `IsDryRun` behave the same as the `Stream` path. |
| I9 | aot-trim | Every public entry point that reaches `XmlSerializer` carries `[RequiresUnreferencedCode]` / `[RequiresDynamicCode]` with the `XmlSerialization` messages, so the requirement reaches the consumer's call site; `DynamicallyAccessedMembers(XmlSerialization.RecordMembers)` is truthful; polyfill attributes in `Properties/` match the BCL. |
| I10 | api-tfm | Every public-surface change is tracked in the PublicAPI files (shared, `legacy`, `modern`) and is compatible with the package-validation baseline; behaviour, including culture-independent output, is the same on every target framework (net462 … net11.0, netstandard2.0). |
| I11 | fail-closed | A CI or release gate that cannot evaluate fails instead of passing; coverage, mutation, benchmark, shadow-workload and doc-example checks read real results. |

## Flows

| Id | Flow | Path | Invariants |
|---|---|---|---|
| F1 | Extract one document | `XmlSingleStreamExtractor<TRecord>(Stream, XmlSingleStreamExtractorOptions)` → `ExtractWorkerAsync` → `CreateReaderSettings` → `AdvancePastRootElementAsync` → per element `XmlSerialization.Deserialize` → skip/max → `IncrementCurrentItemCount` | I1 I2 I4 I5 I6 I7 |
| F2 | Extract many documents | `XmlMultiStreamExtractor<TRecord>(IEnumerable<Stream>, XmlMultiStreamExtractorOptions)` → one record per stream → `Deserialize` → `ErrorPolicy` → counts → stream disposal | I1 I2 I4 I5 I7 |
| F3 | Load one document | `XmlSingleStreamLoader<TRecord>` (`Stream` or `IBufferWriter<byte>`, options with `RootElementName`, `WriterSettings`, `LeaveOpen`, `IsDryRun`) → `LoadWorkerAsync` → root element → `XmlSerialization.Serialize` per item → end root → flush | I1 I2 I4 I6 I7 I8 |
| F4 | Load many documents | `XmlMultiStreamLoader<TRecord>` (`Func<TRecord, Stream>` or `Func<TRecord, IBufferWriter<byte>>`) → per item open destination → serialize → dispose → `ErrorPolicy` on open or serialize failure | I1 I2 I4 I7 I8 |
| F5 | Pipeline extensions | `EtlPipelineXmlSourceExtensions.XmlSingleStreamExtractor` / `XmlMultiStreamExtractor` and `EtlPipelineXmlSinkExtensions.XmlSingleStreamLoader` / `XmlMultiStreamLoader` (path, `Stream`, factories) → `DeferredFileStream.ForRead` / `ForWrite` → stage progress → disposal of library-opened files | I2 I3 I4 I9 |
| F6 | Progress, logging and metrics | `CreateProgressTimer` (injected timer) → `CreateProgressReport` → `XmlReport`; `XmlLogMessages`; `XmlMetrics.RecordExtracted` / `RecordLoaded` / `RecordSkipped` / `RecordErrored` and `OperationScope` | I1 I3 |
| F7 | Trim and AOT surface | `XmlSerialization.CreateSerializer` / `RecordMembers` / message constants → `[RequiresUnreferencedCode]` on every public ctor and extension → AOT smoke app and `XmlTrimAnnotationTests` | I9 I10 |
| F8 | Documentation examples | XML doc `<example>` blocks and README snippets → `Tests.DocExamples` (`DocExampleSource`, `DocExampleCompiler`) compile them | I11 I10 |
| F9 | Packaging and release | `Directory.Build.*` → csproj → PublicAPI analyzers → package-validation baseline → SourceLink / reproducible build → `release.yaml` | I10 I11 |
| F10 | CI gates | `pr.yaml` stages and coverage gate, `build-pr.ps1`, `tfm-parity.ps1`, stryker, fuzz, AOT smoke, cross-platform differential, shadow workloads, benchmarks, CodeQL / Semgrep / DevSkim / gitleaks, protected-files guard | I11 I10 |
