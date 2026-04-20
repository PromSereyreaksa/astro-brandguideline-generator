# Web Brand Guideline Generator

An Astro-based exploration for generating a standalone brand guideline site from a Markdown file.

For now, this prototype can:

- take a Markdown guide file with structured frontmatter
- validate that file through Astro Content Collections
- render it into a static brand guideline site
- switch templates through a small CLI wrapper
- let us experiment with how much layout should live in Markdown vs Astro templates

## What this is about

This project is trying to answer a simple product question:

Can we give a client one content file and one template, then generate a clean brand guideline site they can host on their own server?

Right now this repo is for exploring that workflow, not locking the final product.

## Pros

- Astro is strong for content-heavy, mostly static sites
- output is static HTML, so hosting is simple
- Markdown plus frontmatter is easy to version and automate
- Content Collections gives a built-in schema and validation layer
- templates can evolve separately from the guide content
- easier starting point than building a full editor product first

## Cons

- Astro is renderer-first, not editor-first
- if the long-term goal is a visual drag-and-drop authoring tool, Astro alone does not solve that
- highly interactive editing workflows may fit better in a more app-centric stack
- frontmatter-driven layout can become rigid if the content model grows too complex
- if teams want arbitrary visual control, template-based generation may feel limiting
- static generation is great for publishing, but not automatically great for collaborative editing
- compared to building directly in something like a full React or Svelte app, Astro gives less natural client-side statefulness by default

## How to use it

Run a build from a guide file:

```bash
npm run generate -- --input src/content/guides/aurea.md
```

Choose a specific template:

```bash
npm run generate -- --template brand-center --input src/content/guides/aurea.md
```

Run the local dev server:

```bash
npm run dev
```

## Getting started

1. Install dependencies.

```bash
npm install
```

2. Open the example guide in [aurea.md](/home/sou/Desktop/brand-guideline-gen/src/content/guides/aurea.md:1).

3. Edit the content and frontmatter.

4. Run either:

```bash
npm run dev
```

or:

```bash
npm run generate -- --input src/content/guides/aurea.md
```

## Next steps

- improve the main template until it feels like a real guideline product
- reduce hardcoded presentation assumptions in the templates
- make more of the layout driven directly by Markdown/frontmatter
- decide what belongs in content vs what belongs in Astro templates
- test whether one strong template is better than multiple weak ones
- explore a visual editor for layout and section arrangement
- explore whether Astro alone is enough or whether an editor layer should sit on top

## Exploration directions

Two likely paths:

1. Markdown-first

- keep content and most structure in the guide file
- use Astro mostly as the renderer
- easier to version and automate

2. Visual-editor-first

- keep content in Markdown or structured data
- add a visual editing layer for arranging sections and layout
- better for non-technical users, but more product complexity
