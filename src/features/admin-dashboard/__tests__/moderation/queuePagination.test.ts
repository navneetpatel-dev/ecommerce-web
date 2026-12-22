import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useAdminReviewsPage } from "../../hooks/reviews/useAdminReviewsPage";
import { useAdminQnaModerationPage } from "../../hooks/qna/useAdminQnaModerationPage";

const queue = vi.hoisted(() => ({ reviews: vi.fn(), questions: vi.fn() }));
vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams("search=Kettle"),
}));
vi.mock("@/features/reviews", () => ({
  reviewsApi: { pending: queue.reviews },
}));
vi.mock("@/features/productQna", () => ({
  productQnaApi: { moderationQueue: queue.questions },
}));
vi.mock("../../components/reviews/ReviewModerationActions.component", () => ({
  ReviewModerationActions: () => null,
}));
vi.mock("../../components/qna/QnaModerationActions.component", () => ({
  QnaModerationActions: () => null,
}));

const request = { page: 2, limit: 20 };
const lastPage = { ...request, total: 21, totalPages: 2 };

describe("moderation pages use server-side filters and totals", () => {
  it("keeps the review count when the last page holds one match", async () => {
    queue.reviews.mockResolvedValueOnce({
      ...lastPage,
      items: [
        { id: "r", rating: 5, submission: "EDIT", productName: "Kettle" },
      ],
    });
    const { result } = renderHook(useAdminReviewsPage);
    act(() => {
      result.current.filters.onRatingChange("5");
      result.current.filters.onSubmissionChange("EDIT");
    });
    const response = await result.current.load(request);
    expect(queue.reviews).toHaveBeenCalledWith({
      ...request,
      search: "Kettle",
      rating: "5",
      submission: "EDIT",
    });
    expect(response).toMatchObject({
      ...lastPage,
      items: [{ id: "r", isEdit: true }],
    });
  });
  it("sends Q&A author, kind and submission together and retains the filtered total", async () => {
    queue.questions.mockResolvedValueOnce({
      ...lastPage,
      items: [
        {
          id: "a",
          authorType: "VENDOR",
          kind: "ANSWER",
          submission: "NEW",
          text: "Kettle",
        },
      ],
    });
    const { result } = renderHook(useAdminQnaModerationPage);
    act(() => {
      result.current.filters.onKindChange("ANSWER");
      result.current.filters.onAuthorTypeChange("VENDOR");
      result.current.filters.onSubmissionChange("NEW");
    });
    const response = await result.current.load(request);
    expect(queue.questions).toHaveBeenCalledWith({
      ...request,
      search: "Kettle",
      kind: "ANSWER",
      authorType: "VENDOR",
      submission: "NEW",
    });
    expect(response).toMatchObject({
      ...lastPage,
      items: [{ id: "a", rawKind: "ANSWER" }],
    });
  });
});
