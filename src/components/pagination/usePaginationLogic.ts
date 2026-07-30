import { useMemo } from "react";

export interface UsePaginationProps {
  count: number;
  page: number;
  siblingCount?: number;
  boundaryCount?: number;
}

export interface UsePaginationReturn {
  items: (number | "ellipsis")[];
  firstPage: number;
  lastPage: number;
}

export function usePagination({
  count,
  page,
  siblingCount = 1,
  boundaryCount = 1,
}: UsePaginationProps): UsePaginationReturn {
  const items = useMemo((): (number | "ellipsis")[] => {
    if (count <= 0) return [];

    const totalPages = count;
    const startPages = Array.from({ length: boundaryCount }, (_, i) => i + 1);
    const endPages = Array.from({ length: boundaryCount }, (_, i) => totalPages - boundaryCount + 1 + i);

    const siblingStart = Math.max(page - siblingCount, boundaryCount + 1);
    const siblingEnd = Math.min(page + siblingCount, totalPages - boundaryCount);

    const siblingPages = Array.from({ length: siblingEnd - siblingStart + 1 }, (_, i) => siblingStart + i);

    const allPages = new Set([...startPages, ...siblingPages, ...endPages]);

    const result: (number | "ellipsis")[] = [];
    let prevPage: number | "ellipsis" = "ellipsis";

    for (let i = 1; i <= totalPages; i++) {
      if (allPages.has(i)) {
        if (prevPage === "ellipsis" && result.length > 0) {
          result.push("ellipsis");
        }
        result.push(i);
        prevPage = i;
      }
    }

    return result;
  }, [count, page, siblingCount, boundaryCount]);

  return {
    items,
    firstPage: 1,
    lastPage: count,
  };
}