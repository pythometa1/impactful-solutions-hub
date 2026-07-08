export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow && (
        <div
          className={`mb-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-muted-foreground ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          <span className="h-px w-8 bg-primary" />
          {eyebrow}
        </div>
      )}
      <h2 className="font-display text-4xl leading-[0.98] tracking-tight md:text-6xl">
        {title}
      </h2>
      {intro && (
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
          {intro}
        </p>
      )}
    </div>
  );
}
