import { Resolver, Tool } from '@nestjs-mcp/server';
import { HttpService } from '@nestjs/axios';
import { z } from 'zod';
import { lastValueFrom } from 'rxjs';
import { BadRequestException } from '@nestjs/common';

@Resolver('time_tracking')
export class TimeTrackingResolver {
  constructor(private readonly http: HttpService) {}

  @Tool({
    name: 'get_time_entries',
    description: 'Retrieve time entries within a date range.',
    paramsSchema: {
      team_id: z.string().min(1, 'Team ID (Workspace ID) is required'),
      start_date: z.number().optional(),
      end_date: z.number().optional(),
      assignee: z.string().optional(),
      include_curr_timer: z.boolean().optional(),
    },
  })
  async getTimeEntries(params: any) {
    const { team_id, ...query } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/team/${team_id}/time_entries`, { params: query }),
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
    name: 'create_time_entry',
    description: 'Create a time entry.',
    paramsSchema: {
      team_id: z.string().min(1, 'Team ID is required'),
      start: z.number().min(1, 'Start time is required'),
      end: z.number().min(1, 'End time is required'),
      duration: z.number().min(1, 'Duration is required'),
      tid: z.string().optional(),
      custom_task_ids: z.boolean().optional(),
      description: z.string().optional(),
      tags: z.array(z.string()).optional(),
      billable: z.boolean().optional(),
    },
  })
  async createTimeEntry(params: any) {
    const { team_id, custom_task_ids, ...body } = params;
    const query = { custom_task_ids };
    try {
      const response = await lastValueFrom(
        this.http.post(`/team/${team_id}/time_entries`, body, {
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

  @Tool({
    name: 'get_singular_time_entry',
    description: 'Retrieve a single time entry.',
    paramsSchema: {
      team_id: z.string().min(1, 'Team ID is required'),
      timer_id: z.string().min(1, 'Timer ID is required'),
    },
  })
  async getSingularTimeEntry(params: any) {
    const { team_id, timer_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/team/${team_id}/time_entries/${timer_id}`),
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
    name: 'delete_time_entry',
    description: 'Delete a time entry.',
    paramsSchema: {
      team_id: z.string().min(1, 'Team ID is required'),
      timer_id: z.string().min(1, 'Timer ID is required'),
    },
  })
  async deleteTimeEntry(params: any) {
    const { team_id, timer_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.delete(`/team/${team_id}/time_entries/${timer_id}`),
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
    name: 'update_time_entry',
    description: 'Update a time entry.',
    paramsSchema: {
      team_id: z.string().min(1, 'Team ID is required'),
      timer_id: z.string().min(1, 'Timer ID is required'),
      start: z.number().optional(),
      end: z.number().optional(),
      duration: z.number().optional(),
      tid: z.string().optional(),
      custom_task_ids: z.boolean().optional(),
      description: z.string().optional(),
      tags: z.array(z.string()).optional(),
      billable: z.boolean().optional(),
    },
  })
  async updateTimeEntry(params: any) {
    const { team_id, timer_id, custom_task_ids, ...body } = params;
    const query = { custom_task_ids };
    try {
      const response = await lastValueFrom(
        this.http.put(`/team/${team_id}/time_entries/${timer_id}`, body, {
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

  @Tool({
    name: 'get_time_entry_history',
    description: 'Get history of a time entry.',
    paramsSchema: {
      team_id: z.string().min(1, 'Team ID is required'),
      timer_id: z.string().min(1, 'Timer ID is required'),
    },
  })
  async getTimeEntryHistory(params: any) {
    const { team_id, timer_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/team/${team_id}/time_entries/${timer_id}/history`),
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
    name: 'get_running_time_entry',
    description: 'Get the running time entry.',
    paramsSchema: {
      team_id: z.string().min(1, 'Team ID is required'),
      assignee: z.string().optional(),
    },
  })
  async getRunningTimeEntry(params: any) {
    const { team_id, ...query } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/team/${team_id}/time_entries/current`, {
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

  @Tool({
    name: 'remove_tags_from_time_entry',
    description: 'Remove tags from a time entry.',
    paramsSchema: {
      team_id: z.string().min(1, 'Team ID is required'),
      timer_id: z.string().min(1, 'Timer ID is required'),
      tags: z.array(z.string()).min(1, 'Tags to remove are required'),
    },
  })
  async removeTagsFromTimeEntry(params: any) {
    const { team_id, timer_id, ...body } = params;
    const payload = {
      time_entry_ids: [timer_id],
      tags: body.tags,
    };
    try {
      // DELETE request with body is a bit unusual for Axios, using data property
      const response = await lastValueFrom(
        this.http.delete(`/team/${team_id}/time_entries/tags`, {
          data: payload,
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
    name: 'get_all_tags_from_time_entries',
    description: 'Get all tags from time entries.',
    paramsSchema: {
      team_id: z.string().min(1, 'Team ID is required'),
    },
  })
  async getAllTagsFromTimeEntries(params: any) {
    const { team_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.get(`/team/${team_id}/time_entries/tags`),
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
    name: 'add_tags_to_time_entry',
    description: 'Add tags to a time entry.',
    paramsSchema: {
      team_id: z.string().min(1, 'Team ID is required'),
      timer_id: z.string().min(1, 'Timer ID is required'),
      tags: z
        .array(
          z.object({
            name: z.string(),
            tag_bg: z.string(),
            tag_fg: z.string(),
          }),
        )
        .min(1, 'Tags are required'),
    },
  })
  async addTagsToTimeEntry(params: any) {
    const { team_id, timer_id, ...body } = params;
    const payload = {
      time_entry_ids: [timer_id],
      tags: body.tags,
    };
    try {
      const response = await lastValueFrom(
        this.http.post(`/team/${team_id}/time_entries/tags`, payload),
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
    name: 'change_tag_names_from_time_entries',
    description: 'Change tag names from time entries.',
    paramsSchema: {
      team_id: z.string().min(1, 'Team ID is required'),
      name: z.string().min(1, 'Old tag name is required'),
      new_name: z.string().min(1, 'New tag name is required'),
      tag_bg: z.string().min(1, 'Tag background color is required'),
      tag_fg: z.string().min(1, 'Tag foreground color is required'),
    },
  })
  async changeTagNamesFromTimeEntries(params: any) {
    const { team_id, ...body } = params;
    try {
      const response = await lastValueFrom(
        this.http.put(`/team/${team_id}/time_entries/tags`, body),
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
    name: 'start_time_entry',
    description: 'Start a time entry.',
    paramsSchema: {
      team_id: z.string().min(1, 'Team ID is required'),
      tid: z.string().optional(),
      custom_task_ids: z.boolean().optional(),
      description: z.string().optional(),
      tags: z.array(z.string()).optional(),
      billable: z.boolean().optional(),
    },
  })
  async startTimeEntry(params: any) {
    const { team_id, custom_task_ids, ...body } = params;
    const query = { custom_task_ids };
    try {
      const response = await lastValueFrom(
        this.http.post(`/team/${team_id}/time_entries/start`, body, {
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

  @Tool({
    name: 'stop_time_entry',
    description: 'Stop the running time entry.',
    paramsSchema: {
      team_id: z.string().min(1, 'Team ID is required'),
    },
  })
  async stopTimeEntry(params: any) {
    const { team_id } = params;
    try {
      const response = await lastValueFrom(
        this.http.post(`/team/${team_id}/time_entries/stop`),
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
