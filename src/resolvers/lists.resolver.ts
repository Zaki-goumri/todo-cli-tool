import { Resolver, Tool } from '@nestjs-mcp/server';
import { HttpService } from '@nestjs/axios';
import { z } from 'zod';
import { lastValueFrom } from 'rxjs';
import { BadRequestException } from '@nestjs/common';

@Resolver('lists')
export class ListsResolver {
  constructor(private readonly http: HttpService) {}

  @Tool({
    name: 'get_lists',
    description: 'Retrieve lists in a folder.',
    paramsSchema: {
      folder_id: z.string().min(1, 'Folder ID is required'),
      archived: z.boolean().optional(),
    },
  })
  async getLists(params: any) {
    const { folder_id, ...query } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/folder/${folder_id}/list`, { params: query }),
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
    name: 'create_list',
    description: 'Create a new list in a folder.',
    paramsSchema: {
      folder_id: z.string().min(1, 'Folder ID is required'),
      name: z.string().min(1, 'List name is required'),
      content: z.string().optional(),
      due_date: z.number().optional(),
      due_date_time: z.boolean().optional(),
      priority: z.number().optional(),
      assignee: z.number().optional(),
      status: z.string().optional(),
    },
  })
  async createList(params: any) {
    const { folder_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(`/folder/${folder_id}/list`, body),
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
    name: 'get_folderless_lists',
    description: 'Retrieve folderless lists in a space.',
    paramsSchema: {
      space_id: z.string().min(1, 'Space ID is required'),
      archived: z.boolean().optional(),
    },
  })
  async getFolderlessLists(params: any) {
    const { space_id, ...query } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/space/${space_id}/list`, { params: query }),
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
    name: 'create_folderless_list',
    description: 'Create a new folderless list in a space.',
    paramsSchema: {
      space_id: z.string().min(1, 'Space ID is required'),
      name: z.string().min(1, 'List name is required'),
      content: z.string().optional(),
      due_date: z.number().optional(),
      due_date_time: z.boolean().optional(),
      priority: z.number().optional(),
      assignee: z.number().optional(),
      status: z.string().optional(),
    },
  })
  async createFolderlessList(params: any) {
    const { space_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(`/space/${space_id}/list`, body),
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
    name: 'get_list',
    description: 'Retrieve a list by its ID.',
    paramsSchema: {
      list_id: z.string().min(1, 'List ID is required'),
    },
  })
  async getList(params: any) {
    const { list_id } = params;
    try {
      const response = await lastValueFrom(this.http.get(`/list/${list_id}`));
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
    name: 'update_list',
    description: 'Update a list.',
    paramsSchema: {
      list_id: z.string().min(1, 'List ID is required'),
      name: z.string().optional(),
      content: z.string().optional(),
      due_date: z.number().optional(),
      due_date_time: z.boolean().optional(),
      priority: z.number().optional(),
      assignee: z.number().optional(),
      unset_status: z.boolean().optional(),
    },
  })
  async updateList(params: any) {
    const { list_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.put(`/list/${list_id}`, body),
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
    name: 'delete_list',
    description: 'Delete a list.',
    paramsSchema: {
      list_id: z.string().min(1, 'List ID is required'),
    },
  })
  async deleteList(params: any) {
    const { list_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.delete(`/list/${list_id}`),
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
    name: 'add_task_to_list',
    description: 'Add an existing task to an additional list.',
    paramsSchema: {
      list_id: z.string().min(1, 'List ID is required'),
      task_id: z.string().min(1, 'Task ID is required'),
    },
  })
  async addTaskToList(params: any) {
    const { list_id, task_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(`/list/${list_id}/task/${task_id}`),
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
    name: 'remove_task_from_list',
    description: 'Remove a task from a list.',
    paramsSchema: {
      list_id: z.string().min(1, 'List ID is required'),
      task_id: z.string().min(1, 'Task ID is required'),
    },
  })
  async removeTaskFromList(params: any) {
    const { list_id, task_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.delete(`/list/${list_id}/task/${task_id}`),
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
    name: 'create_list_from_template_in_folder',
    description: 'Create a list from a template in a folder.',
    paramsSchema: {
      folder_id: z.string().min(1, 'Folder ID is required'),
      template_id: z.string().min(1, 'Template ID is required'),
      name: z.string().min(1, 'New list name is required'),
    },
  })
  async createListFromTemplateInFolder(params: any) {
    const { folder_id, template_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(
          `/folder/${folder_id}/list_template/${template_id}`,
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
    name: 'create_list_from_template_in_space',
    description: 'Create a list from a template in a space.',
    paramsSchema: {
      space_id: z.string().min(1, 'Space ID is required'),
      template_id: z.string().min(1, 'Template ID is required'),
      name: z.string().min(1, 'New list name is required'),
    },
  })
  async createListFromTemplateInSpace(params: any) {
    const { space_id, template_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(`/space/${space_id}/list_template/${template_id}`, body),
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
