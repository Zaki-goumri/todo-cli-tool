import { Command, CommandRunner, Option } from 'nest-commander';
import { ClickupService } from '../services/clickup.service';
import { ConfigStoreService } from '../services/config-store.service';
import { printSpaces } from '../utils/clickup-output.util';

interface ClickupSpacesOptions {
  teamId?: string;
}

@Command({
  name: 'clickup:spaces',
  description: 'List spaces for a ClickUp team/workspace.',
})
export class ClickupSpacesCommand extends CommandRunner {
  constructor(
    private readonly clickupService: ClickupService,
    private readonly configStore: ConfigStoreService,
  ) {
    super();
  }

  async run(_: string[], options?: ClickupSpacesOptions): Promise<void> {
    const teamId = options?.teamId ?? this.configStore.get('team_id');
    if (!teamId) {
      throw new Error(
        'Missing team_id. Run init --team-id <id> or pass --team-id',
      );
    }

    const spaces = await this.clickupService.getSpaces(teamId);
    printSpaces(spaces);
  }

  @Option({
    flags: '-t, --team-id [teamId]',
    description: 'ClickUp team/workspace ID.',
  })
  parseTeamId(teamId: string): string {
    return teamId;
  }
}
