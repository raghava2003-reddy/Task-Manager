import { pgTable, text, uuid, timestamp, pgEnum } from "drizzle-orm/pg-core";

export const taskStatusEnum = pgEnum('status', ['pending', 'in-progress', 'completed']);

export const tasks = pgTable('tasks', {
  id: uuid('id').primaryKey().defaultRandom(),
  title: text('title').notNull(),
  description: text('description'),
  status: taskStatusEnum('status').notNull().default('pending'),
  createdAt: timestamp('created_at').defaultNow(),
});
