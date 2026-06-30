# Make the admin instant (Supabase backend)

Follow this once. After it, you sign in on the live site and every add / edit /
delete + photo upload is **live for everyone immediately** — no commits, no
redeploys, works from your phone.

If you skip this, the app still works in **local mode** (edit → Download
`posts.json` → push).

## 1. Create a free Supabase project

1. Go to <https://supabase.com> → sign up → **New project**.
2. Choose a name and a database password (save it somewhere). Region: pick one
   near India (e.g. Mumbai/Singapore).
3. Wait ~2 minutes for it to provision.

## 2. Get your keys

Project → **Settings → API**. Copy:

- **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
- **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Put them in a file named `.env.local` in the project root (see `.env.example`):

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
```

(In Vercel, add the same two under Project → Settings → Environment Variables.)

## 3. Create the posts table + security rules

Project → **SQL Editor** → New query → paste and **Run**:

```sql
create table if not exists public.posts (
  id text primary key,
  created_at bigint not null,
  updated_at bigint not null,
  data jsonb not null
);

alter table public.posts enable row level security;

-- Anyone may read (the public noticeboard)
create policy "posts public read"
  on public.posts for select using (true);

-- Only a signed-in admin may write
create policy "posts admin insert"
  on public.posts for insert to authenticated with check (true);
create policy "posts admin update"
  on public.posts for update to authenticated using (true);
create policy "posts admin delete"
  on public.posts for delete to authenticated using (true);
```

## 4. Create the image bucket + rules

1. Project → **Storage → New bucket** → name it exactly `post-images` → toggle
   **Public bucket** on → Create.
2. Back in **SQL Editor**, run:

```sql
create policy "images public read"
  on storage.objects for select using ( bucket_id = 'post-images' );

create policy "images admin upload"
  on storage.objects for insert to authenticated with check ( bucket_id = 'post-images' );
```

## 5. Create your admin login (and block public sign-ups)

1. Project → **Authentication → Users → Add user** → enter your email and a
   password. (This is the only account that can edit.)
2. Project → **Authentication → Sign In / Providers → Email** → turn **off**
   "Allow new users to sign up" so nobody else can create an account.

## 6. Run it

- Locally: restart `npm run dev`. Open `/admin` → you'll get an **email +
  password** sign-in. Sign in, then tap **Load sample posts** once to fill the
  empty database (or just start posting).
- Live: push to your host with the two env vars set; same flow.

That's it — from now on, editing in the admin updates the site for everyone
instantly. To go back to local mode, remove the two env vars.
