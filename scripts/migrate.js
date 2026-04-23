import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function runMigration() {
  try {
    // Read migration files
    const schemaSQL = fs.readFileSync(path.join(process.cwd(), 'scripts', '01-create-schema.sql'), 'utf-8');
    const seedSQL = fs.readFileSync(path.join(process.cwd(), 'scripts', '02-seed-cars.sql'), 'utf-8');

    // Execute schema migration
    console.log('Running schema migration...');
    const { error: schemaError } = await supabase.rpc('exec_sql', { sql: schemaSQL });
    if (schemaError) {
      console.log('Schema migration note:', schemaError.message);
    } else {
      console.log('✓ Schema migration completed');
    }

    // Execute seed migration
    console.log('Running seed migration...');
    const { error: seedError } = await supabase.rpc('exec_sql', { sql: seedSQL });
    if (seedError) {
      console.log('Seed migration note:', seedError.message);
    } else {
      console.log('✓ Seed migration completed');
    }

    console.log('Migrations completed!');
  } catch (error) {
    console.error('Migration error:', error);
    process.exit(1);
  }
}

runMigration();
