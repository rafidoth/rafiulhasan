"use server";
import { Client } from "@notionhq/client";
import {
  BlockObjectResponse,
  PageObjectResponse,
  PartialBlockObjectResponse,
} from "@notionhq/client/build/src/api-endpoints";
const notionSecret = process.env.NOTION_TOKEN;
const notionClient = new Client({ auth: notionSecret });

export const getDatabase = async (id: string) => {
  if (!notionSecret || !id)
    throw new Error("Notion secret or database ID not found");
  const response = await notionClient.databases.retrieve({
    database_id: id,
  });
  return response;
};

export const getDatasource = async (datasource_id: string) => {
  if (!datasource_id) {
    throw new Error("Invalid datasource ID for blogs database");
  }

  const response = await notionClient.dataSources.query({
    data_source_id: datasource_id,
  });
  return response;
};

export type RawBlog = {
  pageId: string;
  title: string;
  content: (BlockObjectResponse | PartialBlockObjectResponse)[];
  createdAt?: Date;
};

export const getBlogs = async () => {
  const datasource_id = "2cd4e6e9-6505-808a-9004-000b002f077e";
  const datasource = await getDatasource(datasource_id);
  const pages = datasource.results;
  const contentPromises = pages.map(async (page) => {
    const { id } = page;
    const response = await notionClient.blocks.children.list({
      block_id: id,
      page_size: 50,
    });
    console.log("Fetched content for page", response);
    return {
      pageId: id,
      title: (page as PageObjectResponse).properties.Title.title[0]?.plain_text,
      content: response.results,
      createdAt: new Date(response.results[0]?.created_time),
    };
  });
  const resp: RawBlog[] = await Promise.all(contentPromises);
  return resp;
};
