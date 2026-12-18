# Environmental Economics Workshop

A Jekyll site for the workshop on 4–5 February 2027 at ÖkoHaus Frankfurt. It uses standard GitHub Pages, Markdown and one shared layout. There is no separate database, theme installation or front-end build.

## Preview

Unzip the whole folder and open `_preview.html` in a browser. Keep all three preview files beside `assets/` to navigate between the overview, program and registration pages. The previews are snapshots excluded from publication and will not reflect later edits.

## Publish on GitHub Pages

1. Create a new GitHub repository, for example `workshop-environmental-economics`. The previous workshop can stay online separately.
2. Put the **contents** of this folder in the repository root on the `main` branch. In particular, `index.md`, `program.md`, `registration.md`, `_config.yml`, `_includes/`, `_data/`, `_layouts/` and `assets/` must be at the top level. Do not add a `.nojekyll` file.
3. In **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save. GitHub builds the page and displays its address.
4. Open that address and check the registration button and the venue details. Local paths are relative, so renaming the repository does not require a change to the site.

[GitHub Pages publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Update the site

| File | What to edit |
| --- | --- |
| `index.md` | About the workshop |
| `program.md` | Standalone program page at `program.html` |
| `registration.md` | Registration notice and contact link at `registration.html` |
| `_data/dates.yml` | Key dates and submission status |
| `_config.yml` | Contact email, date, address and links |
| `_includes/directions.md` | Travel information |
| `_layouts/default.html` | Navigation, page sections, logos and footer links |
| `assets/css/custom.css` | Typography, colors, layout and print styles |
| `assets/files/` | Calendar download |

Commit changes to the publishing branch. GitHub Pages rebuilds automatically. For a live local preview with Jekyll installed, run `jekyll serve` in the project folder. Restart it after editing `_config.yml`.

### Update the program

Edit `program.md` in the repository root. Keep the settings between the two `---` lines. There is one section per day, each with a two-column table. Three kinds of rows are used, and the stylesheet tells them apart by their content:

- **Session**: the session time and the title in bold, with nothing else in the cell.
- **Talk**: the talk time, then the speaker with the institution in brackets, `<br>`, and the paper title in italics. Do not use bold in talk rows.
- **Break or other item**: plain text, for example `Coffee break` or `To be announced`.

```markdown
## Thursday, 4 February

| Time | Session and speakers |
| --- | --- |
| 09:30–10:20 | **Session title** |
| 09:30–10:00 | Speaker (Institution)<br>*Paper title* |
| 10:00–10:20 | Speaker (Institution)<br>*Paper title* |
| 10:20–10:50 | Coffee break |
```

A paper title must not contain `|`, `*` or `_`; write `\|`, `\*` or `\_` if one does.

### Registration and downloads

- The **Register to attend** button at the top of the homepage opens `registration.html`. Edit the notice in `registration.md`. The email address comes from `_config.yml` and is inserted with `_includes/email.html`, which keeps it out of the page source as a plain address to reduce spam; `assets/navigation.js` turns it into a link in the browser. The site no longer links to the registration form.
- The calendar entry reserves both days because session times were not specified. Its end date is exclusive. Update `assets/files/workshop.ics` separately if the dates, venue or timing change.
- The footer links to the center’s imprint and privacy pages. Review those links for your hosting arrangement before publication. Directions and maps are external links. The page itself loads no trackers, external fonts or embedded services.

## Sources and credits

The workshop announcement supplies the event details, contact information and institutional logos. The design follows the [Center for Critical Computational Studies](https://www.c3s-frankfurt.de/), including its SVG mark, typefaces and color palette. The photographic grid echoes the C3S mark.

- [ÖkoHaus directions](https://www.oekohaus-ffm.eu/anfahrt) and [RMV](https://www.rmv.de/c/en/).
- [River and forest in Broome, Australia, by Rod Long](https://unsplash.com/photos/aerial-view-of-a-winding-river-through-lush-green-forest-yQJfvo_9eBs). This is an environmental illustration, separate from the photo of Frankfurt.
- [Frankfurt skyline by Michael Kora](https://unsplash.com/photos/frankfurt-skyline-along-the-main-river-ie7PVDjMsVU). Both photographs are used under the [Unsplash License](https://unsplash.com/license).
- [Satoshi by Indian Type Foundry](https://www.fontshare.com/fonts/satoshi) and [Open Sans](https://github.com/googlefonts/opensans). The webfonts are self-hosted for this workshop site. License texts are in `assets/fonts/`.
