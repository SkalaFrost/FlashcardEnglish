import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const flashcards = pgTable("flashcards", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  word: text("word").notNull(),
  wordType: text("word_type").notNull(),
  pronunciation: text("pronunciation").notNull(),
  vietnameseTranslation: text("vietnamese_translation").notNull(),
  englishDefinition: text("english_definition").notNull(),
  exampleSentence: text("example_sentence").notNull(),
  vietnameseExample: text("vietnamese_example").notNull(),
  category: text("category").notNull(),
  difficulty: text("difficulty").notNull(),
});

export const sessions = pgTable("sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  reviewCount: integer("review_count").notNull().default(0),
  currentCardIndex: integer("current_card_index").notNull().default(0),
});

export const insertFlashcardSchema = createInsertSchema(flashcards).omit({
  id: true,
});

export const insertSessionSchema = createInsertSchema(sessions).omit({
  id: true,
});

export type InsertFlashcard = z.infer<typeof insertFlashcardSchema>;
export type Flashcard = typeof flashcards.$inferSelect;
export type InsertSession = z.infer<typeof insertSessionSchema>;
export type Session = typeof sessions.$inferSelect;
