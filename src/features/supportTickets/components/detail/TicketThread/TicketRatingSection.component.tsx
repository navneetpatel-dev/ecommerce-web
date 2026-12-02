"use client";

import { Button } from "@/shared/components/ui/button";
import { FormError } from "@/shared/components/forms/FormError.component";
import { TextEyebrow } from "@/shared/components/display/TextEyebrow.component";
import { LABELS } from "@/shared/constants/labels";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { cn } from "@/shared/utils/dom/cn";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { Star } from "lucide-react";
import { useId, type ChangeEvent } from "react";
import { ticketThreadStyles } from "../../../styles/detail/ticketThread.styles";

interface TicketRatingSectionProps {
  rating: string;
  onRatingChange: (rating: string) => void;
  ratePending: boolean;
  onSubmit: () => Promise<void>;
}

const starValues = [1, 2, 3, 4, 5] as const;

function ratingLabel(value: number) {
  return formatLabel(LABELS.ticketRatingValue, { value: String(value) });
}

function RatingStars({
  rating,
  onRatingChange,
}: Pick<TicketRatingSectionProps, "rating" | "onRatingChange">) {
  const name = useId();
  const selectRating = (event: ChangeEvent<HTMLInputElement>) => {
    onRatingChange(event.currentTarget.value);
  };
  const stars = starValues.map((value) => (
    <label key={value} className={ticketThreadStyles.starOption}>
      <input
        type="radio"
        name={name}
        value={value}
        checked={Number(rating) === value}
        aria-label={ratingLabel(value)}
        className={ticketThreadStyles.starInput}
        onChange={selectRating}
      />
      <Star
        aria-hidden="true"
        size={22}
        className={cn(
          ticketThreadStyles.starIcon,
          Number(rating) >= value
            ? ticketThreadStyles.starActive
            : ticketThreadStyles.starInactive,
        )}
      />
    </label>
  ));

  return (
    <div
      role="radiogroup"
      aria-label={LABELS.ticketRate}
      className={ticketThreadStyles.ratingStars}
    >
      {stars}
    </div>
  );
}

/** Star-rating widget shown to customers when a ticket can be rated. */
export function TicketRatingSection(props: TicketRatingSectionProps) {
  const ratingErrorSubmit = async () => {
    try {
      await props.onSubmit();
    } catch {
      /* error surfaced by parent via ratingError state */
    }
  };
  const handleSubmitClick = () => void ratingErrorSubmit();

  return (
    <section className={ticketThreadStyles.ratingCard}>
      <TextEyebrow>{LABELS.ticketRate}</TextEyebrow>
      <p className={ticketThreadStyles.ratingHint}>{LABELS.ticketRateHint}</p>
      <div className={ticketThreadStyles.ratingRow}>
        <RatingStars
          rating={props.rating}
          onRatingChange={props.onRatingChange}
        />
        <Button
          type="button"
          size="sm"
          loading={props.ratePending}
          onClick={handleSubmitClick}
        >
          {LABELS.ticketRateSubmit}
        </Button>
      </div>
    </section>
  );
}

export function TicketRatedBanner({ rating }: { rating: number }) {
  const stars = starValues.map((value) => (
    <Star
      key={value}
      aria-hidden="true"
      size={14}
      className={cn(
        value <= rating
          ? ticketThreadStyles.starActive
          : ticketThreadStyles.starBannerInactive,
      )}
    />
  ));

  return (
    <div className={ticketThreadStyles.ratedBanner}>
      <span className={ticketThreadStyles.ratedText}>
        {LABELS.ticketRatedThanks}
      </span>
      <span
        className={ticketThreadStyles.ratingStars}
        role="img"
        aria-label={ratingLabel(rating)}
      >
        {stars}
      </span>
    </div>
  );
}

export function TicketRatingError({ message }: { message: string }) {
  return (
    <FormError
      error={new Error(message)}
      fallback={LABELS.ticketCouldNotRate}
    />
  );
}

export function buildRatingErrorMessage(err: unknown): string {
  return getApiErrorMessage(err, LABELS.ticketCouldNotRate);
}
