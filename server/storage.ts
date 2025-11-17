import {
  type Flashcard,
  type InsertFlashcard,
  type Session,
  type InsertSession,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllFlashcards(): Promise<Flashcard[]>;
  getFlashcard(id: string): Promise<Flashcard | undefined>;
  createFlashcard(flashcard: InsertFlashcard): Promise<Flashcard>;
  getSession(): Promise<Session>;
  updateSession(reviewCount: number, currentCardIndex: number): Promise<Session>;
}

export class MemStorage implements IStorage {
  private flashcards: Map<string, Flashcard>;
  private session: Session;

  constructor() {
    this.flashcards = new Map();
    this.session = {
      id: randomUUID(),
      reviewCount: 0,
      currentCardIndex: 0,
    };

    this.seedFlashcards();
  }

  private seedFlashcards() {
    const initialCards: InsertFlashcard[] = [
      {
        word: "corresponding",
        wordType: "Tính từ",
        pronunciation: "ˌkɔːrəˈspɑːndɪŋ",
        vietnameseTranslation: "tương xứng",
        englishDefinition:
          "This describes something that is equal to or matches another thing in size, amount, or importance. For example, your salary should match your experience.",
        exampleSentence:
          "Your salary will be corresponding with your experience.",
        vietnameseExample:
          "Mức lương của bạn sẽ tương xứng với kinh nghiệm của bạn.",
        category: "Business English",
        difficulty: "intermediate",
      },
      {
        word: "accomplish",
        wordType: "Động từ",
        pronunciation: "əˈkɑːmplɪʃ",
        vietnameseTranslation: "hoàn thành",
        englishDefinition:
          "To succeed in doing or completing something, especially after trying hard. It means to achieve a goal or finish a task successfully.",
        exampleSentence:
          "She accomplished her goal of running a marathon.",
        vietnameseExample:
          "Cô ấy đã hoàn thành mục tiêu chạy marathon của mình.",
        category: "Daily Vocabulary",
        difficulty: "beginner",
      },
      {
        word: "enthusiastic",
        wordType: "Tính từ",
        pronunciation: "ɪnˌθuːziˈæstɪk",
        vietnameseTranslation: "nhiệt tình",
        englishDefinition:
          "Showing intense and eager enjoyment, interest, or approval. When you are enthusiastic, you are very excited and positive about something.",
        exampleSentence:
          "The team was enthusiastic about the new project.",
        vietnameseExample:
          "Đội ngũ rất nhiệt tình với dự án mới.",
        category: "Daily Vocabulary",
        difficulty: "intermediate",
      },
      {
        word: "meticulous",
        wordType: "Tính từ",
        pronunciation: "məˈtɪkjələs",
        vietnameseTranslation: "tỉ mỉ",
        englishDefinition:
          "Showing great attention to detail; very careful and precise. A meticulous person pays close attention to every small detail and does things very carefully.",
        exampleSentence:
          "She is meticulous in her work and never misses a detail.",
        vietnameseExample:
          "Cô ấy rất tỉ mỉ trong công việc và không bao giờ bỏ sót chi tiết nào.",
        category: "IELTS Prep",
        difficulty: "advanced",
      },
      {
        word: "resilient",
        wordType: "Tính từ",
        pronunciation: "rɪˈzɪliənt",
        vietnameseTranslation: "kiên cường",
        englishDefinition:
          "Able to recover quickly from difficult situations or setbacks. A resilient person can bounce back from challenges and adapt well to change.",
        exampleSentence:
          "Despite many failures, she remained resilient and kept trying.",
        vietnameseExample:
          "Mặc dù thất bại nhiều lần, cô ấy vẫn kiên cường và tiếp tục cố gắng.",
        category: "Daily Vocabulary",
        difficulty: "intermediate",
      },
    ];

    initialCards.forEach((card) => {
      const id = randomUUID();
      this.flashcards.set(id, { ...card, id });
    });
  }

  async getAllFlashcards(): Promise<Flashcard[]> {
    return Array.from(this.flashcards.values());
  }

  async getFlashcard(id: string): Promise<Flashcard | undefined> {
    return this.flashcards.get(id);
  }

  async createFlashcard(insertFlashcard: InsertFlashcard): Promise<Flashcard> {
    const id = randomUUID();
    const flashcard: Flashcard = { ...insertFlashcard, id };
    this.flashcards.set(id, flashcard);
    return flashcard;
  }

  async getSession(): Promise<Session> {
    return this.session;
  }

  async updateSession(
    reviewCount: number,
    currentCardIndex: number
  ): Promise<Session> {
    this.session = {
      ...this.session,
      reviewCount,
      currentCardIndex,
    };
    return this.session;
  }
}

export const storage = new MemStorage();
