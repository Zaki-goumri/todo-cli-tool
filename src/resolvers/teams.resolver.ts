import { Resolver, Tool } from '@nestjs-mcp/server';
import { HttpService } from '@nestjs/axios';
import { lastValueFrom } from 'rxjs';
import { BadRequestException } from '@nestjs/common';
import { z } from 'zod';

@Resolver('teams')
export class TeamsResolver {
  constructor(private readonly http: HttpService) {}

  @Tool({
    name: 'get_teams',
    description:
      'Retrieve all teams (workspaces) available to the authenticated user.',
    paramsSchema: {},
  })
  async getTeams() {
    try {
      const response = await lastValueFrom(this.http.get('/team'));
      return response.data;
    } catch (error) {
      if (error.response) {
        throw new BadRequestException(
          `ClickUp API Error: ${error.response.status} - ${JSON.stringify(error.response.data)}`,
        );
      }
      throw new BadRequestException(`Unknown error: ${error.message}`);
    }
  }
}
