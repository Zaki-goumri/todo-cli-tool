import { Command, CommandRunner, Option } from 'nest-commander';
import { ConfigStoreService } from '../services/config-store.service';

interface InitCommandOptions {
  teamId?: string;
  assignee?: string;
}

@Command({
  name: 'init',
  description: 'Store CLI defaults for ClickUp commands.',
})
export class InitCommand extends CommandRunner {
  constructor(private readonly configStore: ConfigStoreService) {
    super();
  }

  async run(_: string[], options?: InitCommandOptions): Promise<void> {
    await Promise.resolve();
    if (options?.teamId) {
      this.configStore.set('team_id', options.teamId);
    }

    if (options?.assignee) {
      this.configStore.set('assignee', options.assignee);
    }

    const values = this.configStore.getMany(['team_id', 'assignee']);
    process.stdout.write('Saved config\n');
    process.stdout.write(`team_id: ${values.team_id ?? '-'}\n`);
    process.stdout.write(`assignee: ${values.assignee ?? '-'}\n`);
  }

  @Option({
    flags: '-t, --team-id [teamId]',
    description: 'Default ClickUp team/workspace ID.',
  })
  parseTeamId(teamId: string): string {
    return teamId;
  }

  @Option({
    flags: '-a, --assignee [assignee]',
    description: 'Default assignee user ID for task listing.',
  })
  parseAssignee(assignee: string): string {
    return assignee;
  }
}
