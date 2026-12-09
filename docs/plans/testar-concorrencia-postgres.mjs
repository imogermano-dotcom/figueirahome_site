// Disposable local Postgres 17.5; never connects to the site's database.
// Dependency installed under .tmp-translation-postgres, data directory retained.
import EmbeddedPostgres from '../../.tmp-translation-postgres/node_modules/embedded-postgres/dist/index.js';
import { readFile } from 'node:fs/promises';
import { randomBytes } from 'node:crypto';
import { createServer } from 'node:net';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';

const port = await new Promise((resolvePort, reject) => {
  const server = createServer();
  server.on('error', reject);
  server.listen(0, '127.0.0.1', () => { const address = server.address(); server.close(() => resolvePort(address.port)); });
});
const dataDir = resolve('.tmp-translation-postgres', `cluster-${randomBytes(8).toString('hex')}`);
const pg = new EmbeddedPostgres({ databaseDir: dataDir, user: 'local_translation_test', password: randomBytes(24).toString('hex'), port, persistent: true, createPostgresUser: false, postgresFlags: ['-c', 'listen_addresses=127.0.0.1'], onLog: () => {}, onError: () => {} });
const clients = [];
let started = false;
try {
  await pg.initialise();
  await pg.start();
  started = true;
  const admin = pg.getPgClient('postgres', '127.0.0.1');
  clients.push(admin);
  await admin.connect();
  await admin.query('create role anon; create role authenticated; create role service_role bypassrls;');
  await admin.query(await readFile('supabase/migrations/20261101120000_translation_foundation.sql', 'utf8'));
  await admin.query("insert into public.translation_budgets values ('test','2000-01-01',2000000)");
  const makeClient = async () => { const client = pg.getPgClient('postgres', '127.0.0.1'); clients.push(client); await client.connect(); await client.query('set role service_role'); return client; };
  const locker = await makeClient();
  const waiter = await makeClient();
  await locker.query('begin');
  await locker.query("select * from public.translation_budgets where scope='test' for update");
  const blocked = waiter.query("select public.reserve_translation_budget('test','2000-01-01',1) as id");
  const beforeRelease = await Promise.race([blocked.then(() => 'completed'), new Promise((r) => setTimeout(() => r('blocked'), 200))]);
  assert.equal(beforeRelease, 'blocked', 'reservation must wait for the budget row lock');
  await locker.query('commit');
  assert.ok((await blocked).rows[0].id);

  const participants = await Promise.all(Array.from({ length: 20 }, makeClient));
  const reservations = await Promise.all(participants.map((client) => client.query("select public.reserve_translation_budget('test','2000-01-01',510000) as id")));
  assert.equal(reservations.filter((r) => r.rows[0].id !== null).length, 3);
  const leases = await Promise.all(participants.map((client) => client.query('select * from public.claim_translation_job()')));
  assert.equal(leases.filter((r) => r.rows.length === 1).length, 1);
  console.log('PostgreSQL real: bloqueio, 20 reservas simultâneas e exclusão mútua do cron verificadas.');
} finally {
  await Promise.allSettled(clients.map((client) => client.end()));
  if (started) await pg.stop();
}
