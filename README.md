# Michael Sanni — Workflow Automation Portfolio

A responsive, static multi-page portfolio website designed for GitHub Pages.

## Pages
- `index.html` — Home
- `services.html` — Services
- `projects.html` — Project showcase and filters
- `about.html` — About Michael
- `contact.html` — Project enquiry
- `projects/*.html` — Six project detail pages

## Publish with GitHub Pages
1. Create a new **public** GitHub repository named `YOUR-GITHUB-USERNAME.github.io`.
2. Upload the contents of this folder to the repository root (not the enclosing folder).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. After GitHub finishes publishing, visit `https://YOUR-GITHUB-USERNAME.github.io/`.

If you use a repository with another name, the site will normally be published at `https://YOUR-GITHUB-USERNAME.github.io/REPOSITORY-NAME/`. This template uses relative links and supports that path too.

## Before publishing
### 1. Add your photograph
Your latest uploaded professional photograph is included byte-for-byte as `assets/michael-sanni.jpg` and is displayed directly on the homepage and About page. It has not been regenerated, retouched, cropped or replaced.

### 2. Set your email address
Your professional email address (michaelsanni.pro@gmail.com) is already configured in the contact page and email form.

### 3. Optional n8n form integration
In `contact.html`, find:

```html
<form class="form" id="project-form" data-endpoint="">
```

Set `data-endpoint` to your **production** n8n webhook URL. The form sends a JSON POST request with the submitted fields. Configure the webhook to accept the request and handle CORS for your GitHub Pages domain. Test it before sharing the site. If no endpoint is configured, the form prepares an email through the visitor's email application.

## Editing the website
- Text and sections are in the HTML files.
- Colors, typography, spacing and responsive layouts are in `assets/styles.css`.
- Navigation, project filtering and form behaviour are in `assets/script.js`.
- To add a project, duplicate one of the files in `projects/`, edit its content, and add a project card to `projects.html`.

## Important portfolio integrity note
The six project pages are labelled demonstration concepts. Replace them with actual build screenshots, workflow details and tested observations as you complete the projects. Do not present a concept as a client implementation or claim unmeasured results.

## External dependency
The stylesheet loads Google Fonts (Space Grotesk and DM Sans). If you prefer no external requests, remove the `@import` line at the top of `assets/styles.css`; the site will fall back to system fonts.
