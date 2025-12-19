import { RedoIcon } from "lucide-react";

type RichText = {
  plain_text?: string;
};

export default function BulletedListItem({
  richText,
}: {
  richText?: RichText[];
}) {
  const text = (richText || []).map((r) => r.plain_text || "").join("");
  return (
    <li className="ml-6 list-none flex items-center gap-x-2">
      <span className="text-primary ">
        {" "}
        <RedoIcon />{" "}
      </span>
      <span className="text-sm md:text-base bg-primary/10 p-2 rounded-sm">
        {text}
      </span>
    </li>
  );
}
