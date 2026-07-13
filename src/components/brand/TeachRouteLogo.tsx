import Image from "next/image";
import Link from "next/link";

type TeachRouteLogoProps = {
  variant?: "wordmark" | "icon";
  className?: string;
};

export function TeachRouteLogo({ variant = "wordmark", className }: TeachRouteLogoProps) {
  const isIcon = variant === "icon";
  const src = isIcon ? "/brand/teachroute-icon.svg" : "/brand/teachroute-logo.svg";

  return (
    <Link className={`brand-logo ${isIcon ? "brand-logo--icon" : "brand-logo--wordmark"} ${className ?? ""}`} href="/" aria-label="TeachRoute home">
      <Image src={src} alt="TeachRoute" width={isIcon ? 56 : 220} height={isIcon ? 56 : 56} priority />
    </Link>
  );
}
