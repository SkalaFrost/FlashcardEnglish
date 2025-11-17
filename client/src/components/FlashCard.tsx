import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RotateCw } from "lucide-react";
import type { Flashcard } from "@shared/schema";

interface FlashCardProps {
  card: Flashcard;
}

export function FlashCard({ card }: FlashCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="relative w-full max-w-2xl mx-auto perspective-1000">
      <div
        className={`relative w-full min-h-[500px] transition-transform ease-in-out transform-style-3d cursor-pointer ${
          isFlipped ? "rotate-y-180" : ""
        }`}
        style={{ transitionDuration: "600ms" }}
        onClick={() => setIsFlipped(!isFlipped)}
        data-testid="flashcard-container"
      >
        <Card
          className={`absolute inset-0 p-12 flex flex-col justify-center items-center backface-hidden shadow-2xl border-2 ${
            !isFlipped ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          data-testid="flashcard-front"
        >
          <div className="absolute top-6 right-6">
            <RotateCw className="w-6 h-6 text-muted-foreground" data-testid="icon-flip" />
          </div>

          <div className="absolute top-6 left-6">
            <Badge variant="secondary" className="text-xs" data-testid="badge-word-type">
              {card.wordType}
            </Badge>
          </div>

          <div className="text-center space-y-8">
            <div>
              <h2 className="text-6xl font-bold font-serif mb-4" data-testid="text-word">
                {card.word}
              </h2>
              <p className="text-xl text-muted-foreground" data-testid="text-pronunciation">
                /{card.pronunciation}/
              </p>
            </div>

            <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>

            <p className="text-lg text-muted-foreground italic max-w-xl" data-testid="text-hint">
              Nhấp để xem nghĩa tiếng Việt
            </p>
          </div>
        </Card>

        <Card
          className={`absolute inset-0 p-12 flex flex-col justify-center backface-hidden rotate-y-180 shadow-2xl border-2 ${
            isFlipped ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          data-testid="flashcard-back"
        >
          <div className="absolute top-6 right-6">
            <RotateCw className="w-6 h-6 text-muted-foreground" data-testid="icon-flip-back" />
          </div>

          <div className="space-y-8">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">{card.wordType}</p>
              <h2 className="text-5xl font-bold text-primary mb-6" data-testid="text-vietnamese">
                {card.vietnameseTranslation}
              </h2>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-2">
                  English Definition:
                </h3>
                <p className="text-lg leading-relaxed" data-testid="text-definition">
                  {card.englishDefinition}
                </p>
              </div>

              <div className="pt-4 border-t border-border">
                <h3 className="text-sm font-medium text-muted-foreground mb-2">Ví dụ:</h3>
                <p className="text-lg italic mb-2" data-testid="text-example">
                  {card.exampleSentence}
                </p>
                <p className="text-base text-muted-foreground" data-testid="text-vietnamese-example">
                  → {card.vietnameseExample}
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
}
