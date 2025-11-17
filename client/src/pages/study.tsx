import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { FlashCard } from "@/components/FlashCard";
import { ProgressTracker } from "@/components/ProgressTracker";
import { PracticeInput } from "@/components/PracticeInput";
import { NavigationControls } from "@/components/NavigationControls";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Flashcard, Session } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";

export default function Study() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [practiceInput, setPracticeInput] = useState("");
  const { toast } = useToast();

  const { data: flashcards, isLoading: isLoadingCards } = useQuery<Flashcard[]>({
    queryKey: ["/api/flashcards"],
  });

  const { data: session, isLoading: isLoadingSession } = useQuery<Session>({
    queryKey: ["/api/session"],
  });

  const updateSessionMutation = useMutation({
    mutationFn: async (data: { currentCardIndex: number; reviewCount: number }) => {
      return await apiRequest("PATCH", "/api/session", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/session"] });
    },
  });

  const handleNext = () => {
    if (!flashcards || currentIndex >= flashcards.length - 1) return;

    const newIndex = currentIndex + 1;
    setCurrentIndex(newIndex);
    setPracticeInput("");

    if (session) {
      updateSessionMutation.mutate({
        currentCardIndex: newIndex,
        reviewCount: session.reviewCount + 1,
      });
    }

    toast({
      title: "Thẻ tiếp theo",
      description: `Đang học thẻ ${newIndex + 1}/${flashcards.length}`,
    });
  };

  const handlePrevious = () => {
    if (currentIndex <= 0) return;

    const newIndex = currentIndex - 1;
    setCurrentIndex(newIndex);
    setPracticeInput("");

    if (session) {
      updateSessionMutation.mutate({
        currentCardIndex: newIndex,
        reviewCount: session.reviewCount,
      });
    }
  };

  if (isLoadingCards || isLoadingSession) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="w-full max-w-2xl space-y-8">
          <Skeleton className="h-8 w-48" data-testid="skeleton-progress" />
          <Skeleton className="h-[500px] w-full" data-testid="skeleton-card" />
          <Skeleton className="h-16 w-full" data-testid="skeleton-input" />
          <div className="flex justify-between">
            <Skeleton className="h-12 w-32" />
            <Skeleton className="h-12 w-32" />
          </div>
        </div>
      </div>
    );
  }

  if (!flashcards || flashcards.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold" data-testid="text-no-cards">
            Không có thẻ từ vựng
          </h2>
          <p className="text-muted-foreground">Vui lòng thêm thẻ từ vựng để bắt đầu học.</p>
        </div>
      </div>
    );
  }

  const currentCard = flashcards[currentIndex];
  const reviewCount = session?.reviewCount ?? 0;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-4xl space-y-8 py-12">
        <ProgressTracker
          reviewCount={reviewCount}
          currentCardIndex={currentIndex}
          totalCards={flashcards.length}
        />

        <FlashCard card={currentCard} />

        <PracticeInput value={practiceInput} onChange={setPracticeInput} />

        <NavigationControls
          onPrevious={handlePrevious}
          onNext={handleNext}
          canGoPrevious={currentIndex > 0}
          canGoNext={currentIndex < flashcards.length - 1}
        />
      </div>
    </div>
  );
}
