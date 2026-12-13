import { baseURL, seo } from "@/resources";
import { galleryIsPublic } from "@/utils/gallerySeo";
import { isRouteEnabled } from "@/utils/routes";
import { aiSearchBots, aiTrainingBots } from "@/resources/aiCrawlers";
import type { MetadataRoute } from "next";

const disallow = ["/api/"];

type Rule = Extract<MetadataRoute.Robots["rules"], unknown[]>[number];

export default function robots(): MetadataRoute.Robots {
  const { search, training, searchBots, trainingBots } = seo.aiCrawlers;
  // API routes stay disallowed except public endpoints that are actually enabled
  const allow = [
    "/",
    "/api/og/generate",
    ...(isRouteEnabled("/blog") ? ["/api/rss"] : []),
  ];

  // A bot named in a group follows only that group, so allowed AI bots repeat the rules.
  // An empty list adds no group.
  const aiGroup = (userAgent: string[], allowed: boolean): Rule[] => {
    if (userAgent.length === 0) return [];
    return [allowed ? { userAgent, allow, disallow } : { userAgent, disallow: "/" }];
  };

  return {
    rules: [
      { userAgent: "*", allow, disallow },
      ...aiGroup(searchBots ?? aiSearchBots, search),
      ...aiGroup(trainingBots ?? aiTrainingBots, training),
    ],
    sitemap: [
      `${baseURL}/sitemap.xml`,
      ...(seo.imageSitemap && galleryIsPublic() ? [`${baseURL}/sitemap-images.xml`] : []),
    ],
  };
}
