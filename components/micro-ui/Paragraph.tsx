import { NotionRichText } from "@/lib/notionToReact/renderer";

export default function Paragraph({
  richText,
}: {
  richText?: NotionRichText[];
}) {
  const pieces = (richText || []).map((rt, idx) => {
    const content = rt.plain_text ?? "";
    console.log("rt:", rt);

    const emphasisClasses = [
      rt.bold ? "font-semibold" : "",
      rt.italic ? "italic" : "",
      rt.underline ? "underline underline-offset-4" : "",
    ]
      .filter(Boolean)
      .join(" ");
    console.log("emphasisClasses:", emphasisClasses);

    if (rt.code) {
      return (
        <code
          key={idx}
          className={`rounded bg-muted px-1 py-0.5 font-mono text-[0.8em] ${emphasisClasses}`}
        >
          {content}
        </code>
      );
    }

    if (rt.href) {
      return (
        <a
          key={idx}
          href={rt.href}
          className={`text-primary hover:underline underline-offset-4 ${emphasisClasses}`}
          target="_blank"
          rel="noreferrer noopener"
        >
          {content}
        </a>
      );
    }

    return (
      <span key={idx} className={emphasisClasses}>
        {content}
      </span>
    );
  });

  return <p>{pieces}</p>;
}
