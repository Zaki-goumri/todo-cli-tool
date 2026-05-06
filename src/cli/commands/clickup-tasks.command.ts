import { Command, CommandRunner, Option } from 'nest-commander';
import { ClickupService } from '../services/clickup.service';
import { ConfigStoreService } from '../services/config-store.service';
import { printTasks } from '../utils/clickup-output.util';

interface ClickupTasksOptions {
  teamId?: string;
  assignee?: string;
  includeClosed?: boolean;
  page?: number;
}

@Command({
  name: 'clickup:tasks',
  description: 'List ClickUp tasks for a workspace.',
})
export class ClickupTasksCommand extends CommandRunner {
  constructor(
    private readonly clickupService: ClickupService,
    private readonly configStore: ConfigStoreService,
  ) {
    super();
  }

  async run(_: string[], options?: ClickupTasksOptions): Promise<void> {
    const teamId = options?.teamId ?? this.configStore.get('team_id');
    const assignee =
      options?.assignee ?? this.configStore.get('assignee') ?? undefined;

    if (!teamId) {
      throw new Error(
        'Missing team_id. Run init --team-id <id> or pass --team-id',
      );
    }

    const tasks = await this.clickupService.getTasks({
      teamId,
      assignee,
      includeClosed: options?.includeClosed ?? false,
      page: options?.page,
    });

    printTasks(tasks);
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
    flags: '--include-closed',
    description: 'Include closed tasks.',
  })
  parseIncludeClosed(): boolean {
    return true;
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
}
