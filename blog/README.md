# Boburov Blog

A standalone Next.js app for `https://blog.boburov.uz`. Run `npm ci` and `npm run dev` in this directory to open it at `http://localhost:3001`.

## Deployment and Google sign-in

1. Create a Supabase project and run [supabase/blog.sql](supabase/blog.sql) once. It creates the tables, policies and image bucket and imports the four existing article summaries.
2. In Supabase Auth URL Configuration, set Site URL to `https://blog.boburov.uz`. Add `http://localhost:3001/` to Redirect URLs for development.
3. In Google Auth Platform, configure an external OAuth app for the blog and create a Web application client. Use `https://blog.boburov.uz` as the authorized JavaScript origin and the callback URL shown in the Supabase Google provider settings, `https://<project-ref>.supabase.co/auth/v1/callback`, as the authorized redirect URI. Publish the consent screen to let readers sign in.
4. Enable Google in Supabase Auth and enter the Google client ID and secret there. Disable the email provider. Put the Supabase URL and publishable key in `blog/.env.local` for local testing or in Vercel for deployment.
5. Create a separate Vercel project for this app. If importing the portfolio repository, set the project Root Directory to `blog`. Use Node.js 22 or later. Add `blog.boburov.uz` to this project and add the DNS record provided in its Domains settings to the `boburov.uz` zone in Cloudflare.

Visit the blog and sign in as `boburovshukurullo@gmail.com` to publish posts. Other signed-in users can manage their own comments and react to posts.

After applying `supabase/blog.sql` to a fresh database, run
`supabase/migrations/20261116_post_format_and_carousels.sql` to enable formatted posts
and image carousels. Existing databases only need the migration.
