"use client";
import type {
  UseInfiniteQueryResult,
  InfiniteData,
} from "@tanstack/react-query";
import { useMediaQuery } from "@/shared/hooks/responsive/use-media-query.hook";
import { responsiveTableFiltersStyles } from "@/shared/styles/filters/responsiveTableFilters.styles";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";

type QueueQuery<T> = Pick<
  UseInfiniteQueryResult<InfiniteData<{ items: T[] }>>,
  | "data"
  | "isLoading"
  | "isError"
  | "error"
  | "hasNextPage"
  | "isFetchingNextPage"
  | "fetchNextPage"
  | "refetch"
>;

export function useWorkspaceQueue<T>(query: QueueQuery<T>, fallback: string) {
  const usesCards = useMediaQuery("(width < 64rem)");
  return {
    usesCards,
    filterClassName: usesCards
      ? responsiveTableFiltersStyles.compactWrapper
      : undefined,
    items: query.data?.pages.flatMap((page) => page.items) ?? [],
    listProps: {
      isLoading: query.isLoading,
      isError: query.isError,
      errorMessage: query.error
        ? getApiErrorMessage(query.error, fallback)
        : undefined,
      hasNextPage: query.hasNextPage,
      isFetchingNextPage: query.isFetchingNextPage,
      onLoadMore: query.fetchNextPage,
      onRefresh: query.refetch,
    },
  };
}
