import { Resolver, Tool } from '@nestjs-mcp/server';
import { HttpService } from '@nestjs/axios';
import { z } from 'zod';
import { lastValueFrom } from 'rxjs';
import { BadRequestException } from '@nestjs/common';

@Resolver('folders')
export class FoldersResolver {
  constructor(private readonly http: HttpService) {}

  @Tool({
    name: 'get_folders',
    description: 'Retrieve folders in a space.',
    paramsSchema: {
      space_id: z.string().min(1, 'Space ID is required'),
      archived: z.boolean().optional(),
    },
  })
  async getFolders(params: any) {
    const { space_id, ...query } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/space/${space_id}/folder`, { params: query }),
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
    name: 'create_folder',
    description: 'Create a new folder in a space.',
    paramsSchema: {
      space_id: z.string().min(1, 'Space ID is required'),
      name: z.string().min(1, 'Folder name is required'),
    },
  })
  async createFolder(params: any) {
    const { space_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(`/space/${space_id}/folder`, body),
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
    name: 'get_folder',
    description: 'Retrieve a folder by its ID.',
    paramsSchema: {
      folder_id: z.string().min(1, 'Folder ID is required'),
    },
  })
  async getFolder(params: any) {
    const { folder_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/folder/${folder_id}`),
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
    name: 'update_folder',
    description: 'Update a folder.',
    paramsSchema: {
      folder_id: z.string().min(1, 'Folder ID is required'),
      name: z.string().min(1, 'New folder name is required'),
    },
  })
  async updateFolder(params: any) {
    const { folder_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.put(`/folder/${folder_id}`, body),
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
    name: 'delete_folder',
    description: 'Delete a folder.',
    paramsSchema: {
      folder_id: z.string().min(1, 'Folder ID is required'),
    },
  })
  async deleteFolder(params: any) {
    const { folder_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.delete(`/folder/${folder_id}`),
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
    name: 'create_folder_from_template',
    description: 'Create a folder from a template.',
    paramsSchema: {
      space_id: z.string().min(1, 'Space ID is required'),
      template_id: z.string().min(1, 'Template ID is required'),
      name: z.string().min(1, 'New folder name is required'),
    },
  })
  async createFolderFromTemplate(params: any) {
    const { space_id, template_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(
          `/space/${space_id}/folder_template/${template_id}`,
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
}
