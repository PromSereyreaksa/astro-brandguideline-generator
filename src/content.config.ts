import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const guideSection = z.object({
  id: z.string(),
  type: z.string(),
  eyebrow: z.string().optional(),
  title: z.string(),
  description: z.string().optional(),
  items: z
    .array(
      z.object({
        title: z.string(),
        body: z.string(),
        tone: z.string().optional()
      })
    )
    .optional(),
  palette: z
    .array(
      z.object({
        name: z.string(),
        value: z.string(),
        usage: z.string(),
        hex: z.string().optional(),
        rgb: z.string().optional(),
        cmyk: z.string().optional()
      })
    )
    .optional(),
  styles: z
    .array(
      z.object({
        name: z.string(),
        font: z.string(),
        sample: z.string(),
        usage: z.string()
      })
    )
    .optional(),
  callouts: z.array(z.string()).optional(),
  dos: z.array(z.string()).optional(),
  donts: z.array(z.string()).optional()
});

const guides = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/guides" }),
  schema: z.object({
    brand: z.object({
      name: z.string(),
      shortName: z.string().optional(),
      tagline: z.string().optional(),
      description: z.string().optional(),
      logo: z.string().optional(),
      updated: z.string().optional()
    }),
    theme: z.object({
      colors: z.object({
        primary: z.string(),
        secondary: z.string(),
        accent: z.string(),
        surface: z.string().optional(),
        background: z.string().optional(),
        text: z.string().optional(),
        muted: z.string().optional()
      }),
      typography: z.object({
        display: z.string(),
        body: z.string()
      }),
      layout: z.object({
        maxWidth: z.string().optional(),
        radius: z.number().optional(),
        sectionSpacing: z.number().optional()
      })
    }),
    template: z.string().optional(),
    sections: z.array(guideSection)
  })
});

export const collections = { guides };
