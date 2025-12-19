"use client";
import React from "react";
import { useEffect } from "react";
import { getBlogs } from "@/lib/notion";
import { convertBlogsToRenderable } from "@/lib/notionToReact/convertToNotionBlock";
import { NotionBlog } from "@/lib/notionToReact/renderer";
import Image from "next/image";
import { renderBlogBlocks } from "@/lib/notionToReact/renderer";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { ArrowLeft, X } from "lucide-react";

import { Button } from "@/components/ui/button";
function BlogIndex({ blogs }: { blogs: NotionBlog[] }) {
  const [selectedBlog, setSelectedBlog] = React.useState<NotionBlog | null>(
    blogs[0] || null,
  );
  const [query, setQuery] = React.useState("");
  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return blogs;
    return blogs.filter((b) => (b.title || "").toLowerCase().includes(q));
  }, [blogs, query]);

  return (
    <div className="min-h-screen flex  justify-center p-8 gap-x-4">
      <Button
        variant={"outline"}
        size={"sm"}
        className="absolute top-4 left-8"
        onClick={() => window.history.back()}
      >
        <ArrowLeft /> Back
      </Button>
      <div className="max-w-xl select-none">
        <div className="flex justify-between items-center my-8 space-x-4">
          <Image
            src="/subject.png"
            alt="Profile Picture"
            width={200}
            height={200}
            className="rounded-full  object-cover w-16 h-16 border-primary border-2"
          />
          <div>
            <span className="bg-stone-800/50 text-zinc-300 px-4 py-2 rounded-md block font-semibold">
              Hi, Thanks for stopping by, Let me know your feedback about my
              writings.
            </span>
          </div>
        </div>
        <div className="mb-4">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title..."
            aria-label="Search blogs"
            className="w-full rounded-md bg-stone-800/50 border border-stone-700 px-3 py-2 text-zinc-200 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        {filtered.length === 0 ? (
          <div className="text-sm text-zinc-400">No matching blogs.</div>
        ) : (
          <ul>
            {filtered.map((blog, idx) => (
              <li key={blog.pageId}>
                <div
                  className={cn(
                    "cursor-pointer flex justify-between items-center py-1 px-2 rounded-sm font-semibold hover:bg-stone-900 hover:text-xl hover:my-2",
                    selectedBlog?.pageId === blog.pageId
                      ? "bg-stone-900  text-rose-500"
                      : "text-zinc-300",
                  )}
                  onClick={() => setSelectedBlog(blog)}
                >
                  <span className="flex space-x-2">
                    <span>{idx + 1}.</span>
                    <span>{blog.title}</span>
                  </span>
                  <span>
                    {blog.created_time &&
                      format(blog.created_time, "d MMMM, yyyy")}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
      {selectedBlog && (
        <BlogSidebarReadingPane
          blog={selectedBlog}
          unselect={() => setSelectedBlog(null)}
        />
      )}
    </div>
  );
}

function BlogSidebarReadingPane({
  blog,
  unselect,
}: {
  blog: NotionBlog;
  unselect: () => void;
}) {
  console.log("Selected blog:", blog);
  return (
    <div className="relative w-full min-h-screen bg-stone-900/50 rounded-md p-8 selection:bg-primary selection:text-white">
      <span
        className="cursor-pointer absolute top-8 right-8 text-zinc-400 hover:text-white"
        onClick={unselect}
      >
        <X />
      </span>
      <div className="w-full text-2xl font-semibold flex justify-start my-4">
        {blog.title}
      </div>
      <div>{renderBlogBlocks(blog.content)}</div>
    </div>
  );
}

function BlogsPage() {
  const [content, setContent] = React.useState<NotionBlog[]>([]);
  console.log(content);
  useEffect(() => {
    const fn = async () => {
      const raw_blogs_from_notion = await getBlogs();
      console.log("raw blogs from notion:", raw_blogs_from_notion);
      const renderables = convertBlogsToRenderable(raw_blogs_from_notion);
      console.log("renderables:", renderables);
      setContent(renderables);
    };
    fn();
  }, []);

  return <BlogIndex blogs={content} />;
}
export default BlogsPage;
