# Git Workflow

Recent history commonly uses `feat:`, `fix:`, and `chore:` prefixes with short imperative summaries. Follow that pattern, for example `fix: preserve commuter selection on upload`.

PR descriptions should explain the behavior change, link relevant issues when available, and list verification results. Include screenshots for UI changes.

Keep the two application lockfiles committed beside their manifests. For moves,
avoid unrelated formatting so Git can detect renames. Backend migration uses a
file snapshot, not a nested Git repository or history merge. Review untracked files
before staging; private PDF fixtures and environment files must stay ignored.
