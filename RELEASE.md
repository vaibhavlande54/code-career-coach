# Code & Career Coach — release record

**Version:** 1.3.1 (package version 1.3.1)  
**Creator and project owner:** Vaibhav Lande  
**Copyright:** © 2026 Vaibhav Lande · GPL-3.0-only  
**Implementation:** AI-assisted implementation  
**Original release:** 2026-12-30 · [original release commit](https://github.com/vaibhavlande54/code-career-coach/commit/62475ec49a7dacde9dc6e6110aaaf29446994105)  
**Provenance documentation date:** 2026-12-30 · [documented source baseline](https://github.com/vaibhavlande54/code-career-coach/commit/62475ec49a7dacde9dc6e6110aaaf29446994105)

[Live application](https://vaibhavlande54.github.io/code-career-coach/) · [public repository](https://github.com/vaibhavlande54/code-career-coach) · [Published release record](https://vaibhavlande54.github.io/code-career-coach/release.html)

## Historical validation

These findings were recorded during prior development and are not represented as newly performed tests by this documentation update.

- Initial release has 71 tracked files.
- Python-trained supervised English NLP topic classifier: 48/52 top-1 and 51/52 top-3 matches on separately authored synthetic held-out fixtures.
- 273 DSA sample/edge executions passed across Python, Java, JavaScript, TypeScript, C, C++ and Bash; nine other language solution sets were not executed.
- 18 language/technology tracks, 90 original practice questions and 11 company-style guides.
- Signed Android beta APK signature was verified; physical phone installation was not verified.

## Limitations

- The classifier measures answer-topic relevance, not truth, answer correctness, job suitability, or hiring performance. Company-style guides are not official interview questions or guaranteed hiring formats. Synthetic, limited fixtures do not establish generalized performance.
- APK SHA-256: de3d9d4fe8b93f37cb81572842b34cecab68c35227e3c6a6609dd24309947e95. See android/README.md and MODEL-CARD.md for detailed limitations.

## Attribution and integrity

The existing [LICENSE](LICENSE) and [COPYRIGHT](COPYRIGHT) remain unchanged. Third-party tools, libraries, references and their own license obligations remain attributed in the existing project materials; this copyright notice does not assert ownership of third-party works. See the README and existing reference materials.

- [Machine-readable release record](RELEASE.json).
- [Source file SHA-256 manifest](SOURCE-SHA256SUMS.txt): all tracked files for this documentation snapshot except the manifest itself. Verify from repository root with `sha256sum -c SOURCE-SHA256SUMS.txt`.
- [Website file SHA-256 manifest](docs/SHA256SUMS.txt): all deployed docs files except that manifest itself. Verify with `cd docs && sha256sum -c SHA256SUMS.txt`.

SHA-256 identifies file contents and Git commits record repository history; these are not legal registration, proof of exclusive authorship, or proof of unaided human implementation. Git commit dates and file checksums provide technical evidence only; GPL v3 permissions remain unaffected.
