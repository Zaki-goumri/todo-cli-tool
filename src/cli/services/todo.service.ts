import { Injectable } from '@nestjs/common';
import { SqliteService } from '../storage/sqlite.service';

export const TodoStatus = {
  OPEN: 'open',
  DONE: 'done',
} as const;

export type TodoStatus = (typeof TodoStatus)[keyof typeof TodoStatus];

export interface TodoRecord {
  id: number;
  title: string;
  notes: string | null;
  status: TodoStatus;
  priority: string;
  clickup_task_id: string | null;
  due_at: string | null;
  created_at: string;
  updated_at: string;
  completed_at: string | null;
}

@Injectable()
export class TodoService {
  constructor(private readonly sqlite: SqliteService) {}

  addTodo(input: {
    title: string;
    notes?: string;
    priority?: string;
    clickupTaskId?: string;
    dueAt?: string;
  }): TodoRecord {
    const row = this.sqlite.connection
      .prepare(
        `
        INSERT INTO todos (title, notes, priority, clickup_task_id, due_at)
        VALUES (@title, @notes, @priority, @clickup_task_id, @due_at)
        RETURNING *
      `,
      )
      .get({
        title: input.title,
        notes: input.notes ?? null,
        priority: input.priority ?? 'normal',
        clickup_task_id: input.clickupTaskId ?? null,
        due_at: input.dueAt ?? null,
      }) as unknown as TodoRecord;

    return row;
  }

  listTodos(status?: TodoStatus): TodoRecord[] {
    if (!status) {
      return this.sqlite.connection
        .prepare('SELECT * FROM todos ORDER BY status ASC, id DESC')
        .all() as unknown as TodoRecord[];
    }

    return this.sqlite.connection
      .prepare('SELECT * FROM todos WHERE status = ? ORDER BY id DESC')
      .all(status) as unknown as TodoRecord[];
  }

  markDone(id: number): TodoRecord | null {
    const row = this.sqlite.connection
      .prepare(
        `
        UPDATE todos
        SET status = @status,
            completed_at = CURRENT_TIMESTAMP,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = @id
        RETURNING *
      `,
      )
      .get({ id, status: TodoStatus.DONE }) as unknown as
      | TodoRecord
      | undefined;

    return row ?? null;
  }

  remove(id: number): boolean {
    const result = this.sqlite.connection
      .prepare('DELETE FROM todos WHERE id = ?')
      .run(id);
    return result.changes > 0;
  }
}
