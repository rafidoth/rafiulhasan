import React from "react";
import Paragraph from "@/components/micro-ui/Paragraph";
import BulletedListItem from "@/components/micro-ui/BulletedListItem";
import CodeBlock from "@/components/micro-ui/CodeBlock";

export type RawNotionRichText = { plain_text?: string };
export type RawParagraph = { rich_text: RawNotionRichText[] };
export type RawBulleted = { rich_text: RawNotionRichText[] };
export type RawCode = { rich_text: RawNotionRichText[]; language?: string };

export type RawNotionBlock = {
  id: string;
  type: "paragraph" | "bulleted_list_item" | "code";
  paragraph?: RawParagraph;
  bulleted_list_item?: RawBulleted;
  code?: RawCode;
};

export type RawNotionBlog = {
  pageId: string;
  title: string;
  content: RawNotionBlock[];
};

// Minimal Notion block types we care about
export type NotionRichText = {
  plain_text?: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  code?: boolean;
  href?: string | null;
};
export type NotionParagraph = { rich_text?: NotionRichText[] };
export type NotionBulleted = { rich_text?: NotionRichText[] };
export type NotionCode = { rich_text?: NotionRichText[]; language?: string };

export type NotionBlock = {
  id: string;
  type: "paragraph" | "bulleted_list_item" | "code";
  paragraph?: NotionParagraph;
  bulleted_list_item?: NotionBulleted;
  code?: NotionCode;
};
export type NotionBlog = {
  pageId: string;
  title: string;
  content: NotionBlock[];
  created_time?: Date;
};

function renderParagraph(block: NotionBlock) {
  const rich = block.paragraph?.rich_text;
  return React.createElement(Paragraph, {
    richText: rich,
  });
}

function renderBulleted(block: NotionBlock) {
  const rich = block.bulleted_list_item?.rich_text;
  return React.createElement(BulletedListItem, { richText: rich });
}

function renderCode(block: NotionBlock) {
  const codeText = (block.code?.rich_text || [])
    .map((r) => r.plain_text || "")
    .join("");
  return React.createElement(CodeBlock, {
    code: codeText,
    language: block.code?.language,
  });
}

export function renderBlogBlock(block: NotionBlock): React.ReactNode {
  switch (block.type) {
    case "paragraph":
      return renderParagraph(block);
    case "bulleted_list_item":
      return renderBulleted(block);
    case "code":
      return renderCode(block);
    default:
      return null;
  }
}

export function renderBlogBlocks(blocks: NotionBlock[]): React.ReactNode[] {
  return blocks.map((b) =>
    React.createElement(
      "div",
      { key: b.id, className: "my-3" },
      renderBlogBlock(b),
    ),
  );
}
