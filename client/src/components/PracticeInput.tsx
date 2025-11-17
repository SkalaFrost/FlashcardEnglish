import { Input } from "@/components/ui/input";
import { Lightbulb } from "lucide-react";

interface PracticeInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function PracticeInput({
  value,
  onChange,
  placeholder = "Nhập từ tiếng Anh...",
}: PracticeInputProps) {
  return (
    <div className="w-full max-w-2xl mx-auto mt-8">
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
          <Lightbulb className="w-5 h-5" data-testid="icon-lightbulb" />
        </div>
        <Input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="pl-12 pr-4 py-6 text-xl bg-card border-2 border-border focus:border-primary transition-colors"
          data-testid="input-practice"
        />
      </div>
    </div>
  );
}
