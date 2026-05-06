import { Command, CommandRunner, Option } from 'nest-commander';
import { TodoService } from '../services/todo.service';

interface TodoAddOptions {
  notes?: string;
  priority?: string;
  clickupTaskId?: string;
  dueAt?: string;
}

@Command({
  name: 'todo:add',
  description: 'Add a local todo item.',
})
export class TodoAddCommand extends CommandRunner {
  constructor(private readonly todoService: TodoService) {
    super();
  }

  async run(passedParams: string[], options?: TodoAddOptions): Promise<void> {
    await Promise.resolve();
    const title = passedParams.join(' ').trim();

    if (!title) {
      throw new Error('Title is required. Example: todo:add "Ship CLI"');
    }

    const todo = this.todoService.addTodo({
      title,
      notes: options?.notes,
      priority: options?.priority,
      clickupTaskId: options?.clickupTaskId,
      dueAt: options?.dueAt,
    });

    process.stdout.write(
      `Added todo #${todo.id}: ${todo.title} [${todo.priority}]\n`,
    );
  }

  @Option({
    flags: '-n, --notes [notes]',
    description: 'Optional note text.',
  })
  parseNotes(notes: string): string {
    return notes;
  }

  @Option({
    flags: '-p, --priority [priority]',
    description: 'Priority: low, normal, or high.',
  })
  parsePriority(priority: string): string {
    return priority;
  }

  @Option({
    flags: '-c, --clickup-task-id [taskId]',
    description: 'Optional linked ClickUp task ID.',
  })
  parseClickupTaskId(taskId: string): string {
    return taskId;
  }

  @Option({
    flags: '-d, --due-at [date]',
    description: 'Optional due date (ISO string).',
  })
  parseDueAt(date: string): string {
    return date;
  }
}
