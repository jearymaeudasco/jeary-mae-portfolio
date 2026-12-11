# Jeary Mae Udasco — Portfolio Website

A nine-page personal portfolio built with plain HTML, CSS and JavaScript. It's ready for GitHub Pages and needs no build tools.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `about.html` | About Me |
| `education.html` | Education |
| `skills.html` | My Skills |
| `experiences.html` | My Experiences |
| `achievements.html` | My Achievements (certificates enlarge when clicked) |
| `hobbies.html` | My Hobbies (with category filters) |
| `goals.html` | My Goals |
| `community.html` | Community Engagement (photos enlarge when clicked) |

## Folder structure

```
portfolio/
├── index.html … community.html the nine pages
├── css/style.css               all styling (colours and fonts are at the top)
├── js/config.js                your name, email, social links and menu (EDIT THIS)
├── js/main.js                  menu, filters, image viewer (no need to edit)
├── assets/images/              your photos (achievements/ and community/ subfolders)
├── assets/files/               your résumé PDF
└── .nojekyll                   tells GitHub Pages to serve files as-is
```

## How to add your content

**1. Details used on every page.** Open `js/config.js` and fill in your email, location, footer line and social links. They update the header, menu and footer on all nine pages at once.

**2. Find every placeholder.** In each HTML file, search for `EDIT` or `Placeholder`. Every spot that needs your content is marked.

- A gold-bordered box labelled "Placeholder" is a paragraph. Replace the whole `<p class="ph">…</p>` with a plain `<p>Your text</p>`.
- Highlighted italic text (`<span class="ph-inline">…</span>`) is a short field. Replace the whole span with your text.
- Dashed tags (`<li class="tag tag--ph">…</li>`) become `<li class="tag">Your skill</li>`.

**3. Add photos.** Put the image in `assets/images/`, then replace the placeholder `<div class="ph-media">…</div>` with an image tag:

```html
<img src="assets/images/portrait.jpg" alt="Portrait of Jeary Mae Udasco">
```

Each placeholder lists the recommended shape (for example "Portrait, 4:5"). Images are cropped to fit automatically. Images on My Achievements and Community Engagement open in a larger viewer when clicked.

**4. Résumé.** Save your résumé as `assets/files/resume.pdf` and the Download button on the About page will work.

**5. Hobby filters.** On `hobbies.html`, rename the filter buttons ("Category A" etc.) and give each hobby a matching `data-category` value, or delete the filters block if you don't need it.

**6. Renaming pages.** Menu and footer labels come from the `nav` list in `js/config.js`. If you rename a page there, also update that page's `<title>`, breadcrumb and `<h1>` in its HTML file.

## Changing the look

Colours, fonts and spacing are variables at the top of `css/style.css`:

- `--warm-white`, `--beige-soft`, `--beige` are the backgrounds
- `--charcoal` is the text and buttons
- `--gold`, `--gold-deep`, `--gold-light` are the accents

Fonts are Bodoni Moda (headings) and Jost (body), loaded from Google Fonts.

## Publish on GitHub Pages

1. Create a new repository on GitHub. Naming it `your-username.github.io` makes the site live at `https://your-username.github.io`.
2. Upload all files from this folder to the repository root (keep the folder structure, including `.nojekyll`).
3. Go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. After a minute or two, your site is live at the address shown on that page.

To preview on your computer, just open `index.html` in a browser.
