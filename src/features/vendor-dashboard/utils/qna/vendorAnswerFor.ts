import type { ProductQuestion } from "@/shared/api/types";

export function vendorAnswerFor(question?: ProductQuestion) {
  if (question?.myAnswer?.authorType === "VENDOR") return question.myAnswer;
  return question?.answers?.find((answer) => answer.authorType === "VENDOR");
}
