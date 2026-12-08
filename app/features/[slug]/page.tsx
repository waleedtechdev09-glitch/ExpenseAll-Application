import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SubFeaturePage from "@/components/features/SubFeaturePage";
import { getSubFeatures } from "@/lib/subfeatures";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { items } = await getSubFeatures();
  const page = items.find((item) => item.slug === slug);
  if (!page) return { title: "Feature not found | ExpenseAll" };
  return { title: page.metaTitle, description: page.metaDescription };
}

export default async function SubFeatureRoute({ params }: Props) {
  const { slug } = await params;
  const { items, hero } = await getSubFeatures();
  const page = items.find((item) => item.slug === slug);
  if (!page) notFound();

  return <SubFeaturePage page={page} hero={hero} />;
}
