# ACHN website

## Run it on your computer
    npm install
    npm run dev
Site: http://localhost:3000. Editing screen: http://localhost:3000/keystatic

The brand book (logo, colour and wording rules) is in `docs/`.

## Where things live
| To change | Go to |
| --- | --- |
| News, events, executives, contact details, page headings, figures, questions, checklist | the editing screen (saved in `content/`) |
| Other page wording | `src/app/(site)/` |
| Form fields and thank-you messages | `src/lib/forms.ts` |
| Menu | `src/lib/menu.ts` |
| Colours and layout | `src/app/site.css` |
| What staff can edit | `keystatic.config.ts` |

## Email (Resend for sending, Zoho for inboxes)
1. Buy the domain, add it to Zoho and create the mailboxes. Zoho lists the DNS records (including MX) to add at Porkbun or Namecheap.
2. In Resend, verify a subdomain such as `send.yourdomain.org`, so its DNS records stay separate from Zoho's.
3. Set the variables listed in `.env.example`.
4. Enter the public email addresses under "Contact details" in the editing screen.
5. Send a test from each of the three forms on the live site.

Registrations are not stored anywhere except the receiving inbox. The privacy notice promises deletion periods, so someone must delete old emails.
Spam protection is one hidden field. If spam gets through, add a CAPTCHA such as Cloudflare Turnstile.

## Put it online
1. Push this folder to a GitHub repository.
2. Import it in Netlify or Vercel.
3. Add the environment variables from `.env.example`, then deploy.

## Let staff edit the live site
Until this is done, `/keystatic` is switched off on the live site.
1. Put `KEYSTATIC_REPO=owner/name` in `.env.local`, run `npm run dev` and open `/keystatic`. It walks you through creating a GitHub App and saves the keys to your env file.
2. In the GitHub App's settings, add the callback URL `https://YOUR-DOMAIN/api/keystatic/github/oauth/callback`.
3. Add the same variables to the host and redeploy.
4. Give each editor a GitHub account with write access to the repository.

Each save on the live site is a commit, and the site rebuilds itself.
