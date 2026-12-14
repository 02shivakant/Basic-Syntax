import type { ReactNode } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export type FaqItem = { question: string; answer: ReactNode };

type FaqAccordionProps = {
  items: FaqItem[];
  numbered?: boolean;
  /** e.g. "item-0" to open the first item */
  defaultOpen?: string;
  className?: string;
};

export function FaqAccordion({ items, numbered = false, defaultOpen, className }: FaqAccordionProps) {
  return (
    <Accordion defaultValue={defaultOpen ? [defaultOpen] : []} className={cn("w-full gap-3", className)}>
      {items.map((item, i) => (
        <AccordionItem
          key={item.question}
          value={`item-${i}`}
          className="glass rounded-2xl border px-5 transition-colors last:border-b data-[open]:border-brand-cyan/40 has-[[data-panel-open]]:border-brand-cyan/40"
        >
          <AccordionTrigger className="py-5 text-left font-heading text-base font-semibold hover:no-underline">
            <span className="flex items-baseline gap-3">
              {numbered && <span className="font-mono text-xs text-brand-cyan">{String(i + 1).padStart(2, "0")}</span>}
              {item.question}
            </span>
          </AccordionTrigger>
          <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}