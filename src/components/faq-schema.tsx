import { FaqList } from "@/components/faq-list";

type TextFaqs = readonly { question: string; answer: string }[];

/** Only pages without an existing FAQPage in their graph opt in. */
export function FaqJsonLd({ items }: { items: TextFaqs }) {
  if (!items.length) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}

export function FaqListWithSchema({ items, className }: { items: TextFaqs; className?: string }) {
  return (
    <>
      <FaqList items={items} className={className} />
      <FaqJsonLd items={items} />
    </>
  );
}
