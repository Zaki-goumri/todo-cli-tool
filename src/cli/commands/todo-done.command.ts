import { Command, CommandRunner } from 'nest-commander';
import { TodoService } from '../services/todo.service';

@Command({
  name: 'todo:done',
  description: 'Mark a local todo as done.',
})
export class TodoDoneCommand extends CommandRunner {
  constructor(private readonly todoService: TodoService) {
    super();
  }

  async run(params: string[]): Promise<void> {
    await Promise.resolve();
    const id = Number(params[0]);
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error('Usage: todo:done <todoId>');
    }

    const updated = this.todoService.markDone(id);
    if (!updated) {
      process.stdout.write(`Todo #${id} not found.\n`);
      return;
    }

    process.stdout.write(`Todo #${id} marked as done.\n`);
  }
}
