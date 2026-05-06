import { Resolver, Tool } from '@nestjs-mcp/server';
import { HttpService } from '@nestjs/axios';
import { z } from 'zod';
import { lastValueFrom } from 'rxjs';
import { BadRequestException } from '@nestjs/common';

@Resolver('custom_fields')
export class CustomFieldsResolver {
  constructor(private readonly http: HttpService) {}

  @Tool({
    name: 'get_list_custom_fields',
    description: 'Retrieve custom fields accessible to a list.',
    paramsSchema: {
      list_id: z.string().min(1, 'List ID is required'),
    },
  })
  async getListCustomFields(params: any) {
    const { list_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/list/${list_id}/field`),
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
    name: 'get_folder_custom_fields',
    description: 'Retrieve custom fields accessible to a folder.',
    paramsSchema: {
      folder_id: z.string().min(1, 'Folder ID is required'),
    },
  })
  async getFolderCustomFields(params: any) {
    const { folder_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/folder/${folder_id}/field`),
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
    name: 'get_space_custom_fields',
    description: 'Retrieve custom fields accessible to a space.',
    paramsSchema: {
      space_id: z.string().min(1, 'Space ID is required'),
    },
  })
  async getSpaceCustomFields(params: any) {
    const { space_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/space/${space_id}/field`),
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
    name: 'get_workspace_custom_fields',
    description: 'Retrieve custom fields defined at the workspace level.',
    paramsSchema: {
      team_id: z.string().min(1, 'Team ID (Workspace ID) is required'),
    },
  })
  async getWorkspaceCustomFields(params: any) {
    const { team_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/team/${team_id}/field`),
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
    name: 'set_custom_field_value',
    description: 'Set the value of a custom field on a task.',
    paramsSchema: {
      task_id: z.string().min(1, 'Task ID is required'),
      field_id: z.string().min(1, 'Field ID is required'),
      value: z
        .any()
        .describe(
          'The value to set for the custom field. Type depends on field type.',
        ),
      custom_task_ids: z.boolean().optional(),
      team_id: z.number().optional(),
    },
  })
  async setCustomFieldValue(params: any) {
    const { task_id, field_id, value, ...query } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(
          `/task/${task_id}/field/${field_id}`,
          { value },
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
    name: 'remove_custom_field_value',
    description: 'Remove the value of a custom field from a task.',
    paramsSchema: {
      task_id: z.string().min(1, 'Task ID is required'),
      field_id: z.string().min(1, 'Field ID is required'),
      custom_task_ids: z.boolean().optional(),
      team_id: z.number().optional(),
    },
  })
  async removeCustomFieldValue(params: any) {
    const { task_id, field_id, ...query } = params;
    try {
      const response = await lastValueFrom(
        this.http.delete(`/task/${task_id}/field/${field_id}`, {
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
