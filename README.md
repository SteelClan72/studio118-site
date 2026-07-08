# Studio One Eighteen — Website

This is your website, built as plain code (not Lovable) so there's no monthly
cost and no credit system. Follow the steps below in order and you'll have
studio118.ca live.

Total cost to run this: **$0/month** (you already own the domain).

---

## Before you start — two accounts to create (both free)

1. **GitHub** — github.com — this is where the website's code lives.
   Sign up if you don't already have an account.
2. **Cloudflare Pages** — you already have a Cloudflare account for your
   domain's DNS. Pages is a free feature inside the same account. Nothing
   new to sign up for.

You'll also need **Formspree** (formspree.io) — free — so the quote form on
the site can actually email you. Instructions for that are in Step 5.

---

## Step 1 — Get the code onto GitHub

1. Unzip the file I gave you (`studio118-site.zip`) somewhere on your
   computer.
2. Go to github.com, click the **+** icon top right, choose **New
   repository**.
3. Name it `studio118-site`. Leave everything else as default. Click
   **Create repository**.
4. On the next page, look for **Add file → Upload files**.
5. Drag the entire unzipped `studio118` folder's *contents* into that
   upload box (everything *inside* the folder — `src`, `public`,
   `package.json`, etc. — not the folder itself).
6. Scroll down, click **Commit changes**.

Your code is now on GitHub.

---

## Step 2 — Connect Cloudflare Pages to that GitHub repo

1. Log into Cloudflare, go to **Workers & Pages** in the left sidebar.
2. Click **Create application** → **Pages** tab → **Connect to Git**.
3. Choose your GitHub account, authorize Cloudflare if asked, then select
   the `studio118-site` repository.
4. On the build settings screen, set:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Click **Save and Deploy**. Cloudflare will build the site — takes about
   1–2 minutes. When it's done you'll get a temporary link like
   `studio118-site.pages.dev` where you can already see the live site.

---

## Step 3 — Point studio118.ca at it

1. Still in that Pages project, go to the **Custom domains** tab.
2. Click **Set up a custom domain**, type `studio118.ca`, follow the
   prompts. Since your domain's DNS is already on Cloudflare, this step
   auto-configures itself — you shouldn't need to touch DNS records
   manually.
3. Also add `www.studio118.ca` the same way if you want both to work.

Give it a few minutes to propagate. studio118.ca will now load the site.

---

## Step 4 — Getting comfortable with updates

**From now on**, whenever I make a change to the site for you, I'll give
you an updated file or set of files. To publish an update:

1. In your GitHub repo, click into the folder/file that changed.
2. Click the pencil (edit) icon, paste in the new content, commit.
   *(For simple text/copy changes, this is enough.)*
3. Cloudflare Pages automatically notices the change and redeploys —
   usually live within a minute or two. You don't need to do anything in
   Cloudflare itself after the first setup.

For bigger batches of changes, I'll walk you through re-uploading the
whole folder the same way you did in Step 1.

---

## Step 5 — Make the quote form actually email you

Right now the "Request a Quote" form on the site doesn't go anywhere yet.
Formspree fixes that for free, with no extra hosting needed:

1. Go to formspree.io, sign up free.
2. Click **New Form**, name it something like "Studio 118 Quote Requests,"
   set the email it should send to.
3. Formspree gives you a form endpoint URL that looks like
   `https://formspree.io/f/abc12345`.
4. Send me that URL (or just the `abc12345` part) and I'll drop it into
   the site code for you — one line change, then you re-upload that one
   file to GitHub the way you did in Step 4.

---

## What's still needed before this feels fully "live"

- [ ] Real photos to replace the placeholder blocks (each one is labelled
      in the site itself so you know exactly what it needs)
- [ ] Formspree form ID (Step 5 above)
- [ ] Fongo Works phone number, once set up, for the footer
- [ ] A single image saved as `og-image.jpg` (roughly 1200x630px) — this
      is the preview image that shows up when the link is shared on
      Facebook, texts, etc. A good hero-style photo works well for this.

Just send me whatever's ready — photos, phone number, Formspree ID — and
I'll build it straight into the files so each update is a simple
re-upload.
