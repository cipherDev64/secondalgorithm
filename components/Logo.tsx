import Image from "next/image";
import mark from "@/public/logo/mark-light.png";

// The uploaded logo, recoloured to warm white for the dark site.
export function Logo({ size = 40, priority = false }: { size?: number; priority?: boolean }) {
  return (
    <Image src={mark} alt="Second Algorithm logo" width={size} height={Math.round((size * 735) / 752)} priority={priority} />
  );
}
