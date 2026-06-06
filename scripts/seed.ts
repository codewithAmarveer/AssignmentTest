import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import { resolve } from 'path';

// Load .env.local
dotenv.config({ path: resolve(process.cwd(), '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error(
    'Missing env vars. Make sure .env.local contains:\n' +
    '  NEXT_PUBLIC_SUPABASE_URL\n' +
    '  SUPABASE_SERVICE_ROLE_KEY'
  );
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const SEED_USERS = [
  { email: 'alice@ajaia.com', password: 'Test1234!', name: 'Alice' },
  { email: 'bob@ajaia.com', password: 'Test1234!', name: 'Bob' },
];

async function seed() {
  console.log('🌱 Seeding Ajaia Docs users...\n');

  // List existing users to check for duplicates
  const { data: existingData, error: listError } = await supabase.auth.admin.listUsers();
  if (listError) {
    console.error('Failed to list users:', listError.message);
    process.exit(1);
  }

  const existingEmails = new Set(existingData.users.map((u) => u.email));

  for (const user of SEED_USERS) {
    if (existingEmails.has(user.email)) {
      console.log(`  ✓ ${user.email} already exists — skipping`);
      continue;
    }

    // Create auth user
    const { data, error } = await supabase.auth.admin.createUser({
      email: user.email,
      password: user.password,
      email_confirm: true,
      user_metadata: { name: user.name },
    });

    if (error) {
      console.error(`  ✗ Failed to create ${user.email}:`, error.message);
      continue;
    }

    // Insert profile row
    const { error: profileError } = await supabase
      .from('profiles')
      .insert({ id: data.user.id, email: user.email, name: user.name });

    if (profileError) {
      console.error(`  ✗ Profile insert failed for ${user.email}:`, profileError.message);
    } else {
      console.log(`  ✓ Created ${user.email} (id: ${data.user.id})`);
    }
  }

  console.log('\n✅ Seeding complete.');
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
