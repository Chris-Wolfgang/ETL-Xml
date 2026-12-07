# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

### Changed

### Deprecated

### Removed

### Fixed

### Security


## [0.12.0] - 2026-12-07

### Added

- Wolfgang.Etl.Xml now also targets net11.0, and its unit tests run on it. The repository builds with the .NET 11 SDK (global.json); no target framework is removed. (#548)

### Fixed

- `XmlMultiStreamExtractor` and `XmlMultiStreamLoader` now use the same defaults as the single-stream stages when no `ReaderSettings` / `WriterSettings` are given: DTDs are prohibited and no resolver is used on every target framework (on .NET Framework the old default accepted a DOCTYPE), and each destination is written as UTF-8 with a byte-order mark and indented. Output bytes of the default multi-stream loader change (BOM added); supplying settings no longer switches to a different code path. (#571)
- `XmlMultiStreamLoader<T>` now routes an exception thrown by the stream factory through `ErrorPolicy`, so a skip or dead-letter policy keeps loading past a destination that cannot be opened instead of aborting the run. (#648)
- `XmlMultiStreamLoader<T>` no longer turns a record that fails part-way into a complete, well-formed document: the destination keeps the partial output with its elements unclosed, so it no longer reads back as a valid record with members missing. (#662)

### Documentation

- The README and the class remarks of all four stages now state that `XmlSerializer` does synchronous I/O on the caller's stream inside `ExtractAsync` / `LoadAsync` (so streams that forbid synchronous I/O, such as ASP.NET Core bodies with `AllowSynchronousIO = false`, fail), with an in-memory buffering workaround; the README's "async-first" wording now says it covers the library's own code only. (#568)

### Internal

- `PackageValidationBaselineVersion` advances to 0.11.0 now that the package is on the NuGet CDN, so the next release validates its API surface against what actually shipped. (#610)
- The path-based pipeline factories now read and write through the memory-based `ReadAsync` / `WriteAsync` overloads and close the file asynchronously on `DisposeAsync` (net5.0 and later). (#660)
- Mark the surviving Stryker mutants that no test can observe with `// Stryker disable once` comments, each with its reason; no behaviour change. (#400)

## [0.11.0] - 2026-11-23

### Added

- The `EtlPipeline` XML factories (`XmlSingleStreamExtractor`, `XmlMultiStreamExtractor`, `XmlSingleStreamLoader`, `XmlMultiStreamLoader`) gain overloads that take an `IProgress<XmlReport>`, so a pipeline stage reports its own typed progress. (#582)
- The package now declares `IsAotCompatible` on net8.0+: every public constructor and `EtlPipeline` XML factory carries `[RequiresDynamicCode]` as well as `[RequiresUnreferencedCode]`, and the record type parameter carries `[DynamicallyAccessedMembers]`, so a trimmed or Native AOT application keeps the record's public properties and fields instead of silently writing and reading empty elements. (#293)

### Fixed

- Two log events now match their counterparts: a multi-stream document that deserializes to null logs at `Debug` (was `Warning`), the same level as the single-stream extractor's null-element skip, and the null-stream-factory error logs the one-based item number (`{ItemNumber}`, was the zero-based `{StreamIndex}`), the same number the thrown `InvalidOperationException` reports. (#463)
- Updated `Wolfgang.Etl.Abstractions`, `Wolfgang.Etl.ErrorPolicies`, `Wolfgang.Etl.TestKit` and `Wolfgang.Etl.TestKit.Xunit` to 0.28.0. The update brings two behaviour fixes to pipelines built with this library: `EtlPipelineProgress.LoadedItemCount` is now the loader's own count of loaded records (it no longer over-reports when a loader skips records, discards one through an error policy or stops at `MaximumItemCount`), and when a run fails or is cancelled and the final progress report also throws, the caller now receives the run's own exception. The multi-stream loader idempotency test now derives from the three-type-argument `IdempotentLoaderContractTests<TSut, TItem, TProgress>` (the two-argument base is obsolete) and no longer overrides `GetCurrentItemCount`. (#593)
- `XmlSingleStreamExtractor<T>` no longer deserializes one record past `MaximumItemCount` (which could throw on a malformed record the caller never asked for), and `XmlMultiStreamExtractor<T>` no longer pulls — and so opens, for a lazy sequence such as `Select(File.OpenRead)` — one stream past `MaximumItemCount` or after cancellation, which leaked the stream. (#565)
- `XmlSingleStreamLoader<T>` now derives a valid default root element name for generic record types (`G<int>` gives `ArrayOfGOfInt32`, as `XmlSerializer` would name it) instead of an invalid `ArrayOfG`1` that failed on the first write. Documentation corrected: the README gzip snippet now passes `LeaveOpen = false` as its comment says, and the `RootElementName` and loader constructor `ArgumentException` docs now list the invalid-local-name case. (#569)
- `XmlSingleStreamLoader<T>` no longer repairs the output after a failed or cancelled load. Previously the writer was disposed on the failure path, which closed the root element and left a complete, well-formed document holding only the records written so far. The buffered bytes are now flushed and the stream closed directly (when `LeaveOpen = false`), so the root element stays unclosed and the truncation is visible to any consumer that parses the file. (#570)
- `XmlMultiStreamExtractor` now records the `wolfgang.etl.xml.items.errored` metric when the error policy skips or dead-letters a stream, matching `XmlMultiStreamLoader`. (#480)
- `XmlMultiStreamExtractor` now throws `InvalidOperationException` ("The stream sequence yielded null for stream number N.") when the caller's stream sequence contains a `null` element, instead of a `NullReferenceException`, matching the multi-stream loader's null-stream error. (#595)
- `XmlMultiStreamExtractor` stops before opening the next stream once `MaximumItemCount` is reached, instead of reading, disposing and discarding one stream past the limit. (#500)
- The path-based pipeline factories `XmlSingleStreamLoader<T>(path, options)` and `XmlSingleStreamExtractor<T>(path)` now open their file on first use instead of when the pipeline is composed. A dry run no longer truncates or creates the destination file, an abandoned or pre-cancelled pipeline no longer leaks a locked input file, and a missing input file now surfaces as `FileNotFoundException` when the pipeline runs rather than when it is composed. (#564)
- The path-based `XmlSingleStreamLoader<T>(path, options)` pipeline sink now closes the file it opened when the loader rejects its options (for example an empty `RootElementName`), instead of leaking the handle. (#479)

### Documentation

- The `XmlMultiStreamLoader` remarks now say that each document carries the default `xmlns:xsi`/`xmlns:xsd` declarations, which `XmlSingleStreamLoader` omits. (#466)
- XML doc comments match the code: the multi-stream extractor example uses the options record, the hidden `(source, options = null)` overloads say why they are hidden, the multi-stream extractor documents that streams it never reaches stay caller-owned, and issue numbers no longer appear in IntelliSense text. (#485)

### Internal

- `PackageValidationBaselineVersion` advances to 0.10.0 now that the package is on the NuGet CDN, so the next release validates its API surface against what actually shipped. (#393)
- On net5.0, net6.0 and net7.0 the buffer-writer loaders now write spans and memory straight into the `IBufferWriter<byte>` (they previously rented and copied an array), and net8.0+ also skips that copy for `WriteAsync(ReadOnlyMemory<byte>)`. (#487)
- Updated `Wolfgang.Etl.Abstractions`, `Wolfgang.Etl.ErrorPolicies`, `Wolfgang.Etl.TestKit` and `Wolfgang.Etl.TestKit.Xunit` to 0.27.0. (#581)
- `XmlSingleStreamLoader` constructor comments state the delegation rule only; the incident history they narrated stays in the 0.7.0 CHANGELOG entry. No code changed. (#463)
- Added the opt-in idempotency contract tests for `XmlMultiStreamLoader<T>`, which can be run more than once on the same instance. (#583)
- The `CheckNamespace` suppression in each framework polyfill now sits directly above its `namespace` line; no behaviour change. (#596)
- The internal `RequiresDynamicCode` / `RequiresUnreferencedCode` polyfills on older target frameworks back `Message` with a field instead of an auto-property; no public surface changed. (#557)
- Source files use the repository's three-blank-lines-between-members spacing throughout; no code changed. (#507)

## [0.10.0] - 2026-09-22

### Added

- Built against `Wolfgang.Etl.Abstractions` 0.25.0 (and TestKit / TestKit.Xunit 0.25.0; the release itself ships against 0.26.0, see Internal): the base-stage `ReportingInterval` / `MaximumItemCount` / `SkipItemCount` setters are deprecated fleet-wide in favour of the options record, and `IncrementCurrentItemCount(int)` / `IncrementCurrentSkippedItemCount(int)` are available to derived stages. (#350)

### Fixed

- Packages ship one `THIRD-PARTY-NOTICES.md` - the per-package file generated from each project's own NuGet closure - instead of failing to pack (`NU5118`) because the repository-wide file was still added alongside it. (#377)
- Ship `net5.0`, `net6.0` and `net7.0` assemblies: the `netstandard2.0` build, loaded beside the `net5.0`+ `Wolfgang.Etl.Abstractions` asset, would throw `MissingMethodException` on any write to an inherited options-record property (`IsExternalInit` modreq mismatch). Each runtime now gets an assembly compiled against its matching Abstractions asset. (#315)

### Documentation

- `THIRD-PARTY-NOTICES.md` added at the repo root (shipped runtime dependencies with version and licence) and packed into the NuGet package. (#283)

### Internal

- Built against Wolfgang.Etl.Abstractions / ErrorPolicies / TestKit / TestKit.Xunit 0.26.0 (trim- and native-AOT-compatible on net8.0+; no API change from 0.25.0), so the package now requires Abstractions 0.26.0 or later. (#380)
- New `src/.editorconfig`: S1133 (scheduled `[Obsolete]` setters, #311) and S3427 (optional-parameter overlaps with the single-argument constructors that #253 / #281 retire) are off for the src project until the 2026-12-15 removal wave, with dated notes. (#364)
- Redundant `using`s removed from five unit-test files. (#365)
- The options constructor assigns the stage's backing fields directly instead of going through the deprecated setters, so the `CS0618` suppressions that covered those writes are gone. Neither loader's deprecated setter validates, so no record-side guard was needed. (#347)
- Record the compiler-synthesized members of the shipped records in `PublicAPI.Shipped.txt` (per-TFM files for the covariant `<Clone>$` lines); they were public all along, no surface change. (#315)

## [0.9.0] - 2026-09-16

### Added

- **Options records for all four stages** (ADR-0009, Chris-Wolfgang/ETL-Abstractions#455). `XmlSingleStreamExtractorOptions` and
  `XmlSingleStreamLoaderOptions` become `sealed record`s (they were classes) and gain `ReaderSettings` / `WriterSettings`
  and, on the loader, `IsDryRun`; new `XmlMultiStreamExtractorOptions` and `XmlMultiStreamLoaderOptions` carry the same for
  the multi-stream stages. All four inherit the Wolfgang.Etl.Abstractions 0.24 base records (`ExtractorOptions` /
  `LoaderOptions`), so `ReportingInterval`, `MaximumItemCount`, `SkipItemCount` and `ErrorPolicy` are configured through
  the same object as every XML setting and applied by the base constructor.
- `XmlMultiStreamExtractor<T>(streams, options, logger = null)`, `XmlMultiStreamLoader<T>(streamFactory, options,
  logger = null)` and `XmlMultiStreamLoader<T>(bufferWriterFactory, options, logger = null)`: the record constructors the
  single-stream stages already had. The existing constructors are unchanged in this release.

### Changed

- Fifteen constructors are hidden from IntelliSense (`[EditorBrowsable(Never)]`) and retained permanently for binary
  compatibility: the single-argument ones (#253, #281) and every overload that took the reader/writer settings or a
  logger positionally, all superseded by `(source, options, logger)` with the settings on the record. Not `[Obsolete]`:
  positional calls bind to them by exact match, so a warning could only be silenced by rewriting the call, and removal
  would fail un-rebuilt callers at runtime. Nothing changes for callers.
- `Wolfgang.Etl.Abstractions` / `.ErrorPolicies` 0.23.2 → 0.24.0 (`.TestKit` / `.TestKit.Xunit` for the test project). The two
  dry-run contract tests use the now non-generic TestKit base.

- **`logger` is now an optional trailing constructor parameter on the multi-stream types.** The six
  required-logger constructors on `XmlMultiStreamExtractor<T>` and `XmlMultiStreamLoader<T>`
  (including the `IBufferWriter<byte>` factory overloads) now declare `ILogger<T>? logger = null`.
  Passing `null` — or omitting it — resolves to `NullLogger.Instance` instead of throwing
  `ArgumentNullException`.

  This completes the constructor convergence begun on the single-stream types: every extractor and
  loader in the package now takes the logger last and optional, matching the fleet-wide convention.
  A side effect is that `XmlReaderSettings` / `XmlWriterSettings` can now be supplied *without* also
  supplying a logger, which previously required passing one.

  Not a breaking change: each parameter list is unchanged, so the emitted signatures are identical
  and PackageValidation against the published baseline passes.

### Deprecated

- `XmlSingleStreamLoader<T>.IsDryRun` and `XmlMultiStreamLoader<T>.IsDryRun` setters — `[Obsolete]` on the **setter accessor**
  (reads stay warning-free), pointing at the options record. Nothing is removed; removal follows in a later release.

### Removed

- `XmlSingleStreamLoader<TRecord>` and `XmlMultiStreamLoader<TRecord>` no longer implement `ISupportDryRun`;
  Wolfgang.Etl.Abstractions 0.24 removes the interface (Chris-Wolfgang/ETL-Abstractions#457). `IsDryRun` itself is
  unchanged for readers and now also configurable through the loaders' options records.

## [0.8.1] - 2026-08-21

Maintenance release — no `Wolfgang.Etl.Xml` source-behaviour changes since 0.8.0. Closes the
code-scanning umbrella #260: 485 open alerts on `main` are now 0 InspectCode, 0 zizmor, and 19
Scorecard (all under the < 25 floor), landed via #273 and #276.

### Changed

- Transitive floor for `Wolfgang.Etl.Abstractions` raised from **0.22.0** to **0.23.2**.
  Consumers building with `TreatWarningsAsErrors` may need to update their
  `Wolfgang.Etl.Abstractions` reference in lockstep; see the Abstractions release notes for the
  0.23.x consumer-visible notes.

## [0.8.0] - 2026-08-13

### Changed

- Adopted **ETL core 0.22.0** — `Wolfgang.Etl.Abstractions` 0.21.0 -> 0.22.0, along with the
  test-only `Wolfgang.Etl.TestKit` / `Wolfgang.Etl.TestKit.Xunit` references. 0.22.0 is the release in
  which the TestKit packages were folded into the ETL-Abstractions repository and now build and ship
  from there. The public API of all four core packages is unchanged.
- Inherited from Abstractions 0.22.0: the `await foreach` sites in `ExtractorBase` and
  `TransformerBase` now use `ConfigureAwait(false)`, removing a sync-over-async deadlock risk for
  consumers on the `net462` and `netstandard2.0` targets that drive the pipeline from a
  synchronization context. No behavioural change on the modern targets.

## [0.7.0] - 2026-08-12

### Fixed

- **Data loss: a record following an element that deserialized to `null` was silently dropped.**
  `XmlSingleStreamExtractor<T>` recorded "the reader is already advanced" only after a successful
  deserialize, so a `null` result (for example an `xsi:nil` element) fell through to another
  `ReadAsync()` and consumed the *next* sibling's start tag. Given `<nil/>`, `Bob`, `Carol` the
  extractor returned only `Carol`. It now returns `Bob` and `Carol`. Found by mutation testing (#127).
- **`LeaveOpen` was ignored by the `(stream, logger)` constructors, closing the caller's stream.**
  `XmlSingleStreamExtractor<T>` and `XmlSingleStreamLoader<T>` initialized their fields
  independently in each overload, and the two-parameter logger overloads never assigned the
  backing field — so it defaulted to `false` and the stream was closed on completion, the opposite
  of the documented `LeaveOpen = true`. Every constructor now delegates to a single private
  initializer, so the default cannot diverge per overload again.

### Added

- **Canonical constructors that accept options and a logger together.** Previously a logger could
  only be supplied by giving up the options record or by also passing `XmlReaderSettings` /
  `XmlWriterSettings`. New overloads take `(source, options, logger)` with `logger` optional:
  - `XmlSingleStreamExtractor<T>(Stream, XmlSingleStreamExtractorOptions?, ILogger<...>?)`
  - `XmlSingleStreamLoader<T>(Stream, XmlSingleStreamLoaderOptions?, ILogger<...>?)`
  - `XmlSingleStreamLoader<T>(IBufferWriter<byte>, XmlSingleStreamLoaderOptions?, ILogger<...>?)`

  Purely additive — existing constructors are unchanged and still bind exactly as before. They
  become redundant and are scheduled to be marked `[Obsolete]` in 0.8.0 and removed in 0.9.0
  (see the deprecation tracking issue); nothing is deprecated in this release, so upgrading
  cannot break a build that treats warnings as errors.

## [0.6.0] - 2026-08-10

### Added

- `IBufferWriter<byte>` loader overloads (#8) for zero intermediate buffering. `XmlSingleStreamLoader<T>` accepts an `IBufferWriter<byte>` and `XmlMultiStreamLoader<T>` accepts a per-item `Func<TRecord, IBufferWriter<byte>>` — serialized bytes flow straight into the caller's buffer writer (e.g. a `System.IO.Pipelines.PipeWriter` or `ArrayBufferWriter<byte>`) through an internal write-only stream adapter, avoiding a `MemoryStream` round-trip. Output is byte-for-byte identical to the `Stream` overloads.
- Built-in OpenTelemetry / `System.Diagnostics.Metrics` instrumentation (#12). Every extractor and loader emits to the **`Wolfgang.Etl.Xml`** meter — counters `wolfgang.etl.xml.items.extracted` / `.loaded` / `.skipped` / `.errored` and the `wolfgang.etl.xml.operation.duration` histogram (ms) — each tagged with `etl.operation` (`extract`/`load`), `etl.component` (`XmlSingleStream`/`XmlMultiStream`), and `etl.record_type`. Subscribe with a `MeterListener` or OpenTelemetry; instruments are no-ops (zero measurable overhead) when no listener is registered, and no configuration is required from the caller.

## [0.5.0] - 2026-08-09

### Added

- Per-item error handling / dead-lettering on the multi-stream extractor and loader (#11). `XmlMultiStreamExtractor<T>` and `XmlMultiStreamLoader<T>` now honour the assignable `ErrorPolicy` inherited from the Abstractions base stages (0.21+): assign one of `Wolfgang.Etl.ErrorPolicies.ItemErrorPolicy`'s ready-made policies (`Skip`, `SkipAndLog`, `SkipAndDeadLetter`, `SkipDeadLetterAndLog`) to skip or dead-letter a stream/record that fails to deserialize/serialize and keep going, with the count surfaced via `CurrentErrorItemCount`. The default remains fail-fast. The single-stream classes keep fail-fast semantics (a shared streaming document cannot resume mid-record) — use the multi-stream variants for per-record error capture.
- Dry-run support on the loaders (#176). `XmlSingleStreamLoader<T>` and `XmlMultiStreamLoader<T>` implement `ISupportDryRun`: set `IsDryRun = true` to enumerate the source, honour `SkipItemCount` / `MaximumItemCount`, advance progress counters, and log exactly as a real load, but write nothing to the output stream(s) (the single-stream loader emits no document at all; the multi-stream loader never invokes the destination-stream factory). Defaults to `false` (fail-safe: real writes).

## [0.4.0] - 2026-08-08

### Changed

- Marked the public extractor/loader constructors (`XmlSingleStreamExtractor<T>`, `XmlMultiStreamExtractor<T>`, `XmlSingleStreamLoader<T>`, `XmlMultiStreamLoader<T>`) with `[RequiresUnreferencedCode]` (#135): the library (de)serializes via `System.Xml.Serialization.XmlSerializer`, which relies on runtime reflection / `Reflection.Emit` and is not trim / Native-AOT safe. Consumers running trim or AOT analysis now get an explicit diagnostic at these call sites rather than a silent runtime failure.
- Upgraded `Wolfgang.Etl.Abstractions` 0.16.1 → 0.20.0 (adds the use-after-dispose contract, per-item error-handling hooks, and the overflow-safe `long` `EtlPipelineProgress` counters). Test project upgraded to `Wolfgang.Etl.TestKit` / `Wolfgang.Etl.TestKit.Xunit` 0.13.0.

- Documentation for customizing the serialized XML (#14): a README "Customizing the serialized XML" section covering the standard `System.Xml.Serialization` attributes the extractors/loaders honour (`XmlRoot`, `XmlElement`, `XmlAttribute`, `XmlIgnore`, …), and a note that attribute-free customization via `XmlAttributeOverrides` is not currently supported (the serializer is built from the type alone).
- Documentation, an example, and tests for XSD validation during extraction (#10): passing an `XmlReaderSettings` with `ValidationType.Schema` and a loaded `XmlSchemaSet` to `XmlSingleStreamExtractor<T>` validates the source against the schema as it is read. A violation surfaces from `ExtractAsync` as an `InvalidOperationException` wrapping the `XmlSchemaValidationException`.

### Fixed

- `XmlSingleStreamLoader` and `XmlMultiStreamLoader` now honour a `CancellationToken` that is already cancelled when `LoadAsync` is called by consuming nothing from the source — the cancellation is observed before the first item is pulled, matching the extractors and the `LoaderBase` contract in TestKit 0.13.

## [0.3.0] - 2026-07-21

### Added

- `EtlPipeline` XML source/sink factories (#66): `XmlSingleStreamExtractor<T>`, `XmlMultiStreamExtractor<T>`, `XmlSingleStreamLoader<T>`, and `XmlMultiStreamLoader<T>` extension methods that plug XML sources and sinks straight into the fluent `EtlPipeline` chain (e.g. `EtlPipeline.Create().XmlSingleStreamExtractor<Person>("in.xml").XmlSingleStreamLoader<Person>("out.xml").RunAsync()`). Path-based factories own and close the file stream (on success and failure); stream-based factories honour the caller's `LeaveOpen`.
- Documentation and a runnable example for reading/writing compressed (`.xml.gz`) streams by wrapping the underlying stream in a `GZipStream` (#13): README "Compressed streams" section, a Features-table row, and the `CompressedStreamRoundTripAsync` example in `examples/Wolfgang.Etl.Xml.Examples`.

### Changed

- Bumped `Wolfgang.Etl.Abstractions` 0.15.0 → 0.16.0 (ships `EtlPipeline`).

## [0.2.2] - 2026-07-06

### Changed

- Dependabot bump: dotnet-dependencies group (8 packages).

## [0.2.1] - 2026-06-26

Canonical maintenance round + binding-stability fix. Public API and runtime behavior unchanged from 0.2.0.

### Added
- PublicApiAnalyzers scaffolding (baseline file deferred to a follow-up IDE-fix pass).
- Canonical NuGet package metadata (Authors, Copyright, SourceLink, snupkg symbols).
- Stryker mutation-testing workflow.
- Coverage report published alongside generated docs.
- CodeQL `security-extended` query pack.
- `versions.json` preservation guard on docs publish.
- BenchmarkDotNet → gh-pages chart workflow (when `benchmarks/` exists).
- `docs/DOCFX-VERSION-PICKER.md`.
- `verify-docs-build` job in `release.yaml`.

### Changed
- Fleet template-drift sync against `repo-template`.
- `<Nullable>enable</Nullable>` consolidated into `Directory.Build.props`.
- Dependabot now tracks the `github-actions` ecosystem.
- Analyzer `PackageReference`s centralized in `Directory.Build.props`.
- Removed post-setup bootstrap files (`REPO-INSTRUCTIONS.md`, `scripts/setup.ps1`, `Setup-BranchRuleset.ps1`, `Setup-GitHubPages.ps1`).

### Fixed
- Restored explicit `<AssemblyVersion>1.0.0.0</AssemblyVersion>` and prerelease-safe `<FileVersion>` so .NET Framework consumers keep binding stability across patch releases.
- Duplicate `verify-docs-build:` job key in `release.yaml`.
- Garbled "Code Quality" heading in `README.md`.

## [0.2.0] - 2026-04-28

### Added
- `leaveOpen` and `rootElementName` parameters on the single-stream extractor and loader ([#45](https://github.com/Chris-Wolfgang/ETL-Xml/pull/45)).
- `(stream, logger)` constructors on all four XML classes ([#48](https://github.com/Chris-Wolfgang/ETL-Xml/pull/48)).
- SBOM generation in the release workflow ([#20](https://github.com/Chris-Wolfgang/ETL-Xml/pull/20)).
- `gitleaks` scanning + concurrency in the PR workflow ([#21](https://github.com/Chris-Wolfgang/ETL-Xml/pull/21), [#25](https://github.com/Chris-Wolfgang/ETL-Xml/pull/25)).
- `SECURITY.md` ([#32](https://github.com/Chris-Wolfgang/ETL-Xml/pull/32)).
- `netcoreapp3.1` to the test `TargetFrameworks` matrix ([#29](https://github.com/Chris-Wolfgang/ETL-Xml/pull/29)).
- Local `build-pr.ps1` script that mirrors the PR checks ([#31](https://github.com/Chris-Wolfgang/ETL-Xml/pull/31)).
- `setup.ps1` carried over from `repo-template` ([#53](https://github.com/Chris-Wolfgang/ETL-Xml/pull/53)).

### Changed
- `ILogger` parameters are now optional rather than required ([#36](https://github.com/Chris-Wolfgang/ETL-Xml/pull/36)).
- Removed the 2-parameter `(stream, logger)` constructors that caused overload ambiguity ([#38](https://github.com/Chris-Wolfgang/ETL-Xml/pull/38)) — re-introduced cleanly in [#48](https://github.com/Chris-Wolfgang/ETL-Xml/pull/48).
- Synced `pr.yaml` and `release.yaml` with `repo-template` ([#27](https://github.com/Chris-Wolfgang/ETL-Xml/pull/27), [#28](https://github.com/Chris-Wolfgang/ETL-Xml/pull/28)).
- Release-workflow actions upgraded to Node 24 ([#57](https://github.com/Chris-Wolfgang/ETL-Xml/pull/57)).
- Analyzer `PackageReference`s moved out of `Directory.Build.props` into individual csproj files ([#46](https://github.com/Chris-Wolfgang/ETL-Xml/pull/46), [#47](https://github.com/Chris-Wolfgang/ETL-Xml/pull/47)).
- Renamed `codeql.yml` → `codeql.yaml` ([#52](https://github.com/Chris-Wolfgang/ETL-Xml/pull/52)).
- Version bumped to 0.2.0 with refreshed `Wolfgang.Etl.*` dependencies ([#56](https://github.com/Chris-Wolfgang/ETL-Xml/pull/56)).

### Fixed
- Consolidated gh-pages deploys into a single commit ([#17](https://github.com/Chris-Wolfgang/ETL-Xml/pull/17)).
- SonarAnalyzer errors that were blocking every PR ([#40](https://github.com/Chris-Wolfgang/ETL-Xml/pull/40)).
- `Microsoft.NET.Test.Sdk` incompatibility with `netcoreapp3.1` ([#42](https://github.com/Chris-Wolfgang/ETL-Xml/pull/42)).
- Stale documentation and missing `README-FORMATTING.md` ([#44](https://github.com/Chris-Wolfgang/ETL-Xml/pull/44)).
- Test analyzer errors (MA0074, S108, AsyncFixer01) ([#41](https://github.com/Chris-Wolfgang/ETL-Xml/pull/41)).
- `.gitleaks.toml` regex quoting ([#33](https://github.com/Chris-Wolfgang/ETL-Xml/pull/33)).

### Security
- Added `.gitleaks.toml` to scan for committed secrets ([#18](https://github.com/Chris-Wolfgang/ETL-Xml/pull/18)).

## [0.1.0] - 2026-03-24

Initial public release.

### Added
- `Wolfgang.Etl.Xml` library — extractors and loaders for the Wolfgang ETL pattern:
  - `XmlSingleStreamExtractor<T>` / `XmlSingleStreamLoader<T>` — root-element-wrapped multi-item documents.
  - `XmlMultiStreamExtractor<T>` / `XmlMultiStreamLoader<T>` — one document per stream.
- Benchmarks and example projects ([#2](https://github.com/Chris-Wolfgang/ETL-Xml/pull/2)).
- Multi-TFM targeting: `net462`, `net481`, `netstandard2.0`, `net8.0`, `net10.0`.

### Fixed
- Dropped `netcoreapp3.1` from the test TFM matrix where the CI image does not provide the SDK ([#16](https://github.com/Chris-Wolfgang/ETL-Xml/pull/16)).

[Unreleased]: https://github.com/Chris-Wolfgang/ETL-Xml/compare/v0.12.0...HEAD
[0.12.0]: https://github.com/Chris-Wolfgang/ETL-Xml/compare/v0.11.0...v0.12.0
[0.11.0]: https://github.com/Chris-Wolfgang/ETL-Xml/compare/v0.10.0...v0.11.0
[0.10.0]: https://github.com/Chris-Wolfgang/ETL-Xml/compare/v0.9.0...v0.10.0
[0.9.0]: https://github.com/Chris-Wolfgang/ETL-Xml/compare/v0.8.1...v0.9.0
[0.8.1]: https://github.com/Chris-Wolfgang/ETL-Xml/compare/v0.8.0...v0.8.1
[0.8.0]: https://github.com/Chris-Wolfgang/ETL-Xml/compare/v0.7.0...v0.8.0
[0.7.0]: https://github.com/Chris-Wolfgang/ETL-Xml/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/Chris-Wolfgang/ETL-Xml/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/Chris-Wolfgang/ETL-Xml/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/Chris-Wolfgang/ETL-Xml/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/Chris-Wolfgang/ETL-Xml/compare/v0.2.2...v0.3.0
[0.2.2]: https://github.com/Chris-Wolfgang/ETL-Xml/compare/v0.2.1...v0.2.2
[0.2.1]: https://github.com/Chris-Wolfgang/ETL-Xml/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/Chris-Wolfgang/ETL-Xml/compare/v.0.1.0...v0.2.0
[0.1.0]: https://github.com/Chris-Wolfgang/ETL-Xml/releases/tag/v.0.1.0
