import { Resolver, Tool } from '@nestjs-mcp/server';
import { HttpService } from '@nestjs/axios';
import { z } from 'zod';
import { lastValueFrom } from 'rxjs';
import { BadRequestException } from '@nestjs/common';

@Resolver('tasks')
export class TasksResolver {
  constructor(private readonly http: HttpService) {}

  @Tool({
    name: 'get_tasks',
    description: 'Retrieve tasks in a list.',
    paramsSchema: {
      list_id: z.string().min(1, 'List ID is required'),
      archived: z.boolean().optional(),
      page: z.number().optional(),
      order_by: z.string().optional(),
      reverse: z.boolean().optional(),
      subtasks: z.boolean().optional(),
      statuses: z.array(z.string()).optional(),
      include_closed: z.boolean().optional(),
      assignees: z.array(z.string()).optional(),
      tags: z.array(z.string()).optional(),
      due_date_gt: z.number().optional(),
      due_date_lt: z.number().optional(),
      date_created_gt: z.number().optional(),
      date_created_lt: z.number().optional(),
      date_updated_gt: z.number().optional(),
      date_updated_lt: z.number().optional(),
      custom_fields: z.array(z.string()).optional(),
    },
  })
  async getTasks(params: any) {
    const { list_id, ...query } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/list/${list_id}/task`, { params: query }),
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
    name: 'create_task',
    description: 'Create a new task in a list.',
    paramsSchema: {
      list_id: z.string().min(1, 'List ID is required'),
      name: z.string().min(1, 'Task name is required'),
      description: z.string().optional(),
      assignees: z.array(z.number()).optional(),
      tags: z.array(z.string()).optional(),
      status: z.string().optional(),
      priority: z.number().optional(),
      due_date: z.number().optional(),
      due_date_time: z.boolean().optional(),
      time_estimate: z.number().optional(),
      start_date: z.number().optional(),
      start_date_time: z.boolean().optional(),
      notify_all: z.boolean().optional(),
      parent: z.string().optional(),
      links_to: z.string().optional(),
      custom_fields: z
        .array(z.object({ id: z.string(), value: z.any() }))
        .optional(),
    },
  })
  async createTask(params: any) {
    const { list_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(`/list/${list_id}/task`, body),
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
    name: 'get_task',
    description: 'Retrieve a task by its ID.',
    paramsSchema: {
      task_id: z.string().min(1, 'Task ID is required'),
      custom_task_ids: z.boolean().optional(),
      team_id: z.number().optional(),
      include_subtasks: z.boolean().optional(),
    },
  })
  async getTask(params: any) {
    const { task_id, ...query } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/task/${task_id}`, { params: query }),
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
    name: 'update_task',
    description: 'Update a task.',
    paramsSchema: {
      task_id: z.string().min(1, 'Task ID is required'),
      custom_task_ids: z.boolean().optional(),
      team_id: z.number().optional(),
      name: z.string().optional(),
      description: z.string().optional(),
      status: z.string().optional(),
      priority: z.number().optional(),
      time_estimate: z.number().optional(),
      assignees: z
        .object({ add: z.array(z.number()), rem: z.array(z.number()) })
        .optional(),
      archived: z.boolean().optional(),
    },
  })
  async updateTask(params: any) {
    const { task_id, custom_task_ids, team_id, ...body } = params;
    const query = { custom_task_ids, team_id };
    try {
      const response = await lastValueFrom(
        this.http.put(`/task/${task_id}`, body, { params: query }),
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
    name: 'delete_task',
    description: 'Delete a task.',
    paramsSchema: {
      task_id: z.string().min(1, 'Task ID is required'),
      custom_task_ids: z.boolean().optional(),
      team_id: z.number().optional(),
    },
  })
  async deleteTask(params: any) {
    const { task_id, ...query } = params;
    try {
      const response = await lastValueFrom(
        this.http.delete(`/task/${task_id}`, { params: query }),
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
    name: 'get_filtered_team_tasks',
    description: 'Retrieve filtered tasks for a team (workspace).',
    paramsSchema: {
      team_id: z.string().min(1, 'Team ID (Workspace ID) is required'),
      page: z.number().optional(),
      order_by: z.string().optional(),
      reverse: z.boolean().optional(),
      subtasks: z.boolean().optional(),
      space_ids: z.array(z.string()).optional(),
      project_ids: z.array(z.string()).optional(),
      list_ids: z.array(z.string()).optional(),
      statuses: z.array(z.string()).optional(),
      include_closed: z.boolean().optional(),
      assignees: z.array(z.string()).optional(),
      tags: z.array(z.string()).optional(),
      due_date_gt: z.number().optional(),
      due_date_lt: z.number().optional(),
      date_created_gt: z.number().optional(),
      date_created_lt: z.number().optional(),
      date_updated_gt: z.number().optional(),
      date_updated_lt: z.number().optional(),
      custom_fields: z.array(z.string()).optional(),
    },
  })
  async getFilteredTeamTasks(params: any) {
    const { team_id, ...query } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/team/${team_id}/task`, { params: query }),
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
    name: 'merge_tasks',
    description: 'Merge tasks into a target task.',
    paramsSchema: {
      target_task_id: z.string().min(1, 'Target Task ID is required'),
      task_ids: z
        .array(z.string())
        .min(1, 'Array of task IDs to merge is required'),
      custom_task_ids: z.boolean().optional(),
      team_id: z.number().optional(),
    },
  })
  async mergeTasks(params: any) {
    const { target_task_id, task_ids, ...query } = params;
    try {
      // The API documentation says specific JSON body for merging, just passing task_ids array in body
      const response = await lastValueFrom(
        this.http.post(
          `/task/${target_task_id}/merge`,
          { source_task_ids: task_ids },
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
    name: 'get_task_time_in_status',
    description: 'Get time in status for a task.',
    paramsSchema: {
      task_id: z.string().min(1, 'Task ID is required'),
      custom_task_ids: z.boolean().optional(),
      team_id: z.number().optional(),
    },
  })
  async getTaskTimeInStatus(params: any) {
    const { task_id, ...query } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/task/${task_id}/time_in_status`, { params: query }),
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
    name: 'get_bulk_tasks_time_in_status',
    description: 'Get time in status for multiple tasks.',
    paramsSchema: {
      task_ids: z.array(z.string()).min(1, 'Task IDs are required'),
      custom_task_ids: z.boolean().optional(),
      team_id: z.number().optional(),
    },
  })
  async getBulkTasksTimeInStatus(params: any) {
    const { task_ids, ...query } = params;
    try {
      // The docs actually say GET /task/bulk_time_in_status/task_ids
      // But query params are also used.
      // Wait, the URL is `/task/bulk_time_in_status/task_ids` and task_ids are passed as query params?
      // Re-checking doc: "https://api.clickup.com/api/v2/task/bulk_time_in_status/task_ids"
      // And query parameters: task_ids (Array), custom_task_ids, team_id.
      // So it is GET request.

      const response = await lastValueFrom(
        this.http.get(`/task/bulk_time_in_status/task_ids`, {
          params: {
            ...query,
            task_ids: task_ids, // axios handles array serialization usually, but might need checking
          },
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

  @Tool({
    name: 'create_task_from_template',
    description: 'Create a task from a template.',
    paramsSchema: {
      list_id: z.string().min(1, 'List ID is required'),
      template_id: z.string().min(1, 'Template ID is required'),
      name: z.string().min(1, 'Task name is required'),
    },
  })
  async createTaskFromTemplate(params: any) {
    const { list_id, template_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(`/list/${list_id}/taskTemplate/${template_id}`, body),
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
