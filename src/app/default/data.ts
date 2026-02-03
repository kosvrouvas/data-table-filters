import type { ColumnSchema } from "./types";

interface SearchResponse {
  records: ColumnSchema[];
}

export async function getData(filters?: Record<string, any>): Promise<ColumnSchema[]> {
  try {
    const searchParams = new URLSearchParams();
    
    // Add filter parameters to the search query
    if (filters) {
      for (const [key, value] of Object.entries(filters)) {
        if (value && (Array.isArray(value) ? value.length > 0 : true)) {
          if (Array.isArray(value)) {
            searchParams.append(key, value.join(","));
          } else {
            searchParams.append(key, String(value));
          }
        }
      }
    }

    const url = `/api/v2/search${searchParams.toString() ? `?${searchParams.toString()}` : ""}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      console.error("[v0] Failed to fetch data:", response.statusText);
      return [];
    }

    const data: SearchResponse = await response.json();
    return data.records || [];
  } catch (error) {
    console.error("[v0] Error fetching data:", error);
    return [];
  }
}
