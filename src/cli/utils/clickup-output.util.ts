type AnyRecord = Record<string, unknown>;

function asRecord(value: unknown): AnyRecord | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return null;
  }
  return value as AnyRecord;
}

function asArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function asString(value: unknown, fallback = '-'): string {
  if (typeof value === 'string' && value.trim().length > 0) {
    return value;
  }
  if (typeof value === 'number') {
    return String(value);
  }
  return fallback;
}

function truncate(value: string, max = 38): string {
  if (value.length <= max) {
    return value;
  }
  return `${value.slice(0, max - 3)}...`;
}

export function printTeams(data: unknown): void {
  const record = asRecord(data);
  const teams = asArray(record?.teams);

  process.stdout.write(`Found ${teams.length} team(s)\n`);
  process.stdout.write('ID           NAME                           MEMBERS\n');
  process.stdout.write('-----------  ----------------------------   -------\n');

  for (const item of teams) {
    const team = asRecord(item);
    const members = asArray(team?.members);
    const line = `${asString(team?.id).padEnd(11)}  ${truncate(asString(team?.name), 28).padEnd(28)}   ${String(members.length).padStart(7)}`;
    process.stdout.write(`${line}\n`);
  }
}

export function printSpaces(data: unknown): void {
  const record = asRecord(data);
  const spaces = asArray(record?.spaces);

  process.stdout.write(`Found ${spaces.length} space(s)\n`);
  process.stdout.write('ID           NAME                           PRIVATE\n');
  process.stdout.write('-----------  ----------------------------   -------\n');

  for (const item of spaces) {
    const space = asRecord(item);
    const isPrivate = space?.private === true ? 'yes' : 'no';
    const line = `${asString(space?.id).padEnd(11)}  ${truncate(asString(space?.name), 28).padEnd(28)}   ${isPrivate.padStart(7)}`;
    process.stdout.write(`${line}\n`);
  }
}

export function printTasks(data: unknown): void {
  const record = asRecord(data);
  const tasks = asArray(record?.tasks);

  process.stdout.write(`Found ${tasks.length} task(s)\n`);
  process.stdout.write(
    'ID           STATUS         PRIORITY   ASSIGNEES   NAME\n',
  );
  process.stdout.write(
    '-----------  -------------  ---------  ---------   --------------------------------------\n',
  );

  for (const item of tasks) {
    const task = asRecord(item);
    const status = asString(asRecord(task?.status)?.status, 'unknown');
    const priority = asString(asRecord(task?.priority)?.priority, 'normal');
    const assignees = asArray(task?.assignees).length;
    const name = truncate(asString(task?.name), 38);

    const line = `${asString(task?.id).padEnd(11)}  ${truncate(status, 13).padEnd(13)}  ${truncate(priority, 9).padEnd(9)}  ${String(assignees).padStart(9)}   ${name}`;
    process.stdout.write(`${line}\n`);
  }
}
