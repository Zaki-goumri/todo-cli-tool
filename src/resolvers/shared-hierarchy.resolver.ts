import { Resolver, Tool } from '@nestjs-mcp/server';
import { HttpService } from '@nestjs/axios';
import { z } from 'zod';
import { lastValueFrom } from 'rxjs';
import { BadRequestException } from '@nestjs/common';

@Resolver('shared_hierarchy')
export class SharedHierarchyResolver {
  constructor(private readonly http: HttpService) {}

  @Tool({
    name: 'shared_hierarchy',
    description: 'Retrieve shared hierarchy for a team (workspace).',
    paramsSchema: {
      team_id: z.string().min(1, 'Team ID (Workspace ID) is required'),
    },
  })
  async sharedHierarchy(params: any) {
    const { team_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/team/${team_id}/shared`),
      );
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
