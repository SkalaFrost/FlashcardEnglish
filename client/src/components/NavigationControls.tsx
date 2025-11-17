import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface NavigationControlsProps {
  onPrevious: () => void;
  onNext: () => void;
  canGoPrevious: boolean;
  canGoNext: boolean;
}

export function NavigationControls({
  onPrevious,
  onNext,
  canGoPrevious,
  canGoNext,
}: NavigationControlsProps) {
  return (
    <div className="flex items-center justify-between w-full max-w-2xl mx-auto mt-8">
      <Button
        variant="outline"
        size="lg"
        onClick={onPrevious}
        disabled={!canGoPrevious}
        className="px-6"
        data-testid="button-previous"
      >
        <ChevronLeft className="w-5 h-5 mr-2" />
        Trước
      </Button>

      <Button
        size="lg"
        onClick={onNext}
        disabled={!canGoNext}
        className="px-8"
        data-testid="button-next"
      >
        Tiếp theo
        <ChevronRight className="w-5 h-5 ml-2" />
      </Button>
    </div>
  );
}
