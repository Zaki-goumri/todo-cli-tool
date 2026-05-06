import { Resolver, Tool } from '@nestjs-mcp/server';
import { HttpService } from '@nestjs/axios';
import { z } from 'zod';
import { lastValueFrom } from 'rxjs';
import { BadRequestException } from '@nestjs/common';

@Resolver('goals')
export class GoalsResolver {
  constructor(private readonly http: HttpService) {}

  @Tool({
    name: 'get_goals',
    description: 'Retrieve goals for a team (workspace).',
    paramsSchema: {
      team_id: z.string().min(1, 'Team ID (Workspace ID) is required'),
      include_completed: z.boolean().optional(),
    },
  })
  async getGoals(params: any) {
    const { team_id, ...query } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/team/${team_id}/goal`, { params: query }),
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
    name: 'create_goal',
    description: 'Create a new goal.',
    paramsSchema: {
      team_id: z.string().min(1, 'Team ID is required'),
      name: z.string().min(1, 'Goal name is required'),
      due_date: z.number().optional(),
      description: z.string().optional(),
      multiple_owners: z.boolean().optional(),
      owners: z.array(z.number()).optional(),
      color: z.string().optional(),
    },
  })
  async createGoal(params: any) {
    const { team_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(`/team/${team_id}/goal`, body),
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
    name: 'get_goal',
    description: 'Retrieve a goal by its ID.',
    paramsSchema: {
      goal_id: z.string().min(1, 'Goal ID is required'),
    },
  })
  async getGoal(params: any) {
    const { goal_id } = params;
    try {
      const response = await lastValueFrom(this.http.get(`/goal/${goal_id}`));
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
    name: 'update_goal',
    description: 'Update a goal.',
    paramsSchema: {
      goal_id: z.string().min(1, 'Goal ID is required'),
      name: z.string().optional(),
      due_date: z.number().optional(),
      description: z.string().optional(),
      rem_owners: z.array(z.number()).optional(),
      add_owners: z.array(z.number()).optional(),
      color: z.string().optional(),
    },
  })
  async updateGoal(params: any) {
    const { goal_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.put(`/goal/${goal_id}`, body),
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
    name: 'delete_goal',
    description: 'Delete a goal.',
    paramsSchema: {
      goal_id: z.string().min(1, 'Goal ID is required'),
    },
  })
  async deleteGoal(params: any) {
    const { goal_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.delete(`/goal/${goal_id}`),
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
    name: 'create_key_result',
    description: 'Create a key result for a goal.',
    paramsSchema: {
      goal_id: z.string().min(1, 'Goal ID is required'),
      name: z.string().min(1, 'Key Result name is required'),
      owners: z.array(z.number()).optional(),
      type: z
        .string()
        .min(
          1,
          'Type is required (number, currency, boolean, percentage, automatic)',
        ),
      steps_start: z.number().optional(),
      steps_end: z.number().optional(),
      unit: z.string().optional(),
      task_ids: z.array(z.string()).optional(),
      list_ids: z.array(z.string()).optional(),
    },
  })
  async createKeyResult(params: any) {
    const { goal_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(`/goal/${goal_id}/key_result`, body),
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
    name: 'edit_key_result',
    description: 'Edit a key result.',
    paramsSchema: {
      key_result_id: z.string().min(1, 'Key Result ID is required'),
      name: z.string().optional(),
      note: z.string().optional(),
      steps_current: z.number().optional(),
      steps_start: z.number().optional(),
      steps_end: z.number().optional(),
      unit: z.string().optional(),
    },
  })
  async editKeyResult(params: any) {
    const { key_result_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.put(`/key_result/${key_result_id}`, body),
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
    name: 'delete_key_result',
    description: 'Delete a key result.',
    paramsSchema: {
      key_result_id: z.string().min(1, 'Key Result ID is required'),
    },
  })
  async deleteKeyResult(params: any) {
    const { key_result_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.delete(`/key_result/${key_result_id}`),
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
