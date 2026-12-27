import type { ReactNode } from "react";
import { HStack } from "@astryxdesign/core/Stack";
import { Reveal, SplitHeading } from "./Motion";

// Small speech bubble that names a section.
export function Tag({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`bubble shadow-soft ${className}`}>
      <span aria-hidden="true" className="size-1.5 rounded-full bg-vermilion" />
      {children}
    </p>
  );
}

// Every homepage section opens the same way: bubble, big heading, and a short line with an optional
// action beside it on wide screens or below it on phones.
export function SectionHead({
  id,
  eyebrow,
  lines,
  text,
  children,
}: {
  id: string;
  eyebrow: string;
  lines: string[];
  text?: string;
  children?: ReactNode;
}) {
  return (
    <header className="grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end">
      <hgroup className={text || children ? "lg:col-span-8" : "lg:col-span-12"}>
        <Tag>{eyebrow}</Tag>
        <SplitHeading id={id} text={lines} className="t-lg mt-6" />
      </hgroup>
      {(text || children) && (
        <Reveal delay={0.08} className="flex flex-col items-start gap-5 lg:col-span-4">
          {text && <p className="max-w-md text-lg leading-relaxed text-soft">{text}</p>}
          {children && <HStack gap={2} align="center">{children}</HStack>}
        </Reveal>
      )}
    </header>
  );
}
