# Meetkumar Kanani — personal portfolio

V4: contemporary pastel-neon theme; interactive software-rendered 3D torus knot; bento capabilities; cinematic scroll chapter; directional custom pointer with distinct link and project states; CEO-only wording and original company logo stored locally.

A static HTML/CSS/JavaScript portfolio without external JavaScript dependencies (optional Google Fonts, with system-font fallback) for GitHub Pages. No Node installation, database, API key or build command is needed.

## Publish free on GitHub Pages

1. Sign in to GitHub and create a **public** repository. For a personal root URL, name it `YOUR-USERNAME.github.io` (replace YOUR-USERNAME with your actual GitHub username). For a project URL, name it `portfolio`.
2. Upload the contents of this folder, not the outer folder. `index.html`, `main.css`, `script.js`, and the `assets/` folder must sit at the root. `.nojekyll` is optional but recommended. Commit to `main`.
3. Open repository **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, then `main` and `/(root)`. Save.
4. After deployment succeeds, use the link shown in Pages settings. The expected URL is `https://YOUR-USERNAME.github.io/` for a personal repository or `https://YOUR-USERNAME.github.io/portfolio/` for a project repository.
5. Test links and the mobile menu on the published URL.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Personalize before publishing

- Confirm your personal email, LinkedIn, education, job history, project claims and permission to publicly showcase the three client projects (Food Mech Asia, Crowns Diamond, Spicy Zaika). Remove their articles if permission is absent. Project illustrations are original CSS concepts, not actual screenshots. No portrait was included; replace the hero visual only with an authorized photo if desired.
- The public site includes the personal email and education details supplied in the original file; remove them if you do not want them public.
- Once the exact GitHub Pages URL is known, insert these in the HTML `<head>` with your real absolute URL, including trailing slash if applicable:
  ```html
  <link rel="canonical" href="https://YOUR-USERNAME.github.io/portfolio/">
  <meta property="og:url" content="https://YOUR-USERNAME.github.io/portfolio/">
  ```
  Also change the Person JSON-LD to include your actual portfolio `url`. For social previews, use the included 1200×630 `assets/social-preview.png` or supply your own image, and add absolute `og:image` and `twitter:image` URLs; keep `twitter:card` set to `summary_large_image`. Do not publish placeholder URLs.
- Contact buttons open the visitor's email client; no server-side form or email delivery service is included. Copy email uses clipboard when available and displays the address otherwise.
- GitHub Pages free hosting requires a public repository on GitHub Free. It is suitable for a personal portfolio, not an e-commerce or SaaS backend. Never upload secrets or private files.

## Local preview

Open `index.html` directly or run `python -m http.server 8000` in this folder and visit `http://localhost:8000`.
