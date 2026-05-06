import { Resolver, Tool } from '@nestjs-mcp/server';
import { HttpService } from '@nestjs/axios';
import { z } from 'zod';
import { lastValueFrom } from 'rxjs';
import { BadRequestException } from '@nestjs/common';

@Resolver('views')
export class ViewsResolver {
  constructor(private readonly http: HttpService) {}

  @Tool({
    name: 'get_workspace_views',
    description: 'Retrieve views for a workspace (Everything level).',
    paramsSchema: {
      team_id: z.string().min(1, 'Team ID (Workspace ID) is required'),
    },
  })
  async getWorkspaceViews(params: any) {
    const { team_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/team/${team_id}/view`),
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
    name: 'create_workspace_view',
    description: 'Create a view at the workspace (Everything) level.',
    paramsSchema: {
      team_id: z.string().min(1, 'Team ID is required'),
      name: z.string().min(1, 'View name is required'),
      type: z
        .string()
        .min(1, 'View type is required (list, board, calendar, etc.)'),
      grouping: z
        .object({
          field: z.string(),
          dir: z.number().optional(),
          collapsed: z.array(z.string()).optional(),
          ignore: z.boolean().optional(),
        })
        .optional(),
      divide: z
        .object({
          field: z.string(),
          dir: z.number().optional(),
          collapsed: z.array(z.string()).optional(),
        })
        .optional(),
      sorting: z
        .object({
          fields: z
            .array(
              z.object({
                field: z.string(),
                dir: z.number(),
              }),
            )
            .optional(),
        })
        .optional(),
      filters: z
        .object({
          op: z.string(),
          fields: z
            .array(
              z.object({
                field: z.string(),
                op: z.string(),
                values: z.array(z.any()),
              }),
            )
            .optional(),
          search: z.string().optional(),
          show_closed: z.boolean().optional(),
        })
        .optional(),
      columns: z
        .object({
          fields: z
            .array(
              z.object({
                field: z.string(),
                hidden: z.boolean(),
              }),
            )
            .optional(),
        })
        .optional(),
      team_sidebar: z
        .object({
          assignees: z.array(z.string()),
          assigned_comments: z.boolean(),
          unassigned_tasks: z.boolean(),
        })
        .optional(),
      settings: z
        .object({
          show_task_locations: z.boolean().optional(),
          show_subtasks: z.number().optional(),
          show_subtask_parent_names: z.boolean().optional(),
          show_closed_subtasks: z.boolean().optional(),
          show_assignees: z.boolean().optional(),
          show_images: z.boolean().optional(),
          collapse_empty_columns: z.boolean().optional(),
          me_comments: z.boolean().optional(),
        })
        .optional(),
    },
  })
  async createWorkspaceView(params: any) {
    const { team_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(`/team/${team_id}/view`, body),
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
    name: 'get_space_views',
    description: 'Retrieve views for a space.',
    paramsSchema: {
      space_id: z.string().min(1, 'Space ID is required'),
    },
  })
  async getSpaceViews(params: any) {
    const { space_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/space/${space_id}/view`),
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
    name: 'create_space_view',
    description: 'Create a view in a space.',
    paramsSchema: {
      space_id: z.string().min(1, 'Space ID is required'),
      name: z.string().min(1, 'View name is required'),
      type: z.string().min(1, 'View type is required'),
      // Add other view parameters as needed/optional, similar to workspace view
    },
  })
  async createSpaceView(params: any) {
    const { space_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(`/space/${space_id}/view`, body),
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
    name: 'get_folder_views',
    description: 'Retrieve views for a folder.',
    paramsSchema: {
      folder_id: z.string().min(1, 'Folder ID is required'),
    },
  })
  async getFolderViews(params: any) {
    const { folder_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/folder/${folder_id}/view`),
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
    name: 'create_folder_view',
    description: 'Create a view in a folder.',
    paramsSchema: {
      folder_id: z.string().min(1, 'Folder ID is required'),
      name: z.string().min(1, 'View name is required'),
      type: z.string().min(1, 'View type is required'),
    },
  })
  async createFolderView(params: any) {
    const { folder_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(`/folder/${folder_id}/view`, body),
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
    name: 'get_list_views',
    description: 'Retrieve views for a list.',
    paramsSchema: {
      list_id: z.string().min(1, 'List ID is required'),
    },
  })
  async getListViews(params: any) {
    const { list_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/list/${list_id}/view`),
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
    name: 'create_list_view',
    description: 'Create a view in a list.',
    paramsSchema: {
      list_id: z.string().min(1, 'List ID is required'),
      name: z.string().min(1, 'View name is required'),
      type: z.string().min(1, 'View type is required'),
    },
  })
  async createListView(params: any) {
    const { list_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(`/list/${list_id}/view`, body),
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
    name: 'get_view',
    description: 'Retrieve a view by its ID.',
    paramsSchema: {
      view_id: z.string().min(1, 'View ID is required'),
    },
  })
  async getView(params: any) {
    const { view_id } = params;
    try {
      const response = await lastValueFrom(this.http.get(`/view/${view_id}`));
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
    name: 'update_view',
    description: 'Update a view.',
    paramsSchema: {
      view_id: z.string().min(1, 'View ID is required'),
      name: z.string().optional(),
      type: z.string().optional(),
      parent: z
        .object({
          id: z.string(),
          type: z.number(),
        })
        .optional(),
      grouping: z
        .object({
          field: z.string(),
          dir: z.number().optional(),
          collapsed: z.array(z.string()).optional(),
          ignore: z.boolean().optional(),
        })
        .optional(),
      divide: z
        .object({
          field: z.string(),
          dir: z.number().optional(),
          collapsed: z.array(z.string()).optional(),
        })
        .optional(),
      sorting: z
        .object({
          fields: z
            .array(
              z.object({
                field: z.string(),
                dir: z.number(),
              }),
            )
            .optional(),
        })
        .optional(),
      filters: z
        .object({
          op: z.string(),
          fields: z
            .array(
              z.object({
                field: z.string(),
                op: z.string(),
                values: z.array(z.any()),
              }),
            )
            .optional(),
          search: z.string().optional(),
          show_closed: z.boolean().optional(),
        })
        .optional(),
      columns: z
        .object({
          fields: z
            .array(
              z.object({
                field: z.string(),
                hidden: z.boolean(),
              }),
            )
            .optional(),
        })
        .optional(),
      team_sidebar: z
        .object({
          assignees: z.array(z.string()),
          assigned_comments: z.boolean(),
          unassigned_tasks: z.boolean(),
        })
        .optional(),
      settings: z
        .object({
          show_task_locations: z.boolean().optional(),
          show_subtasks: z.number().optional(),
          show_subtask_parent_names: z.boolean().optional(),
          show_closed_subtasks: z.boolean().optional(),
          show_assignees: z.boolean().optional(),
          show_images: z.boolean().optional(),
          collapse_empty_columns: z.boolean().optional(),
          me_comments: z.boolean().optional(),
        })
        .optional(),
    },
  })
  async updateView(params: any) {
    const { view_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.put(`/view/${view_id}`, body),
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
    name: 'delete_view',
    description: 'Delete a view.',
    paramsSchema: {
      view_id: z.string().min(1, 'View ID is required'),
    },
  })
  async deleteView(params: any) {
    const { view_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.delete(`/view/${view_id}`),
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
    name: 'get_view_tasks',
    description: 'Retrieve tasks for a view.',
    paramsSchema: {
      view_id: z.string().min(1, 'View ID is required'),
      page: z.number().optional(),
    },
  })
  async getViewTasks(params: any) {
    const { view_id, ...query } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/view/${view_id}/task`, { params: query }),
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
