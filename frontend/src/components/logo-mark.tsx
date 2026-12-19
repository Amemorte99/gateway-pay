import Image from "next/image";

export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/antavy-icon.png"
      alt="ANTAVY"
      width={480}
      height={415}
      className={className}
      priority
    />
  );
}
