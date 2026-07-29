import { PhoneCall } from "lucide-react";

export function BrandMark({
  size = "md",
  light = false,
}: {
  size?: "sm" | "md" | "lg";
  light?: boolean;
}) {
  const sizes = {
    sm: { icon: 16, text: "text-lg", gap: "gap-2" },
    md: { icon: 20, text: "text-xl", gap: "gap-2.5" },
    lg: { icon: 28, text: "text-3xl md:text-4xl", gap: "gap-3" },
  }[size];

  return (
    <div className={`inline-flex items-center ${sizes.gap}`}>
      <span
        className={`grid place-items-center rounded-2xl ${
          light ? "bg-white/15 text-white" : "bg-teal text-white"
        }`}
        style={{ width: sizes.icon + 18, height: sizes.icon + 18 }}
      >
        <PhoneCall size={sizes.icon} strokeWidth={2.2} />
      </span>
      <span
        className={`font-display font-bold tracking-tight ${sizes.text} ${
          light ? "text-white" : "text-ink"
        }`}
      >
        EchoLine
      </span>
    </div>
  );
}
