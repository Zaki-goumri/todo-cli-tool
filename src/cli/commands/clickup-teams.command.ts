import { Command, CommandRunner } from 'nest-commander';
import { ClickupService } from '../services/clickup.service';
import { printTeams } from '../utils/clickup-output.util';

@Command({
  name: 'clickup:teams',
  description: 'List available ClickUp teams/workspaces.',
})
export class ClickupTeamsCommand extends CommandRunner {
  constructor(private readonly clickupService: ClickupService) {
    super();
  }

  async run(): Promise<void> {
    const teams = await this.clickupService.getTeams();
    printTeams(teams);
  }
}
