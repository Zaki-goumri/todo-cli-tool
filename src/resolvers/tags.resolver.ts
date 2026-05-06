import { Resolver, Tool } from '@nestjs-mcp/server';
import { HttpService } from '@nestjs/axios';
import { z } from 'zod';
import { lastValueFrom } from 'rxjs';
import { BadRequestException } from '@nestjs/common';

@Resolver('tags')
export class TagsResolver {
  constructor(private readonly http: HttpService) {}

  @Tool({
    name: 'get_space_tags',
    description: 'Retrieve tags in a space.',
    paramsSchema: {
      space_id: z.string().min(1, 'Space ID is required'),
    },
  })
  async getSpaceTags(params: any) {
    const { space_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/space/${space_id}/tag`),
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
    name: 'create_space_tag',
    description: 'Create a new tag in a space.',
    paramsSchema: {
      space_id: z.string().min(1, 'Space ID is required'),
      name: z.string().min(1, 'Tag name is required'),
      tag: z
        .object({
          name: z.string(),
          tag_fg: z.string(),
          tag_bg: z.string(),
        })
        .optional(),
    },
  })
  async createSpaceTag(params: any) {
    const { space_id, name, tag, ...other } = params;
    const body = {
      tag: {
        name,
        ...tag,
        ...other,
      },
    };
    try {
      const response = await lastValueFrom(
        this.http.post(`/space/${space_id}/tag`, body),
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
    name: 'edit_space_tag',
    description: 'Edit a tag in a space.',
    paramsSchema: {
      space_id: z.string().min(1, 'Space ID is required'),
      tag_name: z.string().min(1, 'Tag name is required'),
      name: z.string().min(1, 'New tag name is required'),
      tag: z
        .object({
          name: z.string(),
          tag_fg: z.string(),
          tag_bg: z.string(),
        })
        .optional(),
    },
  })
  async editSpaceTag(params: any) {
    const { space_id, tag_name, name, tag, ...other } = params;
    const body = {
      tag: {
        name,
        ...tag,
        ...other,
      },
    };
    try {
      const response = await lastValueFrom(
        this.http.put(`/space/${space_id}/tag/${tag_name}`, body),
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
    name: 'delete_space_tag',
    description: 'Delete a tag from a space.',
    paramsSchema: {
      space_id: z.string().min(1, 'Space ID is required'),
      tag_name: z.string().min(1, 'Tag name is required'),
    },
  })
  async deleteSpaceTag(params: any) {
    const { space_id, tag_name } = params;
    try {
      const response = await lastValueFrom(
        this.http.delete(`/space/${space_id}/tag/${tag_name}`),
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
    name: 'add_tag_to_task',
    description: 'Add a tag to a task.',
    paramsSchema: {
      task_id: z.string().min(1, 'Task ID is required'),
      tag_name: z.string().min(1, 'Tag name is required'),
    },
  })
  async addTagToTask(params: any) {
    const { task_id, tag_name } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(`/task/${task_id}/tag/${tag_name}`),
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
    name: 'remove_tag_from_task',
    description: 'Remove a tag from a task.',
    paramsSchema: {
      task_id: z.string().min(1, 'Task ID is required'),
      tag_name: z.string().min(1, 'Tag name is required'),
    },
  })
  async removeTagFromTask(params: any) {
    const { task_id, tag_name } = params;
    try {
      const response = await lastValueFrom(
        this.http.delete(`/task/${task_id}/tag/${tag_name}`),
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
