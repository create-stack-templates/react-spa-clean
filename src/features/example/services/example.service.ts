import type { Example } from "../types";

/**
 * Simulated data for demonstration purposes.
 * Replace with actual API calls using the apiClient from @/core/api/client.
 *
 * @example
 * import { apiClient } from "@/core/api/client";
 * export async function getExamples(): Promise<Example[]> {
 *   return apiClient.get<Example[]>("/examples");
 * }
 */

const MOCK_EXAMPLES: Example[] = [
  {
    id: "1",
    title: "Feature-Based Architecture",
    description:
      "Each feature is self-contained with its own components, hooks, services, and types.",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "2",
    title: "Shared Module",
    description:
      "Reusable components, hooks, and utilities live in the shared directory.",
    createdAt: "2024-01-02T00:00:00Z",
  },
  {
    id: "3",
    title: "Core Module",
    description:
      "The API client, configuration, and global types live in the core directory.",
    createdAt: "2024-01-03T00:00:00Z",
  },
];

export async function getExamples(): Promise<Example[]> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return MOCK_EXAMPLES;
}

export async function getExampleById(id: string): Promise<Example | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return MOCK_EXAMPLES.find((example) => example.id === id);
}
