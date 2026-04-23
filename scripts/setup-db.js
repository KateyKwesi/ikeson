#!/usr/bin/env node
import { execSync } from 'child_process';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Missing Supabase environment variables');
  process.exit(1);
}

console.log('🚀 Setting up Ikeson25 database...\n');

// Read the SQL migration files
const fs = require('fs');
const path = require('path');

const schemaSql = fs.readFileSync(path.join(process.cwd(), 'scripts', '01-create-schema.sql'), 'utf-8');
const seedSql = fs.readFileSync(path.join(process.cwd(), 'scripts', '02-seed-cars.sql'), 'utf-8');

console.log('✓ Migration files loaded');
console.log('\nNext steps:');
console.log('1. Visit your Supabase dashboard at https://supabase.com');
console.log('2. Go to the SQL editor and run the following scripts:');
console.log('\n--- 01-create-schema.sql ---');
console.log(schemaSql.substring(0, 200) + '...\n');
console.log('\n--- 02-seed-cars.sql ---');
console.log(seedSql.substring(0, 200) + '...\n');
console.log('\nOr use the Supabase CLI: supabase db push');
console.log('\n✅ Database setup instructions provided!');
