import { Command, CommandRunner, Option } from 'nest-commander';
import { ClickupService } from '../services/clickup.service';
import { ConfigStoreService } from '../services/config-store.service';
import { TodoService, TodoStatus } from '../services/todo.service';

interface TodayOptions {
  teamId?: string;
  assignee?: string;
  page?: number;
  limit?: number;
}

type AnyRecord = Record<string, unknown>;

const CLOSED_STATUS = new Set([
  'done',
  'shipped',
  'closed',
  'complete',
  'completed',
]);

@Command({
  name: 'today',
  description: 'Show open local todos and active ClickUp tasks.',
})
export class TodayCommand extends CommandRunner {
  constructor(
    private readonly todoService: TodoService,
    private readonly clickupService: ClickupService,
    private readonly configStore: ConfigStoreService,
  ) {
    super();
  }

  async run(_: string[], options?: TodayOptions): Promise<void> {
    const teamId = options?.teamId ?? this.configStore.get('team_id');
    const assignee =
      options?.assignee ?? this.configStore.get('assignee') ?? undefined;
    const limit = options?.limit ?? 12;

    process.stdout.write('\n=== Today Dashboard ===\n\n');

    const openTodos = this.todoService.listTodos(TodoStatus.OPEN);
    process.stdout.write(`Local Todos (open): ${openTodos.length}\n`);

    if (openTodos.length === 0) {
      process.stdout.write('- no local todos\n\n');
    } else {
      for (const todo of openTodos) {
        process.stdout.write(
          `- #${todo.id} [${todo.priority}] ${todo.title}\n`,
        );
      }
      process.stdout.write('\n');
    }

    if (!teamId) {
      process.stdout.write(
        'ClickUp Tasks: skipped (missing team_id). Run: pnpm cli init --team-id <id>\n',
      );
      return;
    }

    const payload = await this.clickupService.getTasks({
      teamId,
      assignee,
      includeClosed: true,
      page: options?.page,
    });

    const activeTasks = this.extractTasks(payload)
      .filter((task) => !CLOSED_STATUS.has(this.taskStatus(task)))
      .slice(0, limit);

    process.stdout.write(
      `ClickUp Tasks (active): ${activeTasks.length}${
        activeTasks.length === limit ? ` (showing first ${limit})` : ''
      }\n`,
    );

    if (activeTasks.length === 0) {
      process.stdout.write('- no active ClickUp tasks\n');
      return;
    }

    const grouped = this.groupByStatus(activeTasks);
    const orderedStatuses = Object.keys(grouped).sort((a, b) =>
      a.localeCompare(b),
    );

    for (const status of orderedStatuses) {
      process.stdout.write(`\n${status.toUpperCase()}\n`);
      for (const task of grouped[status] ?? []) {
        const taskId = this.readString(task.id, '-');
        const priority = this.readNestedString(
          task,
          ['priority', 'priority'],
          'normal',
        );
        const name = this.readString(task.name, 'Unnamed task');
        process.stdout.write(`- ${taskId} [${priority}] ${name}\n`);
      }
    }
  }

  @Option({
    flags: '-t, --team-id [teamId]',
    description: 'ClickUp team/workspace ID.',
  })
  parseTeamId(teamId: string): string {
    return teamId;
  }

  @Option({
    flags: '-a, --assignee [assignee]',
    description: 'Assignee user ID filter.',
  })
  parseAssignee(assignee: string): string {
    return assignee;
  }

  @Option({
    flags: '-p, --page [page]',
    description: 'Pagination page number.',
  })
  parsePage(page: string): number {
    const parsed = Number(page);
    if (!Number.isInteger(parsed) || parsed < 0) {
      throw new Error('Page must be a non-negative integer.');
    }
    return parsed;
  }

  @Option({
    flags: '-l, --limit [limit]',
    description: 'Max number of active ClickUp tasks to show.',
  })
  parseLimit(limit: string): number {
    const parsed = Number(limit);
    if (!Number.isInteger(parsed) || parsed <= 0) {
      throw new Error('Limit must be a positive integer.');
    }
    return parsed;
  }

  private extractTasks(payload: unknown): AnyRecord[] {
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      return [];
    }

    const tasks = (payload as AnyRecord).tasks;
    if (!Array.isArray(tasks)) {
      return [];
    }

    return tasks.filter(
      (item): item is AnyRecord => !!item && typeof item === 'object',
    );
  }

  private taskStatus(task: AnyRecord): string {
    return this.readNestedString(task, ['status', 'status'], 'unknown')
      .trim()
      .toLowerCase();
  }

  private groupByStatus(tasks: AnyRecord[]): Record<string, AnyRecord[]> {
    const grouped: Record<string, AnyRecord[]> = {};
    for (const task of tasks) {
      const status = this.taskStatus(task);
      if (!grouped[status]) {
        grouped[status] = [];
      }
      grouped[status].push(task);
    }
    return grouped;
  }

  private readNestedString(
    source: unknown,
    path: string[],
    fallback: string,
  ): string {
    let current: unknown = source;
    for (const key of path) {
      if (!current || typeof current !== 'object' || Array.isArray(current)) {
        return fallback;
      }
      current = (current as AnyRecord)[key];
    }
    return this.readString(current, fallback);
  }

  private readString(value: unknown, fallback: string): string {
    if (typeof value === 'string' && value.trim()) {
      return value;
    }
    if (typeof value === 'number') {
      return String(value);
    }
    return fallback;
  }
}
