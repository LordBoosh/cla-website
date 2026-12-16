# Coldwater Lobster Association website

The website for the Coldwater Lobster Association (coldwaterlobster.ca).

It is a simple static site: each page is a short text file written in
Markdown. GitHub turns those files into the website and publishes it for
free with GitHub Pages. There is no database, no plugins to update and no
hosting bill.

- **To change a page or add news:** read [EDITING.md](EDITING.md). You only need a web browser.
- **Live site (before launch):** https://lordboosh.github.io/cla-website/
- **Launch:** January 15, 2027, when coldwaterlobster.ca is pointed here.

## Where things are

| What | Where |
|---|---|
| Pages | One folder per menu section: `about/`, `membership/`, `safety/`, `research/`, `news/`, `contact/` |
| Home page | `index.md` |
| News items and DFO notices | `_posts/` (one file per item, named `YYYY-MM-DD-title.md`) |
| Menu | `_data/navigation.yml` |
| Address, phone, email, office hours | `_data/contact.yml` |
| Membership dues | `_data/membership.yml` |
| Online form IDs (Formspree) | `_data/forms.yml` |
| PDFs and documents | `assets/files/` |
| Research project pages | `research/projects/` |
| Colours and layout | `assets/css/site.css` |
| Page frame (header, footer) | `_layouts/` and `_includes/` |
| Publishing | `.github/workflows/pages.yml` (runs by itself) |

## One-time setup (repository owner)

1. **Settings > General > Danger Zone > Change visibility:** make the repository public. GitHub Pages is only free for public repositories.
2. **Settings > Pages > Build and deployment > Source:** choose **GitHub Actions**.
3. Merge a change to `main`. The **Actions** tab shows the publish run; when it turns green the site is live at the address above.

## At launch (step 4, not yet)

1. In `_config.yml`, set `url: "https://www.coldwaterlobster.ca"` and `baseurl: ""`.
2. In **Settings > Pages > Custom domain**, enter `www.coldwaterlobster.ca` and tick **Enforce HTTPS** once offered.
3. Old web addresses already redirect to their new pages (see `redirect_from` at the top of each page).
4. At the domain's DNS provider, point `www` at `lordboosh.github.io` (CNAME) and the bare domain at GitHub's Pages addresses. Leave the email (MX) records alone so admin@coldwaterlobster.ca keeps working.

## Preview on your own computer (optional)

Needs Ruby. Run `bundle install` once, then `bundle exec jekyll serve` and open http://localhost:4000/cla-website/.
