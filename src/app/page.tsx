import { Column } from "@once-ui-system/core";
import { notFound } from "next/navigation";
import { isRouteEnabled } from "@/utils/routes";
import { home } from "@/resources";
import { pageMetadata } from "@/utils/seo";
import { PageSchema } from "@/components/seo";
import { HomeSections } from "@/components/sections/HomeSections";

export async function generateMetadata() {
  return pageMetadata({
    title: home.title,
    description: home.description,
    path: home.path,
    image: home.image,
  });
}

export default function Home() {
  if (!isRouteEnabled("/")) notFound();

  return (
    <Column maxWidth="m" gap="80" paddingY="12" horizontal="center" s={{ gap: "64" }}>
      <PageSchema
        as="WebPage"
        path={home.path}
        title={home.title}
        description={home.description}
        image={home.image}
      />
      <HomeSections />
    </Column>
  );
}
