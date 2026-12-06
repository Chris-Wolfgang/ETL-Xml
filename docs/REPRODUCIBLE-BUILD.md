# Reproducing & verifying the build

`Wolfgang.Etl.Xml` is built **deterministically** — `Deterministic` +
`ContinuousIntegrationBuild` + SourceLink — so the compiled assembly is a pure
function of the source at a given commit. That means **you don't have to trust our
CI**: you can rebuild the library yourself from the published tag and confirm, byte
for byte, that the assembly we shipped is the one the source produces.

Our CI checks reproducibility on every pull request with the fleet's canonical
`.github/workflows/reproducible-build.yaml`. The gate packs the same commit twice on
Ubuntu, with a full `git clean` in between, and fails unless every target framework's
`.dll` and `.pdb` is byte-identical and every `.nupkg` / `.snupkg` matches entry by
entry. A second job packs the commit on Windows and reports, without gating, whether
the hashes also match the Ubuntu build. Two inputs used to differ per OS and are pinned
(#138, #456):
`Directory.Build.targets` rewrites the SDK-generated sources (`AssemblyInfo.cs`,
`*.AssemblyAttributes.cs`, `GlobalUsings.g.cs`) to LF before compilation, and
`Directory.Build.props` makes the .NET Framework builds compile against the
`Microsoft.NETFramework.ReferenceAssemblies` package on every OS. This page is the
**consumer side**: how *you* verify it independently (#147).

## What is verified

The guarantee covers the **compiled assemblies and their symbols**
(`Wolfgang.Etl.Xml.dll` and `.pdb`, every target framework). It does **not** cover
the package files: NuGet stamps each zip entry of a `.nupkg` / `.snupkg` with the pack
time, so the same commit gives a different package file on every pack, even on one
machine. Verify the assembly inside the package, not the package envelope.

Each release attaches a **`reproducible-build-manifest.json`** listing the expected
`sha256` of the shipped assembly for every target framework, e.g.:

```json
{
  "package": "Wolfgang.Etl.Xml",
  "version": "X.Y.Z",
  "algorithm": "sha256",
  "assemblies": {
    "lib/net10.0/Wolfgang.Etl.Xml.dll": "d34db33f…",
    "lib/net8.0/Wolfgang.Etl.Xml.dll": "…"
  }
}
```

Each release also attaches two plain-text files, the same ones every library in the
fleet publishes:

- **`SHA256SUMS.txt`**: one `<sha256>  <tfm>/<file>` line for every `.dll` and `.pdb` the
  release built (`net10.0/Wolfgang.Etl.Xml.dll`, `net10.0/Wolfgang.Etl.Xml.pdb`, …), plus
  one line per published `.nupkg` / `.snupkg`. The package lines identify the exact files
  pushed to nuget.org; as above, a rebuild will not reproduce them.
- **`BUILD-MANIFEST.txt`**: the tag, commit, workflow run, exact `dotnet --version`, runner
  OS and image, and the `ContinuousIntegrationBuild` / `Deterministic` values the release
  was built with. Use its SDK line to pick the SDK for your rebuild.

Both are subjects of the release's build-provenance attestation, so you can check they
came from this repository's release workflow:

```bash
gh attestation verify SHA256SUMS.txt --repo Chris-Wolfgang/ETL-Xml
```

## Verify a published package

You need the same **major .NET SDK** the release was built with. `global.json` at the tagged
commit is the authority: it pins the SDK (currently `11.0.100`, `rollForward: latestFeature`), so an
older SDK major cannot build the tag.

```bash
# 1. Get the exact published assembly hash (from the package on nuget.org)
dotnet nuget locals -c all >/dev/null   # optional: clean caches
unzip -p Wolfgang.Etl.Xml.<version>.nupkg \
  lib/net10.0/Wolfgang.Etl.Xml.dll | sha256sum

# 2. Rebuild from source at the tag and hash your own output
git clone https://github.com/Chris-Wolfgang/ETL-Xml
cd ETL-Xml
git checkout v<version>
dotnet build src/Wolfgang.Etl.Xml/Wolfgang.Etl.Xml.csproj \
  -c Release -f net10.0 -p:ContinuousIntegrationBuild=true
sha256sum src/Wolfgang.Etl.Xml/bin/Release/net10.0/Wolfgang.Etl.Xml.dll

# 3. Compare — the two hashes, the value in reproducible-build-manifest.json and the
#    net10.0/Wolfgang.Etl.Xml.dll line in SHA256SUMS.txt must all match.
```

A match means the published binary is exactly what the tagged source compiles to,
on your machine, under your control.

## If the hashes differ

First rule out toolchain drift: a different SDK **feature band**, or a different .NET
runtime running the compiler (its version string is recorded in the PDB), changes the
output. The operating system should not (the Windows report job shows it for every pull
request). Confirm you used the SDK named in the
release and built with `-p:ContinuousIntegrationBuild=true`.

If they still differ with matching tooling, that is a genuine reproducibility
discrepancy worth reporting: open an issue titled `reproducibility: <version> hash
mismatch` with your **SDK version** (`dotnet --version`), **OS**, the **two hashes**,
and the target framework. It is treated as a security-relevant report.

## Third-party verification attestations

Independent verifiers are encouraged to publish their result following the
[Reproducible Builds project](https://reproducible-builds.org/) conventions (a
signed statement that "version X's assembly rebuilds to hash H"), for example via
[vouchsafe.io](https://vouchsafe.io/) or an [`actions/attest-build-provenance`](https://github.com/actions/attest-build-provenance)
attestation over your own rebuild. Link such an attestation on the discrepancy/verification
issue so others can find it.
