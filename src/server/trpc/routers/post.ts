import { router, publicProcedure } from "../trpc";
import { z } from "zod";
import { posts } from "../../db/schema";
import { eq } from "drizzle-orm";
import slugify from "@/app/utils/slugify";

export const postRouter = router({
  // Read all posts
  getAll: publicProcedure.query(async ({ ctx }) => {
    return await ctx.db.select().from(posts);
  }),

  // Read single post by slug
  getBySlug: publicProcedure.input(z.string()).query(async ({ ctx, input }) => {
    const result = await ctx.db.select().from(posts).where(eq(posts.slug, input));
    return result[0] || null;
  }),

  // Create
  create: publicProcedure.input(
    z.object({
      title: z.string().min(3),
      content: z.string().min(10),
      published: z.boolean().optional(),
    })
  ).mutation(async ({ ctx, input }) => {
    const slug = slugify(input.title);
    await ctx.db.insert(posts).values({ ...input, slug });
    return { success: true };
  }),

  // Update
  update: publicProcedure.input(
    z.object({
      id: z.number(),
      title: z.string(),
      content: z.string(),
    })
  ).mutation(async ({ ctx, input }) => {
    const slug = slugify(input.title);
    await ctx.db
      .update(posts)
      .set({ title: input.title, content: input.content, slug, updatedAt: new Date() })
      .where(eq(posts.id, input.id));
    return { success: true };
  }),

  // Delete
  delete: publicProcedure.input(z.number()).mutation(async ({ ctx, input }) => {
    await ctx.db.delete(posts).where(eq(posts.id, input));
    return { success: true };
  }),
});
