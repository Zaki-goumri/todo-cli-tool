import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

@Injectable()
export class SqliteService implements OnModuleDestroy {
  private readonly db: DatabaseSync;

  constructor() {
    const dirPath = join(process.cwd(), '.clickup-cli');
    if (!existsSync(dirPath)) {
      mkdirSync(dirPath, { recursive: true });
    }

    const dbPath = join(dirPath, 'data.db');
    this.db = new DatabaseSync(dbPath);
    this.db.exec('PRAGMA journal_mode = WAL');
    this.initialize();
  }

  get connection(): DatabaseSync {
    return this.db;
  }

  onModuleDestroy(): void {
    this.db.close();
  }

  private initialize(): void {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS todos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        notes TEXT,
        status TEXT NOT NULL DEFAULT 'open',
        priority TEXT NOT NULL DEFAULT 'normal',
        clickup_task_id TEXT,
        due_at TEXT,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        completed_at TEXT
      )
    `);

    this.db.exec(`
      CREATE TABLE IF NOT EXISTS cli_config (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
  }
}
