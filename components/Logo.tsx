import Image from "next/image";
import mark from "@/public/logo/mark-dark.png";

// The uploaded logo, recoloured to ink for the light site.
export function Logo({ size = 40, priority = false, className }: { size?: number; priority?: boolean; className?: string }) {
  return (
    <Image src={mark} alt="Second Algorithm logo" width={size} height={Math.round((size * 735) / 752)} priority={priority} className={className} />
  );
}
