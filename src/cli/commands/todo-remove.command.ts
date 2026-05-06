import { Command, CommandRunner } from 'nest-commander';
import { TodoService } from '../services/todo.service';

@Command({
  name: 'todo:rm',
  description: 'Remove a local todo item.',
})
export class TodoRemoveCommand extends CommandRunner {
  constructor(private readonly todoService: TodoService) {
    super();
  }

  async run(params: string[]): Promise<void> {
    await Promise.resolve();
    const id = Number(params[0]);
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error('Usage: todo:rm <todoId>');
    }

    const removed = this.todoService.remove(id);
    if (!removed) {
      process.stdout.write(`Todo #${id} not found.\n`);
      return;
    }

    process.stdout.write(`Removed todo #${id}.\n`);
  }
}
