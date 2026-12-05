# Timothy Omondi: Personal Brand Website

A static, responsive portfolio website (HTML, CSS, JavaScript). No build step and no backend are needed.

## Project structure

```
index.html            Main page (all sections)
404.html              Branded "page not found" page
css/styles.css        All styling (dark and light themes)
js/main.js            Content data (services, projects, counties) and interactions
assets/portrait.jpg           Hero portrait
assets/behind-the-smiles.jpg  Cover for the Behind the Smiles project
assets/favicon.svg    Browser icon
robots.txt, vercel.json
```

## Run locally

Open `index.html` in a browser, or run `npx serve .` in this folder.

## Deploy to Vercel

**Option A: Vercel CLI (fastest)**
1. Install Node.js, then run `npm i -g vercel`.
2. In this folder run `vercel` and follow the prompts (Framework Preset: **Other**, no build command, output directory left as `.`).
3. Run `vercel --prod` to publish to production.

**Option B: GitHub (best for ongoing updates)**
1. Create a GitHub repository and upload every file in this folder (keeping the folders).
2. On vercel.com choose **Add New, then Project**, and import the repository.
3. Set Framework Preset to **Other**, leave the build command and output directory empty, and click **Deploy**.

Each later change you push to GitHub redeploys automatically.

## Connect your own domain
1. In Vercel open the project, then **Settings, then Domains**, and add your domain.
2. Vercel shows the DNS records to add at your domain registrar (usually an A record for the root domain and a CNAME for `www`).
3. Wait for DNS to update (minutes to a few hours). HTTPS is enabled automatically.

## Editing your content
- **Contact details, links and text:** edit `index.html` (search for the email, phone or link and change it).
- **Projects, services, vision cards and counties:** edit the arrays at the top of `js/main.js`. Each project is `[title, category, description, contribution, link, image]`. Add a link or an image path such as `"assets/my-cover.jpg"` as the last items.
- **Photos:** replace `assets/portrait.jpg` and `assets/behind-the-smiles.jpg` with your own files of the same names, or add new files and update the paths.
- **Colours and fonts:** change the CSS variables at the top of `css/styles.css`.

## Important notes
- The contact form opens the visitor's email app with the message pre-filled (a `mailto:` link). There is no server, so enquiries are not stored. A form service or backend would be needed for that.
- The CV is offered on request by email. To offer a download, add a PDF to `assets/` and link to it from the CV button in `index.html`.
- Image slots without a photo are labelled placeholders. Replace them as you gather real photographs.
- The Kenya section lists all 47 counties as "Planned". Update the status only for counties you have confirmed.
- The site loads fonts from Google Fonts; everything else is self-hosted.
