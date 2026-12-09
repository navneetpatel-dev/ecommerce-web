import { ChevronUp } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { scrollToTopStyles } from "../../styles/navigation/navigationComponents.styles";

interface ScrollToTopProps {
  visible: boolean;
  onScrollToTop: () => void;
}

export function ScrollToTop({ visible, onScrollToTop }: ScrollToTopProps) {
  if (!visible) return null;

  return (
    <div className={scrollToTopStyles.rail} data-back-to-top-rail>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={onScrollToTop}
        className={scrollToTopStyles.button}
        aria-label={LABELS.backToTop}
      >
        <span className={scrollToTopStyles.face} aria-hidden>
          <ChevronUp size={16} />
        </span>
      </Button>
    </div>
  );
}
