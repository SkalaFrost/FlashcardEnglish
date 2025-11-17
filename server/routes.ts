import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertFlashcardSchema } from "@shared/schema";
import { z } from "zod";

const updateSessionSchema = z.object({
  reviewCount: z.number().int().min(0),
  currentCardIndex: z.number().int().min(0),
});

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/flashcards", async (_req, res) => {
    try {
      const flashcards = await storage.getAllFlashcards();
      res.json(flashcards);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch flashcards" });
    }
  });

  app.get("/api/flashcards/:id", async (req, res) => {
    try {
      const flashcard = await storage.getFlashcard(req.params.id);
      if (!flashcard) {
        return res.status(404).json({ error: "Flashcard not found" });
      }
      res.json(flashcard);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch flashcard" });
    }
  });

  app.post("/api/flashcards", async (req, res) => {
    try {
      const validatedData = insertFlashcardSchema.parse(req.body);
      const flashcard = await storage.createFlashcard(validatedData);
      res.status(201).json(flashcard);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid flashcard data" });
      }
      res.status(500).json({ error: "Failed to create flashcard" });
    }
  });

  app.get("/api/session", async (_req, res) => {
    try {
      const session = await storage.getSession();
      res.json(session);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch session" });
    }
  });

  app.patch("/api/session", async (req, res) => {
    try {
      const validatedData = updateSessionSchema.parse(req.body);
      const session = await storage.updateSession(
        validatedData.reviewCount,
        validatedData.currentCardIndex
      );
      res.json(session);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid session data" });
      }
      res.status(500).json({ error: "Failed to update session" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
