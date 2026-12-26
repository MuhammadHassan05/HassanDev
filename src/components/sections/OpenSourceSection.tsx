/**
 * Open source section of the engineer page: a list of pull requests split by
 * hairlines, laid out like the experience list, with the date and status on
 * the right (under the title on phones).
 */
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { openSource } from "@/content/openSource";

/** Renders the open source section. */
export function OpenSourceSection() {
  const { section, contributions } = openSource;
  const titleId = "open-source-title";

  return (
    <Section id="open-source" labelledBy={titleId}>
      <SectionHeader {...section} titleId={titleId} />
      <ul className="m-0 list-none border-b border-line p-0">
        {contributions.map((item) => (
          <li key={item.link.href} className="flex flex-col gap-3 border-t border-line py-8">
            <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-8">
              <h3 className="m-0 text-[21px] font-semibold tracking-[-0.01em]">
                {item.project} · {item.title}
              </h3>
              <p className="m-0 shrink-0 text-small text-ink-2">
                {item.date} · {item.status}
              </p>
            </div>
            <p className="m-0 max-w-[65ch]">{item.detail}</p>
            <div>
              <Button href={item.link.href} newTab={item.link.newTab} variant="text">
                {item.link.label}
                <span className="sr-only">: {item.project}</span>
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
