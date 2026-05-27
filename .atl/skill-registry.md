# Skill Registry — calorie-tracker

Generated: 2026-05-27

## User Skills

| Skill | Trigger |
|-------|---------|
| `branch-pr` | When creating a pull request, opening a PR, or preparing changes for review |
| `go-testing` | When writing Go tests, using teatest, or adding test coverage |
| `issue-creation` | When creating a GitHub issue, reporting a bug, or requesting a feature |
| `judgment-day` | When user says "judgment day", "review adversarial", "dual review", "juzgar" |
| `skill-creator` | When user asks to create a new skill, add agent instructions, or document patterns for AI |

## Project Conventions

No project-level CLAUDE.md, AGENTS.md, or `.cursorrules` found.

## Compact Rules

### branch-pr
- Follow issue-first: always link PR to an existing issue
- Use conventional commit format in PR title
- Fill PR description with: what changed, why, how to test

### go-testing
- Use `teatest` for Bubbletea TUI testing
- Table-driven tests with `t.Run` subtests
- Use `testify/assert` for assertions

### issue-creation
- Issue title: imperative mood, concise
- Include: problem description, expected behavior, steps to reproduce (for bugs)
- Label correctly: bug, enhancement, question

### judgment-day
- Launch two independent judge sub-agents simultaneously (blind to each other)
- Synthesize findings, apply fixes, re-judge until both pass or 2 iterations max
- Escalate to user if unresolved after 2 rounds

### skill-creator
- Follow Agent Skills spec format
- Include frontmatter: name, description, trigger
- Keep skills focused and single-purpose
