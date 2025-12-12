import * as fs from 'fs';
import * as path from 'path';

type SeedUser = {
  id: string;
  email: string;
  password?: string;
  firstName?: string;
  lastName?: string;
  role?: string;
  status?: string;
  createdAt?: string;
  emailVerified?: boolean;
};

type UsersSeedFile = {
  users: SeedUser[];
};

function parseArgs(argv: string[]) {
  const args: Record<string, string> = {};
  for (let i = 2; i < argv.length; i++) {
    const token = argv[i];
    if (!token.startsWith('--')) continue;
    const key = token.slice(2);
    const next = argv[i + 1];
    if (!next || next.startsWith('--')) {
      args[key] = 'true';
    } else {
      args[key] = next;
      i++;
    }
  }

  const input = args['input'] || args['in'];
  const out = args['output'] || args['out'] || 'scripts/out/users-insert.sql';

  if (!input) {
    throw new Error('Missing required --input <users-seed-json-path>');
  }

  return { input, out };
}

function escapeSqlString(value: string): string {
  return value.replace(/'/g, "''");
}

function toSqlInserts(users: SeedUser[]): string {
  const lines: string[] = [];
  lines.push('-- Example seed loader output');
  lines.push('-- NOTE: Adjust table/columns to your schema');
  lines.push('');
  lines.push('BEGIN;');
  lines.push('');

  for (const u of users) {
    const id = escapeSqlString(u.id);
    const email = escapeSqlString(u.email);
    const firstName = escapeSqlString(u.firstName || '');
    const lastName = escapeSqlString(u.lastName || '');
    const role = escapeSqlString(u.role || 'CUSTOMER');
    const status = escapeSqlString(u.status || 'ACTIVE');

    lines.push(
      `INSERT INTO users (id, email, first_name, last_name, role, status)` +
      ` VALUES ('${id}', '${email}', '${firstName}', '${lastName}', '${role}', '${status}')` +
      ` ON CONFLICT (id) DO UPDATE SET email = EXCLUDED.email;`
    );
  }

  lines.push('');
  lines.push('COMMIT;');
  lines.push('');

  return lines.join('\n');
}

function main() {
  const { input, out } = parseArgs(process.argv);
  const inputPath = path.resolve(process.cwd(), input);
  const outputPath = path.resolve(process.cwd(), out);

  const raw = fs.readFileSync(inputPath, 'utf8');
  const json = JSON.parse(raw) as UsersSeedFile;

  if (!json?.users || !Array.isArray(json.users)) {
    throw new Error('Invalid seed file: expected { users: [] }');
  }

  const sql = toSqlInserts(json.users);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, sql, 'utf8');

  console.log(`Wrote seed SQL: ${outputPath}`);
}

main();
