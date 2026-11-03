import Image from "next/image";
import inkMark from "@/public/logo/mark-ink.png";
import lightMark from "@/public/logo/mark-light.png";

// The uploaded logo, recoloured to ink for light mode and warm white for dark mode.
export function Logo({ size = 40, priority = false }: { size?: number; priority?: boolean }) {
  const common = { width: size, height: Math.round((size * 735) / 752), priority };
  return (
    <>
      <Image src={inkMark} alt="Second Algorithm logo" {...common} className="block dark:hidden" />
      <Image src={lightMark} alt="Second Algorithm logo" {...common} className="hidden dark:block" />
    </>
  );
}
