import { Command, CommandRunner, Option } from 'nest-commander';
import { TodoService, TodoStatus } from '../services/todo.service';

interface TodoListOptions {
  status?: TodoStatus;
}

@Command({
  name: 'todo:list',
  description: 'List local todo items.',
})
export class TodoListCommand extends CommandRunner {
  constructor(private readonly todoService: TodoService) {
    super();
  }

  async run(_: string[], options?: TodoListOptions): Promise<void> {
    await Promise.resolve();
    const todos = this.todoService.listTodos(options?.status);

    if (todos.length === 0) {
      process.stdout.write('No todos found.\n');
      return;
    }

    for (const todo of todos) {
      const linked = todo.clickup_task_id
        ? ` clickup:${todo.clickup_task_id}`
        : '';
      process.stdout.write(
        `#${todo.id} [${todo.status}] [${todo.priority}] ${todo.title}${linked}\n`,
      );
    }
  }

  @Option({
    flags: '-s, --status [status]',
    description: 'Filter by status: open or done.',
  })
  parseStatus(status: string): TodoStatus {
    if (status !== TodoStatus.OPEN && status !== TodoStatus.DONE) {
      throw new Error('Status must be open or done.');
    }
    return status;
  }
}
