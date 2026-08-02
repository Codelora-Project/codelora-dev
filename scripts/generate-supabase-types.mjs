import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const projectId = process.env.SUPABASE_PROJECT_ID;
if (!projectId) {
  throw new Error(
    'Isi SUPABASE_PROJECT_ID dengan project reference Supabase sebelum menjalankan script ini.',
  );
}

const executable = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const result = spawnSync(
  executable,
  ['supabase', 'gen', 'types', 'typescript', '--project-id', projectId, '--schema', 'public'],
  { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] },
);

if (result.status !== 0 || !result.stdout.trim()) {
  throw new Error(
    'Supabase CLI gagal menghasilkan tipe database. Pastikan CLI sudah login dan project reference benar.',
  );
}

const aliases = `

export type ProductRow = Database['public']['Tables']['products']['Row'];
export type FAQRow = Database['public']['Tables']['faqs']['Row'];
export type TestimonialRow = Database['public']['Tables']['testimonials']['Row'];
export type SiteSettingsRow = Database['public']['Tables']['site_settings']['Row'];
`;

writeFileSync('lib/supabase/database.types.ts', `${result.stdout.trim()}${aliases}`, 'utf8');
console.log('Tipe Supabase berhasil diperbarui di lib/supabase/database.types.ts');
