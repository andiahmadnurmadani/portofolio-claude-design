-- portof: additional tables for the multi-domain portfolio (reuses site_settings, projects, experiences)
create table if not exists public.areas (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subtitle text not null default '',
  description text not null default '',
  icon text not null default '',
  tags text[] not null default '{}',
  sort int not null default 0,
  published boolean not null default true
);

create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  org text not null default '',
  year text not null default '',
  description text not null default '',
  sort int not null default 0,
  published boolean not null default true
);

alter table public.areas enable row level security;
alter table public.achievements enable row level security;

drop policy if exists "public read areas" on public.areas;
create policy "public read areas" on public.areas for select using (published);
drop policy if exists "public read achievements" on public.achievements;
create policy "public read achievements" on public.achievements for select using (published);
drop policy if exists "admin all areas" on public.areas;
create policy "admin all areas" on public.areas for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admin all achievements" on public.achievements;
create policy "admin all achievements" on public.achievements for all to authenticated using (public.is_admin()) with check (public.is_admin());

grant select on public.areas, public.achievements to anon;
grant all on public.areas, public.achievements to authenticated;

insert into public.areas (title, subtitle, description, icon, tags, sort) values
('IT & Infrastructure', 'Server Administration', 'Merancang, membangun, dan memelihara infrastruktur server — Linux, Docker, jaringan, keamanan, dan monitoring. Fondasi yang membuat semua sistem tetap berjalan.', 'server', '{Linux,Docker,Nginx,Cloudflare,Networking}', 1),
('Software Development', 'Full-Stack Engineering', 'Membangun aplikasi web end-to-end — dari backend Laravel/Node.js sampai frontend React. Fokus pada solusi yang berfungsi dan mudah dirawat.', 'code', '{Laravel,React,"Node.js",MySQL,PostgreSQL}', 2),
('Problem Solving', 'Troubleshooting & Recovery', 'Diagnosa cepat saat sistem bermasalah — dari boot loop server jam 2 pagi sampai migrasi data tanpa downtime. Tenang di bawah tekanan.', 'wrench', '{"Root Cause Analysis","Incident Response","Disaster Recovery"}', 3),
('Collaboration & Leadership', 'Team & Project Coordination', 'Mengkoordinasi tim teknis, mengelola project dengan metode scrum, dan menjembatani komunikasi antara sisi teknis dan non-teknis.', 'users', '{Scrum,"Project Management",Mentoring,Documentation}', 4),
('Continuous Learning', 'Technology Enthusiast', 'Selalu mengeksplorasi teknologi baru — self-hosting, otomasi, AI tooling. Belajar dengan membangun, bukan hanya membaca.', 'sparkles', '{"Self-Hosting",Automation,"AI Tools",Research}', 5);

insert into public.achievements (title, org, year, description, sort) values
('Membangun & mengelola infrastruktur multi-server', 'Kolab', '2022—now', 'Fleet Linux/macOS/NAS terhubung mesh VPN, zero port forwarding, uptime terjaga.', 1),
('Deployment puluhan aplikasi production', 'Freelance & Kolab', '2021—now', 'Laravel, React, Node.js, ERP, dan self-hosted stack untuk berbagai kebutuhan.', 2),
('Zero-downtime migration & recovery', 'Kolab', '2023—now', 'Migrasi server, database, dan storage tanpa mengganggu layanan berjalan.', 3);
