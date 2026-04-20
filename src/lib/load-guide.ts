import { getCollection, render } from "astro:content";
import path from "node:path";

const DEFAULT_TEMPLATE = "brand-center";
const CONTENT_BASE = path.resolve("src/content/guides");

function inputToCandidateIds(input?: string) {
  if (!input) {
    return [];
  }

  const source = input;
  const absolute = path.resolve(source);
  const relativeToContent = path.relative(CONTENT_BASE, absolute);
  const normalizedRelative = relativeToContent.split(path.sep).join("/");
  const fileName = path.basename(source);
  const fileStem = fileName.replace(/\.(md|mdx)$/i, "");

  return [
    normalizedRelative,
    normalizedRelative.replace(/\.(md|mdx)$/i, ""),
    fileName,
    fileStem
  ].filter((value, index, array) => value && !value.startsWith("..") && array.indexOf(value) === index);
}

function resolveEntry(entries: Awaited<ReturnType<typeof getCollection>>, input?: string) {
  const candidateIds = inputToCandidateIds(input);

  for (const candidateId of candidateIds) {
    const match =
      entries.find((item) => item.id === candidateId) ??
      entries.find((item) => item.id === `${candidateId}.md`) ??
      entries.find((item) => item.id.endsWith(`/${candidateId}`)) ??
      entries.find((item) => item.id.endsWith(`/${candidateId}.md`));

    if (match) {
      return match;
    }
  }

  return undefined;
}

function normalizeItems<T>(items?: T[]) {
  return Array.isArray(items) ? items.filter(Boolean) : [];
}

export async function loadGuide() {
  const input = process.env.BRAND_GUIDE_INPUT;

  if (!input) {
    throw new Error("BRAND_GUIDE_INPUT is required.");
  }

  const entries = await getCollection("guides");
  const entry = resolveEntry(entries, input);

  if (!entry) {
    throw new Error(`Guide file "${input}" was not found in src/content/guides.`);
  }

  const { Content } = await render(entry);
  const data = entry.data;

  return {
    guide: {
      sourceFile: input,
      template: process.env.BRAND_GUIDE_TEMPLATE || data.template || DEFAULT_TEMPLATE,
      brand: {
        name: data.brand.name,
        shortName: data.brand.shortName ?? data.brand.name,
        tagline: data.brand.tagline ?? "",
        description: data.brand.description ?? "",
        logo: data.brand.logo ?? "",
        updated: data.brand.updated ?? ""
      },
      theme: {
        colors: {
          primary: data.theme.colors.primary,
          secondary: data.theme.colors.secondary,
          accent: data.theme.colors.accent,
          surface: data.theme.colors.surface ?? "#111111",
          background: data.theme.colors.background ?? "#0A0A0A",
          text: data.theme.colors.text ?? "#F7F3EC",
          muted: data.theme.colors.muted ?? "#C8BFB5"
        },
        typography: {
          display: data.theme.typography.display,
          body: data.theme.typography.body
        },
        layout: {
          maxWidth: data.theme.layout.maxWidth ?? "1240px",
          radius: data.theme.layout.radius ?? 28,
          sectionSpacing: data.theme.layout.sectionSpacing ?? 104
        }
      },
      sections: normalizeItems(data.sections).map((section, index) => ({
        id: section.id || `section-${index + 1}`,
        type: section.type || "rich-text",
        eyebrow: section.eyebrow ?? "",
        title: section.title,
        description: section.description ?? "",
        items: normalizeItems(section.items),
        palette: normalizeItems(section.palette),
        styles: normalizeItems(section.styles),
        callouts: normalizeItems(section.callouts),
        dos: normalizeItems(section.dos),
        donts: normalizeItems(section.donts)
      }))
    },
    IntroContent: Content
  };
}
