import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/hero";
import { ButtonLink, Section } from "@/components/ui";
import { stories } from "@/data/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return stories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: stories.find((s) => s.slug === slug)?.title };
}

export default async function StoryPage({ params }: Props) {
  const { slug } = await params;
  const story = stories.find((s) => s.slug === slug);
  if (!story) notFound();

  const words = story.title.split(" ");
  const half = Math.ceil(words.length / 2);

  return (
    <>
      <Hero title={words.slice(0, half).join(" ")} accent={words.slice(half).join(" ")} intro={`${story.type}. ${story.date ?? "Date to be confirmed"}.`} photo={story.photo ?? "/photos/leaders.jpg"} />
      <Section>
        <div className="max-w-prose space-y-6 text-lg leading-relaxed">
          <p>This is a sample story, so there is no article yet. When a club sends one in, its text will appear here.</p>
          <p>A good club story says who took part, what they did, where it happened and what changed for the people involved. Add names only with permission, and photos of children only with a signed consent form.</p>
        </div>
        <div className="mt-9 flex flex-wrap gap-2.5">
          <ButtonLink href="/submit/story">Submit a story</ButtonLink>
          <ButtonLink href="/news" variant="secondary">
            All news
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
