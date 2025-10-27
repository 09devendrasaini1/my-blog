import { initTRPC } from "@trpc/server";
import { ZodError } from "zod";
import { Context } from "./context";

const t = initTRPC.context<Context>().create({
  errorFormatter({ shape, error }) {
    return {
      ...shape,
      message: error instanceof ZodError ? "Validation failed" : shape.message,
    };
  },
});

export const router = t.router;
export const publicProcedure = t.procedure;
