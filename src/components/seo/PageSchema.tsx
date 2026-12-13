import { home, person } from "@/resources";
import { absoluteUrl, ids } from "@/utils/seo";
import { JsonLd } from "./JsonLd";

type Crumb = { name: string; path: string };

type PageSchemaProps = {
  as?: "WebPage" | "ProfilePage" | "CollectionPage";
  path: string;
  title: string;
  description: string;
  image?: string;
  breadcrumbs?: Crumb[];
  mainEntity?: Record<string, unknown>;
};

/**
 * Structured data for top-level portfolio pages, linked via `@id` to the site-wide
 * WebSite and Person entities in SiteSchema.
 */
export function PageSchema({
  as = "WebPage",
  path,
  title,
  description,
  image,
  breadcrumbs,
  mainEntity,
}: PageSchemaProps) {
  const url = absoluteUrl(path);
  const breadcrumbId = `${url}#breadcrumb`;
  const crumbs = breadcrumbs?.length ? [{ name: home.label, path: "/" }, ...breadcrumbs] : [];

  return (
    <JsonLd
      id={`schema-page-${path === "/" ? "home" : path.replace(/^\//, "").replace(/\//g, "-")}`}
      data={{
        "@graph": [
          {
            "@type": as,
            "@id": `${url}#webpage`,
            url,
            name: title,
            description,
            inLanguage: person.locale ?? "en",
            isPartOf: { "@id": ids.website },
            about: { "@id": ids.person },
            author: { "@id": ids.person },
            ...(image
              ? {
                  primaryImageOfPage: {
                    "@type": "ImageObject",
                    url: absoluteUrl(image),
                  },
                }
              : {}),
            ...(mainEntity ? { mainEntity } : {}),
            ...(crumbs.length ? { breadcrumb: { "@id": breadcrumbId } } : {}),
          },
          ...(crumbs.length
            ? [
                {
                  "@type": "BreadcrumbList",
                  "@id": breadcrumbId,
                  itemListElement: crumbs.map((crumb, index) => ({
                    "@type": "ListItem",
                    position: index + 1,
                    name: crumb.name,
                    item: absoluteUrl(crumb.path),
                  })),
                },
              ]
            : []),
        ],
      }}
    />
  );
}
