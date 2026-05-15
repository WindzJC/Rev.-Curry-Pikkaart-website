import { BookOpenText, MapPinned, Scale } from "lucide-react";

import { featuredBook, topicGridContent } from "@/content/site";

const icons = [BookOpenText, Scale, MapPinned];

export function TopicGrid() {
  return (
    <div className="grid gap-x-8 gap-y-6 md:grid-cols-3">
      {featuredBook.topics.map((topic, index) => {
        const Icon = icons[index] ?? BookOpenText;

        return (
          <div key={topic} className="border-t border-white/10 pt-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[rgba(193,149,77,0.14)] text-[var(--accent-soft)]">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-xl font-medium text-[var(--text)]">{topic}</h3>
            <p className="mt-2 text-sm leading-7 text-[var(--text-soft)]">{topicGridContent.description}</p>
          </div>
        );
      })}
    </div>
  );
}
