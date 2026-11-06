import SplitText from "./reactbits/SplitText";
import ShinyText from "./reactbits/ShinyText";

type Props = {
  eyebrow: string;
  title: string;
  index?: string;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  index,
  align = "left",
  className = "",
}: Props) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "text-center" : ""} ${className}`}>
      <div
        className={`mb-5 flex items-center gap-3 ${centered ? "justify-center" : ""}`}
      >
        {index && (
          <span className="font-display text-xs font-semibold text-brand">
            ({index})
          </span>
        )}
        <span className="h-px w-10 bg-gradient-to-r from-brand to-brand-2" />
        <ShinyText
          text={eyebrow}
          className="text-xs font-semibold uppercase tracking-[0.3em]"
        />
      </div>
      <SplitText
        tag="h2"
        text={title}
        splitType="words, chars"
        mask="lines"
        stagger={0.025}
        duration={1.1}
        className="font-display text-5xl font-bold leading-[0.95] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
      />
    </div>
  );
}
