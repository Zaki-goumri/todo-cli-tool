# clickup-cli

Terminal-first ClickUp helper with local SQLite todos.

## Setup

```bash
pnpm install
cp .env.example .env
```

Set your ClickUp API key in `.env`:

```bash
CLICKUP_API_KEY=your_clickup_api_key
```

## Run CLI

```bash
pnpm cli --help
```

Install as a global terminal command:

```bash
pnpm install
pnpm build
pnpm link --global
```

Then use it anywhere:

```bash
cu --help
clickup-cli today
```

To remove global link later:

```bash
pnpm uninstall -g clickup-cli
```

Quick dashboard (best daily command):

```bash
pnpm today
```

## Commands

### Configure defaults

```bash
pnpm cli init --team-id <team_id> --assignee <user_id>
```

Saved values are stored in local SQLite config and reused by ClickUp commands.

### Local todos

```bash
pnpm cli todo:add "Ship terminal MVP" --priority high
pnpm cli todo:list
pnpm cli todo:list --status open
pnpm cli todo:done 1
pnpm cli todo:rm 1
```

### ClickUp access

```bash
pnpm cli clickup:teams
pnpm cli clickup:spaces --team-id <team_id>
pnpm cli clickup:tasks --team-id <team_id> --assignee <user_id> --page 0
pnpm cli clickup:sprints --space-id <space_id>
pnpm cli clickup:sprint-tasks --view-id <view_id>
```

`clickup:tasks` defaults to non-closed tasks.

Sprint commands:

- `clickup:sprints`: list sprint-like views (workspace/space)
- `clickup:sprint-tasks`: list active tasks for one view/sprint

## Daily usage

1. Save your defaults once:

```bash
pnpm cli init --team-id <team_id> --assignee <your_user_id>
```

2. Open terminal and check your board:

```bash
pnpm today
```

Optional daily tuning:

```bash
pnpm today --limit 12
```

3. Manage local coding todos quickly:

```bash
pnpm cli todo:add "refactor auth guard"
pnpm cli todo:list --status open
```

## Local storage

CLI data is stored in:

```text
.clickup-cli/data.db
```

Ignored by git.
