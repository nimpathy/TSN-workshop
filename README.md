# Four-state epidemic workshop simulator

## What it models

The attached diagram defines S -> Ia and Is, with probability p=0.25 to Ia and 1-p to Is, both recovering to R at gamma=1/4 per day. Force of infection lambda = beta*(0.25*Ia + Is)/N. N=1,000,001 includes the initial infectious person. Initial conditions: S=1,000,000, Ia=1, Is=R=0. Duration 120 days. The RK4 solver uses a 0.1-day step. Beta range 0–2/day is a configurable workshop default, not specified by the diagram.

## Test locally

Open index.html in a browser. Adjust beta; the chart and peak Is/N update. Submission stays disabled until Supabase is configured.

## Create database (requires your own Supabase account)

1. Create a project at https://supabase.com/dashboard.
2. In SQL Editor, paste and run setup.sql.
3. In Project Settings > API / API Keys, copy the project URL and **publishable** key (legacy anon key also works).
4. Paste those into config.js. NEVER use the secret or service_role key in the website.
5. In the Supabase Table Editor, inspect the `public.submissions` table and export rows as CSV to display or analyse answers. The public website cannot read submitted answers.
6. Test a submission and verify a new row appears. A participant can submit multiple times; each submission is a new anonymous row, not one unique person.

**Security and workshop caveats:** Anonymous insert-only access prevents visitors reading submissions, but does not prevent automated spam, duplicates or fabricated numbers. It does not verify submitted model outputs on the server. For a high-stakes or public event, add rate limiting, CAPTCHA, or a server-side validation endpoint. Network service providers may retain IP addresses/logs even though the database table stores no personal identifiers. Supabase dashboard access should be restricted to the facilitator. Check institutional approval before using an external cloud database.

## Publish to GitHub Pages

1. Create a public repository in GitHub (e.g. `epidemic-workshop`).
2. Upload **index.html, model.js, app.js, config.js** from this folder to the repository root and commit them. Do NOT upload any secret keys. You may also upload README.md.
3. Go to repository **Settings > Pages**; choose **Deploy from a branch**, branch **main**, folder **/(root)**, then Save.
4. GitHub will display your site URL in Settings > Pages once deployed. Share that URL with participants, or generate a QR code from it.
5. Test the published site on another device and submit a test answer. Check it appears in Supabase Table Editor.
6. Before the workshop, remove test rows via the Supabase Table Editor and verify the production exercise value in config.js.

## Facilitator workflow

Keep the Supabase Table Editor open on your private screen. For a presentation, export a CSV and plot submissions in Excel/Power BI, or add a separately authenticated dashboard later. Do not publish a dashboard with a secret key or public read access to the submissions table.

## Model notes

For beta=0, Is stays zero. Peak symptomatic prevalence is max(Is/N) across the simulated 120 days. A longer duration may be needed if beta is near epidemic threshold and the epidemic peaks late. This is a deterministic teaching model, not an epidemiological forecast.
