import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { db } from "@/server/db";
import { tasks } from "@/server/db/schema";
import { eq, desc } from "drizzle-orm";

export const taskRouter = createTRPCRouter({
  createTask: publicProcedure
    .input(z.object({
      title: z.string(),
      description: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      try {
        const [newTask] = await db.insert(tasks).values(input).returning();
        return newTask;
      } catch (error) {
        console.error('Error creating task:', error);
        throw new Error('Failed to create task. Check server logs for details.');
      }
    }),

  getTasks: publicProcedure
    .input(z.object({
      status: z.enum(["pending", "in-progress", "completed"]).optional(),
      page: z.number().optional(),
      limit: z.number().optional(),
    }).optional())
    .query(async ({ input }) => {
      const limit = input?.limit ?? 10;
      const offset = ((input?.page ?? 1) - 1) * limit;

      const whereClause = input?.status ? eq(tasks.status, input.status) : undefined;

      const result = await db
        .select()
        .from(tasks)
        .where(whereClause)
        .limit(limit)
        .offset(offset)
        .orderBy(desc(tasks.createdAt)); ;

      return result;
    }),

  updateTask: publicProcedure
    .input(z.object({
      id: z.string().uuid(),
      status: z.enum(["pending", "in-progress", "completed"]),
    }))
    .mutation(async ({ input }) => {
      const result = await db
        .update(tasks)
        .set({ status: input.status })
        .where(eq(tasks.id, input.id))
        .returning();
      return result[0];
    }),

  deleteTask: publicProcedure
    .input(z.object({ id: z.string().uuid() }))
    .mutation(async ({ input }) => {
      await db.delete(tasks).where(eq(tasks.id, input.id));
      return { success: true };
    }),
});