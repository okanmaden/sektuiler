-- AetherRetro schema (Neon Postgres / Vercel)

create extension if not exists "uuid-ossp";

create table if not exists users (
  id uuid primary key default uuid_generate_v4(),
  username text not null unique,
  avatar_state text not null default 'idle',
  coordinates jsonb not null default '{"x": 50, "y": 60}',
  gold integer not null default 0,
  level integer not null default 1,
  xp integer not null default 0,
  pending_tasks_count integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists sessions (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  phase text not null default 'input',
  created_by uuid references users(id) on delete set null,
  timer_end timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists actions (
  id uuid primary key default uuid_generate_v4(),
  session_id uuid references sessions(id) on delete cascade,
  title text not null,
  description text,
  status text not null default 'todo',
  category text not null default 'good',
  sentiment text not null default 'positive',
  assignee_id uuid references users(id) on delete set null,
  due_date date,
  sprint_count integer not null default 0,
  tags text[] not null default '{}',
  xp_reward integer not null default 50,
  created_at timestamptz not null default now()
);

create table if not exists votes (
  id uuid primary key default uuid_generate_v4(),
  action_id uuid references actions(id) on delete cascade,
  user_id uuid references users(id) on delete cascade,
  value integer not null default 1,
  created_at timestamptz not null default now(),
  unique(action_id, user_id)
);

create index if not exists actions_session_idx on actions(session_id);
create index if not exists actions_assignee_idx on actions(assignee_id);
create index if not exists actions_status_idx on actions(status);
