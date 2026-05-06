import { Resolver, Tool } from '@nestjs-mcp/server';
import { HttpService } from '@nestjs/axios';
import { z } from 'zod';
import { lastValueFrom } from 'rxjs';
import { BadRequestException } from '@nestjs/common';

@Resolver('comments')
export class CommentsResolver {
  constructor(private readonly http: HttpService) {}

  @Tool({
    name: 'get_task_comments',
    description: 'Retrieve comments from a task, ordered by newest first.',
    paramsSchema: {
      task_id: z.string().min(1, 'Task ID is required'),
      start: z.number().optional(),
      start_id: z.string().optional(),
    },
  })
  async getTaskComments(params: any) {
    const { task_id, ...query } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/task/${task_id}/comment`, { params: query }),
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
    name: 'get_chat_view_comments',
    description: 'Retrieve comments from a Chat view, ordered by newest first.',
    paramsSchema: {
      view_id: z.string().min(1, 'View ID is required'),
      start: z.number().optional(),
      start_id: z.string().optional(),
    },
  })
  async getChatViewComments(params: any) {
    const { view_id, ...query } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/view/${view_id}/comment`, { params: query }),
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
    name: 'create_task_comment',
    description: 'Create a new comment on a task.',
    paramsSchema: {
      task_id: z.string().min(1, 'Task ID is required'),
      comment: z.string().min(1, 'Comment content is required'),
      notify_all: z.boolean().optional(),
    },
  })
  async createTaskComment(params: any) {
    const { task_id, comment, ...rest } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(`/task/${task_id}/comment`, {
          comment_text: comment,
          ...rest,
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
    name: 'create_chat_view_comment',
    description: 'Create a new comment in a chat view.',
    paramsSchema: {
      view_id: z.string().min(1, 'View ID is required'),
      comment: z.string().min(1, 'Comment content is required'),
      notify_all: z.boolean().optional(),
    },
  })
  async createChatViewComment(params: any) {
    const { view_id, comment, ...rest } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(`/view/${view_id}/comment`, {
          comment_text: comment,
          ...rest,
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
    name: 'create_list_comment',
    description: 'Create a new comment in a list.',
    paramsSchema: {
      list_id: z.string().min(1, 'List ID is required'),
      comment: z.string().min(1, 'Comment content is required'),
      notify_all: z.boolean().optional(),
    },
  })
  async createListComment(params: any) {
    const { list_id, comment, ...rest } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(`/list/${list_id}/comment`, {
          comment_text: comment,
          ...rest,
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
    name: 'create_threaded_comment',
    description: 'Create a new comment in a threaded discussion.',
    paramsSchema: {
      thread_id: z.string().min(1, 'Thread ID is required'),
      comment: z.string().min(1, 'Comment content is required'),
    },
  })
  async createThreadedComment(params: any) {
    const { thread_id, comment, ...rest } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(`/comment/${thread_id}/reply`, {
          comment_text: comment,
          ...rest,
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
    name: 'update_comment',
    description: 'Update an existing comment.',
    paramsSchema: {
      comment_id: z.string().min(1, 'Comment ID is required'),
      comment_text: z.string().min(1, 'Updated comment content is required'),
      assignee: z.number().optional(),
      group_assignee: z.number().optional(),
      resolved: z.boolean().optional(),
    },
  })
  async updateComment(params: any) {
    const { comment_id, comment_text, ...rest } = params;
    try {
      const response = await lastValueFrom(
        this.http.put(`/comment/${comment_id}`, {
          comment_text,
          ...rest,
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
    name: 'delete_comment',
    description: 'Delete a comment by its ID.',
    paramsSchema: {
      comment_id: z.string().min(1, 'Comment ID is required'),
    },
  })
  async deleteComment(params: any) {
    const { comment_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.delete(`/comment/${comment_id}`),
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
    name: 'get_threaded_comments',
    description: 'Retrieve threaded comments (replies) for a specific comment.',
    paramsSchema: {
      comment_id: z.string().min(1, 'Comment ID is required'),
      start: z.number().optional(),
      start_id: z.string().optional(),
    },
  })
  async getThreadedComments(params: any) {
    const { comment_id, ...query } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/comment/${comment_id}/reply`, { params: query }),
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
    name: 'get_list_comments',
    description: 'Retrieve comments from a list, ordered by newest first.',
    paramsSchema: {
      list_id: z.string().min(1, 'List ID is required'),
      start: z.number().optional(),
      start_id: z.string().optional(),
    },
  })
  async getListComments(params: any) {
    const { list_id, ...query } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/list/${list_id}/comment`, { params: query }),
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
