type Props = {
  text: string;
  className?: string;
  speed?: number;
};

/**
 * React Bits — ShinyText. A light sweep glides across the text.
 */
export default function ShinyText({ text, className = "", speed = 3 }: Props) {
  return (
    <span
      className={`shiny-text ${className}`}
      style={{ animationDuration: `${speed}s` }}
    >
      {text}
    </span>
  );
}
