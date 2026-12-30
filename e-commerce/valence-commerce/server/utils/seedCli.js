import { initDB, DB_PATH } from './db.js';

async function run() {
  const force = process.argv.includes('--force');
  const db = await initDB({ forceReseed: force });
  console.log(
    `[VALENCE DB] ${force ? 'Force-seeded' : 'Initialized'} at ${DB_PATH} (${db.products.length} products, ${db.users.length} users, ${db.orders.length} orders, ${db.promoCodes.length} promo codes)`
  );
}

run().catch((err) => {
  console.error('[VALENCE DB] Seed failed:', err);
  process.exit(1);
});
