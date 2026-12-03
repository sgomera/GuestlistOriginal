# Copilot skills

Add repository-specific GitHub Copilot skills in this directory. Each skill needs its own lowercase, hyphenated folder and a file named `SKILL.md`:

```text
.github/skills/
└── skill-name/
    └── SKILL.md
```

Start each `SKILL.md` with YAML frontmatter containing a unique `name` matching the folder and a `description` that says what the skill does and when Copilot should use it:

```markdown
---
name: skill-name
description: Explain what this skill does and when Copilot should use it.
---

# Instructions

Write focused, actionable steps for the task this skill covers.
```

Keep each skill focused on a specific workflow. Add supporting examples or scripts inside that skill's folder only when they are useful, and reference them from `SKILL.md`. Do not add `allowed-tools` unless the skill genuinely needs them and their use is trusted.

This README explains the folder; it is not itself a Copilot skill.
