import { properties } from "../../data/properties";
import PropertyDetail from "./PropertyDetail";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

type Params = Promise<{ id: string }>;

export async function generateStaticParams() {
  return properties.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { id } = await params;
  const property = properties.find((p) => p.id === id);
  if (!property) return { title: "Property Not Found" };
  return {
    title: `${property.title} — LUXE`,
    description: property.description,
  };
}

export default async function Page({ params }: { params: Params }) {
  const { id } = await params;
  const property = properties.find((p) => p.id === id);
  if (!property) notFound();
  return <PropertyDetail property={property} />;
}
