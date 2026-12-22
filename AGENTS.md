# Economy Mode — repository instructions (proposed 2026-12-22)

- For each checkpoint run relevant deterministic tests (`node --test tests/*.test.cjs` at module boundary); independently verify economic logic and expected values. For UI changes run the affected browser cases. For documentation-only changes review the diff; do not claim unrun tests passed.
- Draft PRs receive unit CI; full browser smoke runs on non-draft PRs, on main pushes and by manual dispatch. Superseded PR runs are cancelled; preserve all existing assertions, release and security controls. Before merge/release, require unit and browser success at the exact ready PR HEAD, plus separate owner approval. Do not equate skipped browser with success.
- Do not change Pages deployment settings, publish, merge, or push main without approval. Use synthetic data, no credentials or private course data in the repository. Record SHA, evidence and NOT RUN. Prefer 2-core Codespaces, stop idle environments after preserving work.
