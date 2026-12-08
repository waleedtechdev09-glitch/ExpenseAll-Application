import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SubFeaturePage from "@/components/features/SubFeaturePage";
import JsonLd from "@/components/JsonLd";
import { getSubFeatures } from "@/lib/subfeatures";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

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

  const faqs = page.faqs
    .filter((f) => f.question.trim() && f.answer.trim())
    .map((f) => ({ question: f.question, answer: f.answer }));

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Features", path: "/features" },
            { name: page.label, path: `/features/${page.slug}` },
          ]),
          ...(faqs.length ? [faqSchema(faqs)] : []),
        ]}
      />
      <SubFeaturePage page={page} hero={hero} />
    </>
  );
}
