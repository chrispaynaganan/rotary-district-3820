import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/hero";
import { PreviewForm } from "@/components/preview-form";
import { Section } from "@/components/ui";
import { forms } from "@/data/forms";

type Props = { params: Promise<{ form: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(forms).map((form) => ({ form }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const form = forms[(await params).form];
  return { title: form && `${form.title} ${form.accent}` };
}

export default async function SubmitPage({ params }: Props) {
  const form = forms[(await params).form];
  if (!form) notFound();
  return (
    <>
      <Hero title={form.title} accent={form.accent} intro={form.intro} photo="/photos/volunteers.jpg" />
      <Section>
        <div className="max-w-220">
          <PreviewForm fields={form.fields} button={form.button} />
        </div>
      </Section>
    </>
  );
}
