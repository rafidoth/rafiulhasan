import type {
  NotionParagraph,
  NotionBulleted,
  NotionCode,
  NotionBlock,
  NotionBlog,
} from "./renderer";
import type { RawBlog } from "../notion";

function mapParagraph(block: any): NotionParagraph | undefined {
  if (!block?.paragraph?.rich_text) return undefined;
  return {
    rich_text: block.paragraph.rich_text.map((r: any) => ({
      plain_text: r.plain_text,
      href: r.href,
      bold: r.annotations?.bold,
      italic: r.annotations?.italic,
      underline: r.annotations?.underline,
      code: r.annotations?.code,
    })),
  };
}

function mapBulleted(block: any): NotionBulleted | undefined {
  if (!block?.bulleted_list_item?.rich_text) return undefined;
  return {
    rich_text: block.bulleted_list_item.rich_text.map((r: any) => ({
      plain_text: r.plain_text,
      href: r.href,
      bold: r.annotations?.bold,
      italic: r.annotations?.italic,
      underline: r.annotations?.underline,
      code: r.annotations?.code,
    })),
  };
}

function mapCode(block: any): NotionCode | undefined {
  if (!block?.code?.rich_text) return undefined;
  return {
    rich_text: block.code.rich_text.map((r: any) => ({
      plain_text: r.plain_text,
    })),
    language: block.code.language,
  };
}

function mapRawBlockToNotion(block: any): NotionBlock {
  const nb: NotionBlock = {
    id: block.id,
    type: block.type as NotionBlock["type"],
  };
  if (block.type === "paragraph") nb.paragraph = mapParagraph(block);
  if (block.type === "bulleted_list_item")
    nb.bulleted_list_item = mapBulleted(block);
  if (block.type === "code") nb.code = mapCode(block);
  console.log("notion block mapped:", nb);
  return nb;
}

export function convertBlogsToRenderable(rawBlogs: RawBlog[]): NotionBlog[] {
  return rawBlogs.map((blog) => ({
    pageId: blog.pageId,
    title: blog.title,
    content: blog.content.map(mapRawBlockToNotion),
    created_time: blog.createdAt,
  }));
}
