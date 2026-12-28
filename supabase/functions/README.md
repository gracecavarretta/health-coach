# Invite-code signup

The app uses regular Supabase email/password signup, but the Supabase
**Before User Created** Auth Hook blocks account creation unless the submitted
invite code matches a private server-side secret. The browser sends only a
SHA-256 digest of the code in user metadata; signup requests made outside the
app are subject to the same hook.

## Production setup

1. In Supabase **Authentication → Providers → Email**, enable email signup and
   keep email confirmation enabled so users verify their address.
2. Deploy the Edge Function:

   ```sh
   supabase link
   supabase functions deploy before-user-created
   ```

3. In **Authentication → Hooks → Before User Created**, select **HTTP Hook**.
   Set the endpoint to
   `https://<project-ref>.supabase.co/functions/v1/before-user-created` and
   generate a hook secret.
4. Set the same hook secret and a strong, random invite code as Edge Function
   secrets:

   ```sh
   supabase secrets set SIGNUP_CODE="your-long-random-code" BEFORE_USER_CREATED_HOOK_SECRET="v1,whsec_..."
   ```

   Use a random code of at least 16 characters, not a guessable phrase. Never
   put it in a `VITE_` variable or commit it to the repository. Copy the full
   hook secret into the Edge Function secret exactly as issued by Supabase.
5. Save and enable the hook. It must remain enabled for invite-code enforcement
   to apply to direct API signups as well as the app's signup form.

## Local Supabase development

The local hook URI and `verify_jwt = false` are configured in `config.toml`.
Create `supabase/functions/.env` with `SIGNUP_CODE` and
`BEFORE_USER_CREATED_HOOK_SECRET`, then use `supabase start` and
`supabase functions serve before-user-created`. Configure the local Auth
Before User Created hook to use the HTTP endpoint shown in `config.toml`.
