import { Resolver, Tool } from '@nestjs-mcp/server';
import { HttpService } from '@nestjs/axios';
import { z } from 'zod';
import { lastValueFrom } from 'rxjs';
import { BadRequestException } from '@nestjs/common';

@Resolver('task_checklists')
export class TaskChecklistsResolver {
  constructor(private readonly http: HttpService) {}

  @Tool({
    name: 'create_checklist',
    description: 'Create a new checklist on a task.',
    paramsSchema: {
      task_id: z.string().min(1, 'Task ID is required'),
      name: z.string().min(1, 'Checklist name is required'),
      custom_task_ids: z.boolean().optional(),
      team_id: z.number().optional(),
    },
  })
  async createChecklist(params: any) {
    const { task_id, name, ...query } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(
          `/task/${task_id}/checklist`,
          { name },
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
    name: 'edit_checklist',
    description: 'Edit a checklist.',
    paramsSchema: {
      checklist_id: z.string().min(1, 'Checklist ID is required'),
      name: z.string().optional(),
      position: z.number().optional(),
    },
  })
  async editChecklist(params: any) {
    const { checklist_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.put(`/checklist/${checklist_id}`, body),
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
    name: 'delete_checklist',
    description: 'Delete a checklist.',
    paramsSchema: {
      checklist_id: z.string().min(1, 'Checklist ID is required'),
    },
  })
  async deleteChecklist(params: any) {
    const { checklist_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.delete(`/checklist/${checklist_id}`),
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
    name: 'create_checklist_item',
    description: 'Create a new checklist item.',
    paramsSchema: {
      checklist_id: z.string().min(1, 'Checklist ID is required'),
      name: z.string().min(1, 'Item name is required'),
      assignee: z.number().optional(),
    },
  })
  async createChecklistItem(params: any) {
    const { checklist_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(`/checklist/${checklist_id}/checklist_item`, body),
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
    name: 'edit_checklist_item',
    description: 'Edit a checklist item.',
    paramsSchema: {
      checklist_id: z.string().min(1, 'Checklist ID is required'),
      checklist_item_id: z.string().min(1, 'Checklist Item ID is required'),
      name: z.string().optional(),
      assignee: z.number().optional(),
      resolved: z.boolean().optional(),
      parent: z.string().optional(),
    },
  })
  async editChecklistItem(params: any) {
    const { checklist_id, checklist_item_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.put(
          `/checklist/${checklist_id}/checklist_item/${checklist_item_id}`,
          body,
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
    name: 'delete_checklist_item',
    description: 'Delete a checklist item.',
    paramsSchema: {
      checklist_id: z.string().min(1, 'Checklist ID is required'),
      checklist_item_id: z.string().min(1, 'Checklist Item ID is required'),
    },
  })
  async deleteChecklistItem(params: any) {
    const { checklist_id, checklist_item_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.delete(
          `/checklist/${checklist_id}/checklist_item/${checklist_item_id}`,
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
}
