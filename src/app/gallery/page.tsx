import GalleryView from "@/components/gallery/GalleryView";
import { gallery, seo } from "@/resources";
import { galleryIsPublic, galleryStructuredData, jsonLd } from "@/utils/gallerySeo";
import { getImageDimensions } from "@/utils/imageDimensions";
import { Flex } from "@once-ui-system/core";
import { notFound } from "next/navigation";
import { isRouteEnabled } from "@/utils/routes";
import { pageMetadata } from "@/utils/seo";
import { PageSchema } from "@/components/seo";

export async function generateMetadata() {
  return pageMetadata({
    title: gallery.title,
    description: gallery.description,
    path: gallery.path,
    image: gallery.image,
  });
}

export default async function Gallery() {
  if (!isRouteEnabled("/gallery")) notFound();

  const structuredData =
    seo.galleryStructuredData && galleryIsPublic() ? await galleryStructuredData() : null;
  // Read from the files at build time, so photos lay out and open at their real proportions
  const dimensions = await getImageDimensions(gallery.images.map((image) => image.src));

  return (
    <Flex maxWidth="l">
      {structuredData && (
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD, escaped by jsonLd()
          dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }}
        />
      )}
      <PageSchema
        as="CollectionPage"
        path={gallery.path}
        title={gallery.title}
        description={gallery.description}
        image={gallery.image}
        breadcrumbs={[{ name: gallery.label, path: gallery.path }]}
      />
      <GalleryView dimensions={dimensions} />
    </Flex>
  );
}
