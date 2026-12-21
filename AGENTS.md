# Repository instructions for coding agents

## Release and versioning (mandatory)

- Release Please owns release versions and release entries in CHANGELOG.md. The source of truth is the latest published GitHub release/tag and Conventional Commits, not a manually anticipated version.
- Do not change the version in package.json, package-lock.json (when present), or other version metadata, or add a versioned release entry to CHANGELOG.md in ordinary feature, fix, dependency, or documentation PRs.
- Use Conventional Commits: `fix:` for a patch, `feat:` for a backward-compatible minor release, and `feat!:` or a `BREAKING CHANGE:` footer for a major release. Use `docs:`, `chore:`, or other accurate types for non-release changes. Do not misclassify changes merely to force a release number.
- For an intentional exceptional override, use an explicitly approved `Release-As: x.y.z` commit footer according to the Release Please documentation; never hand-bump the files.
- Before merging a release PR, compare its proposed version, package metadata, changelog and last published tag. Stop and report any regression or mismatch. Verify CI on the exact head commit.
- The maintainer approves the release PR. Release Please creates the tag/release; Docker publication must use the identical version tag. Confirm that both the versioned Docker image and intended `latest` tag were published successfully. A successful GitHub release alone is not evidence of a successful Docker publication.
- Do not create tags/releases manually, change release automation, merge, publish images, or bypass branch protection without explicit maintainer authorization.
- Keep the existing MIT functionality intact; test compatibility and use a simulated OPC UA server for local tests, never a production controller.

See [CONTRIBUTING.md](CONTRIBUTING.md) for contributor guidance.
