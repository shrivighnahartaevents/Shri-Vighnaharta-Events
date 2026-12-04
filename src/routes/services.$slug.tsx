import { createFileRoute, notFound } from "@tanstack/react-router";
import { ServiceDetail } from "@/components/site/services";
import { services } from "@/data/site-config";
import { serviceImages } from "@/data/imagery";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find(({ slug }) => slug === params.slug);
    if (!service) throw notFound();
    return { slug: service.slug };
  },
  head: ({ loaderData }) => {
    const service = services.find(({ slug }) => slug === loaderData?.slug);
    return service
      ? pageHead(
          service.title,
          service.summary,
          `/services/${service.slug}`,
          serviceImages[service.imageKey].src,
        )
      : {};
  },
  component: ServiceRoute,
});

function ServiceRoute() {
  const { slug } = Route.useLoaderData();
  const service = services.find((item) => item.slug === slug)!;
  return <ServiceDetail key={slug} service={service} />;
}
