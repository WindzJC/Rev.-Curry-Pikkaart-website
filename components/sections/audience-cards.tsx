import { audienceSectionContent } from "@/content/site";

import { Section } from "../ui/section";

export function AudienceCards() {
  return (
    <Section
      eyebrow={audienceSectionContent.eyebrow}
      title={audienceSectionContent.title}
      body={audienceSectionContent.body}
    >
      <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
        {audienceSectionContent.cards.map((item) => (
          <div key={item.title} className="border-t border-white/10 pt-4">
            <h3 className="text-xl font-medium text-[var(--text)]">{item.title}</h3>
            <p className="mt-2 max-w-xl text-sm leading-7 text-[var(--text-soft)]">{item.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
