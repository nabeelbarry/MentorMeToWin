# MentorMe

A professional mentoring network for the UoP community. Students, lecturers and alumni can browse mentors by faculty, connect with them, or ask a question anonymously and get a reply by email.

Live site: https://www.mentormetowin.com

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and content |
| `styles.css` | Brand colours, layout and responsive styles |
| `script.js` | Mentor directory, filters, forms and settings |
| `assets/favicon.svg` | Logo mark and browser icon |

## Quick start

1. Open `index.html` in a browser to preview locally.
2. In `script.js`, set `FORM_ENDPOINT` to your form URL (free options: Formspree, Getform).
3. Optionally set `UNI_EMAIL_DOMAIN` so forms only accept university emails.
4. Replace the sample entries in `MENTORS` with real, approved mentors.

## Deploy with GitHub Pages

1. Push these files to the root of a GitHub repository.
2. Go to **Settings → Pages**, choose the `main` branch and the `/ (root)` folder, then save.
3. Under **Custom domain**, enter `www.mentormetowin.com`.
4. At your domain registrar, add a `CNAME` record for `www` pointing to `<your-username>.github.io`.

## Brand guide

| Colour | Hex | Use |
| --- | --- | --- |
| Deep Teal | `#0B3C49` | Primary: headers, trust, structure |
| Lagoon | `#1FA6A0` | Secondary: growth, support, accents |
| Saffron | `#F5B82E` | Action: buttons and highlights |
| Mist | `#EAF4F3` | Calm surfaces and cards |
| Ink | `#0A1F26` | Text and footer |
| Coral | `#E8707A` | Warm highlights, used sparingly |

**Type:** Bricolage Grotesque for headings, Public Sans for body text.
**Voice:** plain, warm and direct. Buttons say what they do ("Send", "Apply to mentor").
**Imagery:** flat, rounded shapes in the palette above. Keep illustrations simple and friendly.

## Known limits

This is a static site. It has no logins, messaging or saved profiles, and the university email check only validates what is typed. Next steps are a backend such as Supabase or Firebase for university-email sign-in, mentor profile pages and an approval dashboard.
