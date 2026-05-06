import { Command, CommandRunner, Option } from 'nest-commander';
import { ClickupService } from '../services/clickup.service';

interface ClickupSprintsOptions {
  spaceId?: string;
}

type AnyRecord = Record<string, unknown>;

@Command({
  name: 'clickup:sprints',
  description: 'List sprint-related views for a space.',
})
export class ClickupSprintsCommand extends CommandRunner {
  constructor(private readonly clickupService: ClickupService) {
    super();
  }

  async run(_: string[], options?: ClickupSprintsOptions): Promise<void> {
    const spaceId = options?.spaceId;

    if (!spaceId) {
      throw new Error(
        'Missing --space-id. Example: pnpm cli clickup:sprints --space-id <id>',
      );
    }

    const payload = await this.clickupService.getSpaceViews(spaceId);
    const views = this.extractViews(payload);

    process.stdout.write(`Views in space ${spaceId}: ${views.length}\n`);
    process.stdout.write('VIEW_ID          TYPE               NAME\n');
    process.stdout.write(
      '---------------  -----------------  ------------------------------\n',
    );

    for (const view of views) {
      const id = this.readString(view.id, '-').padEnd(15);
      const type = this.readString(view.type, '-').padEnd(17);
      const name = this.truncate(this.readString(view.name, '-'), 30);
      process.stdout.write(`${id}  ${type}  ${name}\n`);
    }

    const defaultViewId = this.readNestedString(
      payload,
      ['required_views', 'list', 'id'],
      '',
    );
    if (defaultViewId) {
      process.stdout.write(
        `\nTip: use view ${defaultViewId} for sprint tasks:\n`,
      );
      process.stdout.write(
        `pnpm cli clickup:sprint-tasks --view-id ${defaultViewId}\n`,
      );
    }
  }

  @Option({
    flags: '-s, --space-id [spaceId]',
    description: 'Space ID for sprint/list views.',
  })
  parseSpaceId(spaceId: string): string {
    return spaceId;
  }

  private extractViews(payload: unknown): AnyRecord[] {
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      return [];
    }

    const views = (payload as AnyRecord).views;
    if (!Array.isArray(views)) {
      return [];
    }

    return views.filter(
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

  private truncate(value: string, max: number): string {
    if (value.length <= max) {
      return value;
    }
    return `${value.slice(0, max - 3)}...`;
  }
}
