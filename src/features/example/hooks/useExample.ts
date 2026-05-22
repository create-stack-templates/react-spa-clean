import { useCallback } from "react";
import { useFetch } from "@/shared/hooks/useFetch";
import { getExamples } from "../services/example.service";
import type { Example } from "../types";

export function useExamples() {
  const fetcher = useCallback(() => getExamples(), []);
  return useFetch<Example[]>(fetcher);
}
