import { Injectable } from '@nestjs/common';
import { SqliteService } from '../storage/sqlite.service';

@Injectable()
export class ConfigStoreService {
  constructor(private readonly sqlite: SqliteService) {}

  set(key: string, value: string): void {
    this.sqlite.connection
      .prepare(
        `
        INSERT INTO cli_config (key, value, updated_at)
        VALUES (@key, @value, CURRENT_TIMESTAMP)
        ON CONFLICT(key)
        DO UPDATE SET value = excluded.value, updated_at = CURRENT_TIMESTAMP
      `,
      )
      .run({ key, value });
  }

  get(key: string): string | null {
    const row = this.sqlite.connection
      .prepare('SELECT value FROM cli_config WHERE key = ?')
      .get(key) as unknown as { value: string } | undefined;
    return row?.value ?? null;
  }

  getMany(keys: string[]): Record<string, string | null> {
    return keys.reduce<Record<string, string | null>>((accumulator, key) => {
      accumulator[key] = this.get(key);
      return accumulator;
    }, {});
  }
}
