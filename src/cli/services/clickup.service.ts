import { HttpService } from '@nestjs/axios';
import {
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class ClickupService {
  constructor(
    private readonly http: HttpService,
    private readonly configService: ConfigService,
  ) {}

  async getTeams(): Promise<unknown> {
    return this.request('GET', '/team');
  }

  async getSpaces(teamId: string): Promise<unknown> {
    return this.request('GET', `/team/${teamId}/space`);
  }

  async getTasks(params: {
    teamId: string;
    assignee?: string;
    includeClosed?: boolean;
    page?: number;
  }): Promise<unknown> {
    return this.request('GET', `/team/${params.teamId}/task`, {
      assignees: params.assignee ? [params.assignee] : undefined,
      include_closed: params.includeClosed ?? false,
      page: params.page,
      subtasks: true,
      order_by: 'updated',
      reverse: true,
    });
  }

  async getWorkspaceViews(teamId: string): Promise<unknown> {
    return this.request('GET', `/team/${teamId}/view`);
  }

  async getSpaceViews(spaceId: string): Promise<unknown> {
    return this.request('GET', `/space/${spaceId}/view`);
  }

  async getViewTasks(params: {
    viewId: string;
    page?: number;
  }): Promise<unknown> {
    return this.request('GET', `/view/${params.viewId}/task`, {
      page: params.page,
    });
  }

  private async request(
    method: 'GET' | 'POST',
    url: string,
    params?: Record<string, unknown>,
  ): Promise<unknown> {
    const apiKey = this.configService.get<string>('CLICKUP_API_KEY');
    if (!apiKey) {
      throw new UnauthorizedException(
        'Missing CLICKUP_API_KEY in environment.',
      );
    }

    try {
      const response = await lastValueFrom(
        this.http.request({
          method,
          url,
          params,
          headers: {
            Authorization: apiKey,
          },
        }),
      );

      return response.data;
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Unknown ClickUp error';
      throw new InternalServerErrorException(
        `ClickUp request failed: ${message}`,
      );
    }
  }
}
