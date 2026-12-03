# ChurchConnect

A church attendance and member-management starter for **The Church of Pentecost English Assembly, Dodowa – The City of God**.

## Included in this starter

- Admin sign-in using Supabase Auth
- Member directory with generated member codes
- Create and close service attendance registers
- Manual attendance check-in with duplicate prevention
- Live attendance refresh using Supabase Realtime
- Dashboard counts and recent check-ins
- Role-aware database policies for admin, media and viewer staff
- Database foundations for announcements and weekly Bible verses

## Important status

This is a deployable **MVP foundation**, not a finished production system. Facial recognition, SMS delivery, automated weekly verse circulation, exports, and a dedicated media-team view are not implemented yet. Do not describe camera capture as facial recognition. Face matching requires a separately designed and tested biometric workflow, informed consent, a manual alternative, retention/deletion controls, and a security/privacy review under applicable Ghanaian data-protection requirements.

## 1. Create the Supabase project

1. Create a project at https://supabase.com.
2. Open **SQL Editor**.
3. Run the complete contents of `supabase/schema.sql`.
4. Open **Authentication → Users** and create your first admin user with email/password.
5. Copy that user's UUID.
6. In SQL Editor, run this statement after replacing the UUID and name:

```sql
insert into public.profiles (id, full_name, role)
values ('YOUR_AUTH_USER_UUID', 'Church Administrator', 'admin');
```

For additional staff, create an Auth user and insert a profile with role `media` or `viewer`. Do not make every user an admin.

7. In **Project Settings → API**, copy the Project URL and the publishable/anon key. Never put the `service_role` secret in browser code.

## 2. Run locally

Install Node.js 20 or later. In the project folder:

```bash
npm install
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY
```

Then:

```bash
npm run dev
```

Open http://localhost:3000.

## 3. Deploy to Vercel

1. Upload/push this project to your GitHub repository `henryeins/churchconnect`.
2. In Vercel, choose **Add New → Project** and import `henryeins/churchconnect`.
3. Keep the detected Next.js framework settings.
4. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` under Environment Variables.
5. Deploy.
6. In Supabase **Authentication → URL Configuration**, add your Vercel URL to Site URL and Redirect URLs.

## 4. Enable realtime

The SQL script attempts to add `attendance` to the `supabase_realtime` publication. Confirm in Supabase **Database → Publications** that `attendance` is enabled for `supabase_realtime`.

## 5. Data protection and biometric attendance

Attendance is personal data. Before production use, publish a clear privacy notice, limit access by role, secure backups, set a retention schedule, and give members a non-biometric check-in option. Facial templates/images must not be collected without clear informed consent and a reviewed, secure design. This starter intentionally does not collect or store face images or face embeddings.

## Troubleshooting

- **No profile / no data:** create the profile row for the Auth user and assign the correct role.
- **Permission denied:** check that the profile exists and the user's role is correct.
- **Realtime not updating:** enable `attendance` in the `supabase_realtime` publication.
- **Duplicate check-in:** the database unique constraint prevents the same member being checked in twice for one service.
