import { Command, CommandRunner, Option } from 'nest-commander';
import { ClickupService } from '../services/clickup.service';

interface ClickupSprintTasksOptions {
  viewId?: string;
  page?: number;
}

type AnyRecord = Record<string, unknown>;

@Command({
  name: 'clickup:sprint-tasks',
  description: 'List tasks in a sprint/view by view ID.',
})
export class ClickupSprintTasksCommand extends CommandRunner {
  constructor(private readonly clickupService: ClickupService) {
    super();
  }

  async run(_: string[], options?: ClickupSprintTasksOptions): Promise<void> {
    const viewId = options?.viewId;
    if (!viewId) {
      throw new Error('Missing --view-id. First run clickup:sprints.');
    }

    const payload = await this.clickupService.getViewTasks({
      viewId,
      page: options?.page,
    });

    const tasks = this.extractTasks(payload).filter((task) => {
      const status = this.readNested(task, ['status', 'status'], '')
        .toLowerCase()
        .trim();
      return !['done', 'shipped', 'closed', 'complete', 'completed'].includes(
        status,
      );
    });

    process.stdout.write(`Active sprint tasks: ${tasks.length}\n`);
    for (const task of tasks) {
      const id = this.readString(task.id, '-');
      const status = this.readNested(task, ['status', 'status'], 'unknown');
      const priority = this.readNested(
        task,
        ['priority', 'priority'],
        'normal',
      );
      const name = this.readString(task.name, 'Unnamed task');
      process.stdout.write(`- ${id} [${status}] [${priority}] ${name}\n`);
    }
  }

  @Option({
    flags: '-v, --view-id [viewId]',
    description: 'Sprint/list/board view ID.',
  })
  parseViewId(viewId: string): string {
    return viewId;
  }

  @Option({
    flags: '-p, --page [page]',
    description: 'Pagination page number.',
  })
  parsePage(page: string): number {
    const pageNumber = Number(page);
    if (!Number.isInteger(pageNumber) || pageNumber < 0) {
      throw new Error('Page must be a non-negative integer.');
    }
    return pageNumber;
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

  private readString(value: unknown, fallback: string): string {
    if (typeof value === 'string' && value.trim().length > 0) {
      return value;
    }
    if (typeof value === 'number') {
      return String(value);
    }
    return fallback;
  }

  private readNested(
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
}
