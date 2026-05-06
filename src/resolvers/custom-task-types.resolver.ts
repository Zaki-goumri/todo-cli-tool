import { Resolver, Tool } from '@nestjs-mcp/server';
import { HttpService } from '@nestjs/axios';
import { z } from 'zod';
import { lastValueFrom } from 'rxjs';
import { BadRequestException } from '@nestjs/common';

@Resolver('custom_task_types')
export class CustomTaskTypesResolver {
  constructor(private readonly http: HttpService) {}

  @Tool({
    name: 'get_custom_task_types',
    description: 'Retrieve all custom task types for a team (workspace).',
    paramsSchema: {
      team_id: z.string().min(1, 'Team ID (Workspace ID) is required'),
    },
  })
  async getCustomTaskTypes(params: any) {
    const { team_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/team/${team_id}/custom_item`),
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
