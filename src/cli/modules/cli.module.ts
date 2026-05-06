import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { InitCommand } from '../commands/init.command';
import { ClickupSpacesCommand } from '../commands/clickup-spaces.command';
import { ClickupSprintTasksCommand } from '../commands/clickup-sprint-tasks.command';
import { ClickupSprintsCommand } from '../commands/clickup-sprints.command';
import { ClickupTasksCommand } from '../commands/clickup-tasks.command';
import { ClickupTeamsCommand } from '../commands/clickup-teams.command';
import { TodayCommand } from '../commands/today.command';
import { TodoAddCommand } from '../commands/todo-add.command';
import { TodoDoneCommand } from '../commands/todo-done.command';
import { TodoListCommand } from '../commands/todo-list.command';
import { TodoRemoveCommand } from '../commands/todo-remove.command';
import { ClickupService } from '../services/clickup.service';
import { ConfigStoreService } from '../services/config-store.service';
import { TodoService } from '../services/todo.service';
import { SqliteService } from '../storage/sqlite.service';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    HttpModule.register({
      timeout: 10000,
      maxRedirects: 5,
      baseURL: 'https://api.clickup.com/api/v2',
      headers: {
        'Content-Type': 'application/json',
      },
    }),
  ],
  providers: [
    SqliteService,
    ConfigStoreService,
    TodoService,
    ClickupService,
    InitCommand,
    TodoAddCommand,
    TodoListCommand,
    TodoDoneCommand,
    TodoRemoveCommand,
    ClickupTeamsCommand,
    ClickupSpacesCommand,
    ClickupTasksCommand,
    ClickupSprintsCommand,
    ClickupSprintTasksCommand,
    TodayCommand,
  ],
})
export class CliModule {}
