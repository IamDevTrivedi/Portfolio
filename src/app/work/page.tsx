import { Column, Heading } from "@once-ui-system/core";
import { notFound } from "next/navigation";
import { isRouteEnabled } from "@/utils/routes";
import { work } from "@/resources";
import { absoluteUrl, pageMetadata } from "@/utils/seo";
import { getSortedPosts } from "@/utils/utils";
import { getProjectCover } from "@/utils/projects";
import { PageSchema } from "@/components/seo";
import { Projects } from "@/components/work/Projects";

export async function generateMetadata() {
  return pageMetadata({
    title: work.title,
    description: work.description,
    path: work.path,
    image: work.image,
  });
}

export default function Work() {
  if (!isRouteEnabled("/work")) notFound();

  const projects = getSortedPosts(["src", "app", "work", "projects"]);

  return (
    <Column maxWidth="m" paddingTop="24">
      <PageSchema
        as="CollectionPage"
        path={work.path}
        title={work.title}
        description={work.description}
        image={work.image}
        breadcrumbs={[{ name: work.label, path: work.path }]}
        mainEntity={{
          "@type": "ItemList",
          itemListElement: projects.map((project, index) => {
            const cover = project.metadata.image || getProjectCover(project.metadata.images);
            return {
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "CreativeWork",
                name: project.metadata.title,
                url: absoluteUrl(`${work.path}/${project.slug}`),
                description: project.metadata.summary,
                ...(cover ? { image: absoluteUrl(cover) } : {}),
              },
            };
          }),
        }}
      />
      <Heading marginBottom="l" textVariant="heading-strong-xl" align="center">
        {work.title}
      </Heading>
      <Projects />
    </Column>
  );
}
