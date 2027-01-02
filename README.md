# Personal Portfolio

A clean, minimal, content-focused portfolio built with Next.js (App Router), TypeScript, TailwindCSS, and Zod. 

This project is architected to be heavily **filesystem-driven**, meaning you rarely need to touch application code to update your portfolio. You can just drop images into folders.

## Directory Structure

``` text
portfolio/
├── content/
│   ├── homepage.json         # Controls the homepage layout & section ordering
│   ├── about.json            # Profile metadata
│   └── projects/             # Individual project metadata files (.json)
│       └── biosensor.json
├── public/
│   ├── drawings/             # Daily drawing series images go here
│   ├── galleries/            # Subfolders for masonry galleries (e.g. watercolors/)
│   └── projects/             # Project cover images and assets
├── src/
│   ├── app/                  # Next.js App Router root
│   ├── components/           # UI Components (SectionRenderer, ProjectSection, etc.)
│   ├── lib/                  # Content loading logic (loadHomepage.ts, etc.)
│   └── types/                # Zod schemas & TypeScript definitions
```

## Content Management Guide

The goal of this architecture is to make it trivial to update content without writing code.

### Adding a New Drawing (Daily Drawings)
To add a new drawing to your calendar:
1. Save your image (e.g., `.jpg`, `.png`).
2. Name it `<number>-<YYYY-MM-DD>.jpg` (e.g., `001-2025-11-16.jpg`), where `<number>` is the drawing's number in the series and must be unique.
3. Drop it into the `public/drawings/` folder.
*The application will automatically detect it, extract the date and drawing number, sort by number, and render it on your GitHub-style calendar grid. The counter and calendar range update automatically based on the drawings present — there is no fixed "out of 365" target.*

### Adding a New Gallery
1. Create a new folder inside `public/galleries/` (e.g., `public/galleries/ink-washes`).
2. Drop your images inside this newly created folder.
3. Open `content/homepage.json` and add a new section pointing to your folder:
   ```json
   {
      "type": "gallery",
      "folder": "ink-washes",
      "title": "Ink Washes",
      "description": "Studies from Summer 2025"
   }
   ```
*The `GallerySection` will automatically scan the folder and generate a masonry grid of the images.*

### Adding Images to an Existing Gallery
1. Drop the new images into the existing folder in `public/galleries/your-gallery-name/`.
*They will automatically appear on the website.*

### Adding a New Project
Projects require slightly more context (links, tech stacks), so they are metadata-driven.
1. Place any relevant images in `public/projects/`.
2. Create a new `.json` file inside `content/projects/` (e.g., `content/projects/new-project.json`).
3. Define the project metadata according to the Zod schema:
   ```json
   {
     "title": "My New Project",
     "description": "An interactive artwork series.",
     "technologies": ["Next.js", "Three.js"],
     "link": "https://github.com/...",
     "coverImage": "/projects/cover.jpg"
   }
   ```
*The `projects` section automatically loops over all files in `content/projects/` and renders them on the page.*

## How Filesystem Discovery Works
Instead of relying on hardcoded arrays or giant JSON blobs, this application uses Node.js's native `fs` module to read the filesystem on the server side:
- **`loadDrawings.ts`**: Scans `public/drawings`, extracts the filename via regex, and matches it to a date.
- **`loadGallery.ts`**: Scans `public/galleries/[folderName]` and returns image paths array to be piped into `next/image`.
- **`loadProjects.ts`**: Parses every JSON file inside `content/projects`.

## How Validation Works
Zod validation is used aggressively at the Loader level (`src/lib/content/*`). 
If a JSON file is missing required fields (e.g., missing a `coverImage` for a project), the build will fail immediately with a highly descriptive Zod error, preventing broken UIs from shipping to production. 

## How Homepage Layout is Controlled
`content/homepage.json` controls what gets rendered and in what order.
To reorder your sections (e.g., putting Daily Drawings above About), simply move the JSON objects around inside the `sections` array in `content/homepage.json`.

## Deployment
Since this relies on local filesystem reads during Server-Side Rendering (RSC) and Server Generation (SSG), deploying to Vercel requires absolutely no extra configuration. 

1. `npm run dev` to preview locally.
2. Push to GitHub to trigger a Vercel build. The Next.js build process reads the files out of `public/` and `content/` to statically generate your portfolio pages.
