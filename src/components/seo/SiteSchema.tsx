import { about, baseURL, home, person, sameAs, schema, social } from "@/resources";
import { absoluteUrl, ids, publisherId } from "@/utils/seo";
import { JsonLd } from "./JsonLd";

/**
 * The site's entities, rendered once in the layout: the website, the person
 * behind it and, when `schema.type` is "Organization", the organization.
 * Pages refer to them by `@id` instead of repeating them.
 */
export function SiteSchema() {
  const socialUrls = social
    .map((item) => item.link)
    .filter((link) => /^https?:\/\//i.test(link));
  const codingUrls = about.codingProfiles?.display
    ? about.codingProfiles.profiles.map((profile) => profile.link).filter(Boolean)
    : [];
  const legacySameAs = Object.values(sameAs).filter(Boolean);
  const profiles = [...new Set([...socialUrls, ...codingUrls, ...legacySameAs])];

  const alumniOf = about.studies.display
    ? about.studies.institutions.map((institution) => ({
        "@type": "CollegeOrUniversity",
        name: institution.name,
      }))
    : [];

  const knowsAbout = about.technical.display
    ? [
        ...new Set(
          about.technical.skills.flatMap((skill) => [
            skill.title,
            ...(skill.tags?.map((tag) => tag.name) ?? []),
          ]),
        ),
      ]
    : [];

  const isOrganization = schema.type === "Organization";
  const rootUrl = absoluteUrl("/");

  return (
    <JsonLd
      id="schema-site"
      data={{
        "@graph": [
          {
            "@type": "WebSite",
            "@id": ids.website,
            url: rootUrl,
            name: schema.name,
            description: schema.description || home.description,
            inLanguage: person.locale ?? "en",
            publisher: { "@id": publisherId },
          },
          {
            "@type": "Person",
            "@id": ids.person,
            name: person.name,
            jobTitle: person.role,
            description: about.description,
            url: rootUrl,
            image: absoluteUrl(person.avatar),
            ...(!isOrganization && schema.email ? { email: schema.email } : {}),
            ...(!isOrganization && profiles.length ? { sameAs: profiles } : {}),
            ...(!isOrganization && alumniOf.length ? { alumniOf } : {}),
            ...(!isOrganization && knowsAbout.length ? { knowsAbout } : {}),
          },
          ...(isOrganization
            ? [
                {
                  "@type": "Organization",
                  "@id": ids.organization,
                  name: schema.name,
                  url: rootUrl,
                  description: schema.description,
                  ...(schema.logo ? { logo: absoluteUrl(schema.logo) } : {}),
                  ...(schema.email ? { email: schema.email } : {}),
                  ...(profiles.length ? { sameAs: profiles } : {}),
                },
              ]
            : []),
        ],
      }}
    />
  );
}
