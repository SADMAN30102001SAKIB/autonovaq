import { notFound } from "next/navigation";
import Article from "@/views/Article";
import { stories, storyBySlug } from "@/lib/stories";
import { storyMeta } from "@/lib/meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return storyMeta("bn", slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = storyBySlug[slug];
  if (!story) notFound();
  return <Article story={story} lang="bn" />;
}
