import { Resolver, Tool } from '@nestjs-mcp/server';
import { HttpService } from '@nestjs/axios';
import { z } from 'zod';
import { lastValueFrom } from 'rxjs';
import { BadRequestException } from '@nestjs/common';

@Resolver('task_relationships')
export class TaskRelationshipsResolver {
  constructor(private readonly http: HttpService) {}

  @Tool({
    name: 'add_dependency',
    description: 'Add a dependency to a task.',
    paramsSchema: {
      task_id: z.string().min(1, 'Task ID is required'),
      depends_on: z.string().min(1, 'ID of the task that this task depends on'),
      custom_task_ids: z.boolean().optional(),
      team_id: z.number().optional(),
    },
  })
  async addDependency(params: any) {
    const { task_id, depends_on, custom_task_ids, team_id } = params;
    const query = { custom_task_ids, team_id };
    const body = { depends_on };
    try {
      const response = await lastValueFrom(
        this.http.post(`/task/${task_id}/dependency`, body, { params: query }),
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
    name: 'delete_dependency',
    description: 'Delete a dependency from a task.',
    paramsSchema: {
      task_id: z.string().min(1, 'Task ID is required'),
      depends_on: z.string().min(1, 'ID of the task dependency to remove'),
      dependency_of: z.string().min(1, 'ID of the task that is a dependency'),
      custom_task_ids: z.boolean().optional(),
      team_id: z.number().optional(),
    },
  })
  async deleteDependency(params: any) {
    const { task_id, ...query } = params;
    try {
      const response = await lastValueFrom(
        this.http.delete(`/task/${task_id}/dependency`, { params: query }),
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
    name: 'add_task_link',
    description: 'Link two tasks together.',
    paramsSchema: {
      task_id: z.string().min(1, 'Task ID is required'),
      links_to: z.string().min(1, 'ID of the task to link to'),
      custom_task_ids: z.boolean().optional(),
      team_id: z.number().optional(),
    },
  })
  async addTaskLink(params: any) {
    const { task_id, links_to, ...query } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(
          `/task/${task_id}/link/${links_to}`,
          {},
          { params: query },
        ),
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
    name: 'delete_task_link',
    description: 'Remove a link between two tasks.',
    paramsSchema: {
      task_id: z.string().min(1, 'Task ID is required'),
      links_to: z.string().min(1, 'ID of the task to unzip link from'),
      custom_task_ids: z.boolean().optional(),
      team_id: z.number().optional(),
    },
  })
  async deleteTaskLink(params: any) {
    const { task_id, links_to, ...query } = params;
    try {
      const response = await lastValueFrom(
        this.http.delete(`/task/${task_id}/link/${links_to}`, {
          params: query,
        }),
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
