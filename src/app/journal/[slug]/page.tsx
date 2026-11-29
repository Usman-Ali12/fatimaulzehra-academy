import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaSection, PageHeader, Section } from "@/components/Sections";
import { JsonLd } from "@/components/JsonLd";
import { formatDate, getPost, getPosts } from "@/lib/journal";
import { articleSchema, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/journal/${post.slug}`,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.updated ?? post.date,
  });
}

export default async function Post({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd data={articleSchema(post)} />
      <PageHeader
        crumbs={[
          { name: "Journal", path: "/journal" },
          { name: post.title, path: `/journal/${post.slug}` },
        ]}
        eyebrow={`${formatDate(post.date)} · ${post.minutes} MIN READ`}
        title={post.title}
        lede={post.description}
      />
      <Section>
        <article className="prose-q text-ink-soft" dangerouslySetInnerHTML={{ __html: post.html }} />
      </Section>
      <CtaSection />
    </>
  );
}
