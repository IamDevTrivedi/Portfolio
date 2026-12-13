import { baseURL, person, schema } from "@/resources";
import { Meta } from "@once-ui-system/core";
import type { Metadata } from "next";

const normalizedBaseURL = baseURL.endsWith("/") ? baseURL.slice(0, -1) : baseURL;
const locale = person.locale ?? "en";

/**
 * Stable `@id`s for the site's structured data. Every page points at the same
 * website, person and organization instead of repeating them.
 */
export const ids = {
  website: `${normalizedBaseURL}/#website`,
  person: `${normalizedBaseURL}/#person`,
  organization: `${normalizedBaseURL}/#organization`,
};

/** Who publishes the site: the person, or an organization when `schema.type` is "Organization". */
export const publisherId = schema.type === "Organization" ? ids.organization : ids.person;

export const defaultKeywords = [
  person.name,
  person.role,
  "Backend Engineering",
  "REST APIs",
  "Background Jobs",
  "LLM Systems",
  "TypeScript",
  "Go",
  "Python",
  "PostgreSQL",
  "Redis",
  "Dhirubhai Ambani University",
];

export const indexableRobots: NonNullable<Metadata["robots"]> = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

/** `/blog/post` becomes `https://site/blog/post`, `/` becomes `https://site`. */
export function absoluteUrl(path: string) {
  if (/^https?:\/\//.test(path)) return path;
  if (!path || path === "/") return normalizedBaseURL;
  return `${normalizedBaseURL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Canonical URL + `hreflang` entry in the shape `Meta.generate({ alternates })` expects. */
export function canonicalAlternates(path: string) {
  return [{ href: absoluteUrl(path), hrefLang: locale }];
}

function ogImageEntry(imagePath: string, alt: string) {
  const isDynamicOg = imagePath.startsWith("/api/og/generate");
  const isStaticOg = imagePath.startsWith("/images/og/");
  return {
    url: imagePath,
    alt,
    ...(isStaticOg ? { width: 1200, height: 630 } : isDynamicOg ? { width: 1280, height: 720 } : {}),
  };
}

function buildRobots(noindex?: boolean, nofollow?: boolean): Metadata["robots"] {
  if (noindex || nofollow) {
    return {
      index: !noindex,
      follow: !nofollow,
      googleBot: { index: !noindex, follow: !nofollow },
    };
  }
  return indexableRobots;
}

type PageMetadataProps = {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
  noindex?: boolean;
  nofollow?: boolean;
};

/**
 * Shared metadata builder for top-level pages (`/`, `/about`, `/work`, `/blog`, `/gallery`):
 * keeps canonical + `hreflang`, explicit OG dimensions, siteName, locale, and rich robots directives.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  keywords,
  noindex,
  nofollow,
}: PageMetadataProps): Metadata {
  const resolvedImage = image || `/api/og/generate?title=${encodeURIComponent(title)}`;
  const meta = Meta.generate({
    title,
    description,
    baseURL: normalizedBaseURL,
    path,
    image: resolvedImage,
    author: { name: person.name, url: absoluteUrl("/about") },
    alternates: canonicalAlternates(path),
    noindex,
    nofollow,
  });

  const canonicalUrl = absoluteUrl(path);
  return {
    ...meta,
    creator: person.name,
    keywords: keywords?.length ? keywords : defaultKeywords,
    robots: buildRobots(noindex, nofollow),
    alternates: {
      canonical: canonicalUrl,
      languages: { [locale]: canonicalUrl },
    },
    openGraph: {
      ...meta.openGraph,
      siteName: person.name,
      locale,
      url: canonicalUrl,
      images: [ogImageEntry(resolvedImage, title)],
    },
    twitter: {
      ...meta.twitter,
      images: [resolvedImage],
    },
  };
}

type ArticleMetadataProps = {
  title: string;
  description: string;
  path: string;
  image?: string;
  publishedAt: string;
  updatedAt?: string;
  tag?: string;
  keywords?: string[];
  /** Keep the page out of search results, e.g. a draft. */
  noindex?: boolean;
  nofollow?: boolean;
};

/**
 * `Meta.generate` for a post or project, plus what an article needs on top:
 * canonical + `hreflang`, `article:modified_time`, author, tags, and robots directives.
 */
export function articleMetadata({
  title,
  description,
  path,
  image,
  publishedAt,
  updatedAt,
  tag,
  keywords,
  noindex,
  nofollow,
}: ArticleMetadataProps): Metadata {
  const resolvedImage = image || `/api/og/generate?title=${encodeURIComponent(title)}`;
  const meta = Meta.generate({
    title,
    description,
    baseURL: normalizedBaseURL,
    path,
    type: "article",
    image: resolvedImage,
    publishedTime: publishedAt,
    author: { name: person.name, url: absoluteUrl("/about") },
    alternates: canonicalAlternates(path),
    noindex,
    nofollow,
  });

  const canonicalUrl = absoluteUrl(path);
  const allTags = [...new Set([...(tag ? [tag] : []), ...(keywords ?? [])])];

  return {
    ...meta,
    creator: person.name,
    keywords: allTags.length ? allTags : defaultKeywords,
    robots: buildRobots(noindex, nofollow),
    alternates: {
      canonical: canonicalUrl,
      languages: { [locale]: canonicalUrl },
    },
    openGraph: {
      ...meta.openGraph,
      siteName: person.name,
      locale,
      url: canonicalUrl,
      type: "article",
      modifiedTime: updatedAt || publishedAt,
      authors: [person.name],
      ...(allTags.length ? { tags: allTags } : {}),
      images: [ogImageEntry(resolvedImage, title)],
    },
    twitter: {
      ...meta.twitter,
      images: [resolvedImage],
    },
  };
}
