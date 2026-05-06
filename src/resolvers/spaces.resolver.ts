import { Resolver, Tool } from '@nestjs-mcp/server';
import { HttpService } from '@nestjs/axios';
import { z } from 'zod';
import { lastValueFrom } from 'rxjs';
import { BadRequestException } from '@nestjs/common';

@Resolver('spaces')
export class SpacesResolver {
  constructor(private readonly http: HttpService) {}

  @Tool({
    name: 'get_spaces',
    description: 'Retrieve spaces in a team (workspace).',
    paramsSchema: {
      team_id: z.string().min(1, 'Team ID (Workspace ID) is required'),
      archived: z.boolean().optional(),
    },
  })
  async getSpaces(params: any) {
    const { team_id, ...query } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/team/${team_id}/space`, { params: query }),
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

  @Tool({
    name: 'create_space',
    description: 'Create a new space in a workspace.',
    paramsSchema: {
      team_id: z.string().min(1, 'Team ID is required'),
      name: z.string().min(1, 'Space name is required'),
      multiple_assignees: z.boolean().optional(),
      features: z
        .object({
          due_dates: z
            .object({
              enabled: z.boolean(),
              start_date: z.boolean().optional(),
              remap_due_dates: z.boolean().optional(),
              remap_closed_due_date: z.boolean().optional(),
            })
            .optional(),
          time_tracking: z.object({ enabled: z.boolean() }).optional(),
          tags: z.object({ enabled: z.boolean() }).optional(),
          time_estimates: z.object({ enabled: z.boolean() }).optional(),
          checklists: z.object({ enabled: z.boolean() }).optional(),
          custom_fields: z.object({ enabled: z.boolean() }).optional(),
          remap_dependencies: z.object({ enabled: z.boolean() }).optional(),
          dependency_warning: z.object({ enabled: z.boolean() }).optional(),
          portfolios: z.object({ enabled: z.boolean() }).optional(),
        })
        .optional(),
    },
  })
  async createSpace(params: any) {
    const { team_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(`/team/${team_id}/space`, body),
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

  @Tool({
    name: 'get_space',
    description: 'Retrieve a space by its ID.',
    paramsSchema: {
      space_id: z.string().min(1, 'Space ID is required'),
    },
  })
  async getSpace(params: any) {
    const { space_id } = params;
    try {
      const response = await lastValueFrom(this.http.get(`/space/${space_id}`));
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

  @Tool({
    name: 'update_space',
    description: 'Update a space.',
    paramsSchema: {
      space_id: z.string().min(1, 'Space ID is required'),
      name: z.string().min(1, 'Space name is required'),
      multiple_assignees: z.boolean().optional(),
      features: z
        .object({
          due_dates: z
            .object({
              enabled: z.boolean(),
              start_date: z.boolean().optional(),
              remap_due_dates: z.boolean().optional(),
              remap_closed_due_date: z.boolean().optional(),
            })
            .optional(),
          time_tracking: z.object({ enabled: z.boolean() }).optional(),
          tags: z.object({ enabled: z.boolean() }).optional(),
          time_estimates: z.object({ enabled: z.boolean() }).optional(),
          checklists: z.object({ enabled: z.boolean() }).optional(),
          custom_fields: z.object({ enabled: z.boolean() }).optional(),
          remap_dependencies: z.object({ enabled: z.boolean() }).optional(),
          dependency_warning: z.object({ enabled: z.boolean() }).optional(),
          portfolios: z.object({ enabled: z.boolean() }).optional(),
        })
        .optional(),
    },
  })
  async updateSpace(params: any) {
    const { space_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.put(`/space/${space_id}`, body),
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

  @Tool({
    name: 'delete_space',
    description: 'Delete a space.',
    paramsSchema: {
      space_id: z.string().min(1, 'Space ID is required'),
    },
  })
  async deleteSpace(params: any) {
    const { space_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.delete(`/space/${space_id}`),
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
