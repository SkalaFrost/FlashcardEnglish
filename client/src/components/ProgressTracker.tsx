import { Badge } from "@/components/ui/badge";

interface ProgressTrackerProps {
  reviewCount: number;
  currentCardIndex: number;
  totalCards: number;
}

export function ProgressTracker({
  reviewCount,
  currentCardIndex,
  totalCards,
}: ProgressTrackerProps) {
  const progress = ((currentCardIndex + 1) / totalCards) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <div className="flex items-center justify-between mb-3">
        <Badge
          variant="secondary"
          className="text-sm px-4 py-2"
          data-testid="badge-review-count"
        >
          Đã ôn {reviewCount} lần
        </Badge>

        <p className="text-sm text-muted-foreground" data-testid="text-card-progress">
          Thẻ {currentCardIndex + 1}/{totalCards}
        </p>
      </div>

      <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full bg-primary transition-all duration-300 ease-out rounded-full"
          style={{ width: `${progress}%` }}
          data-testid="progress-bar"
        ></div>
      </div>
    </div>
  );
}
