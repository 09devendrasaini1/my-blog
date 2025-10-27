import { router, publicProcedure } from "../trpc";
import { z } from "zod";
import { categories } from "../../db/schema";
import { eq } from "drizzle-orm";
import slugify from "@/app/utils/slugify";

export const categoryRouter = router({
  getAll: publicProcedure.query(async ({ ctx }) => {
    return await ctx.db.select().from(categories);
  }),

  create: publicProcedure.input(
    z.object({
      name: z.string().min(2),
      description: z.string().optional(),
    })
  ).mutation(async ({ ctx, input }) => {
    const slug = slugify(input.name);
    await ctx.db.insert(categories).values({ ...input, slug });
    return { success: true };
  }),

  update: publicProcedure.input(
    z.object({
      id: z.number(),
      name: z.string(),
      description: z.string().optional(),
    })
  ).mutation(async ({ ctx, input }) => {
    const slug = slugify(input.name);
    await ctx.db
      .update(categories)
      .set({ name: input.name, description: input.description, slug })
      .where(eq(categories.id, input.id));
    return { success: true };
  }),

  delete: publicProcedure.input(z.number()).mutation(async ({ ctx, input }) => {
    await ctx.db.delete(categories).where(eq(categories.id, input));
    return { success: true };
  }),
});
