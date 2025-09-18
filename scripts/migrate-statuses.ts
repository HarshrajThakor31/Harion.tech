#!/usr/bin/env ts-node
/*
  Migration Script: Map legacy statuses planning -> future, in-progress -> ongoing.
  Usage (from my-org-site directory):
    npx ts-node scripts/migrate-statuses.ts
*/
import { supabaseAdmin } from '../src/lib/supabaseAdmin'

async function run() {
  console.log('Starting status migration...')
  const { data, error } = await supabaseAdmin
    .from('projects')
    .select('id,status')
    .in('status', ['planning', 'in-progress'])

  if (error) {
    console.error('Failed to fetch legacy rows:', error.message)
    process.exit(1)
  }

  if (!data || data.length === 0) {
    console.log('No legacy rows found. Nothing to migrate.')
    return
  }

  for (const row of data) {
    const newStatus = row.status === 'planning' ? 'future' : 'ongoing'
    const { error: updateError } = await supabaseAdmin
      .from('projects')
      .update({ status: newStatus })
      .eq('id', row.id)
    if (updateError) {
      console.error(`Failed to update row ${row.id}:`, updateError.message)
    } else {
      console.log(`Updated ${row.id} -> ${newStatus}`)
    }
  }
  console.log('Migration complete.')
}

run()
  .catch(e => { console.error(e); process.exit(1) })
