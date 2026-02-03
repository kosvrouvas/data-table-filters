"use client";

import type {
  DataTableFilterField,
} from "@/components/data-table/types";
import type { ColumnSchema, FilterParameters } from "./types";

export async function getFilterFields(): Promise<
  DataTableFilterField<ColumnSchema>[]
> {
  try {
    const response = await fetch("/api/v2/parameters");
    const params: FilterParameters = await response.json();

    return [
      {
        label: "Marketing Strategy",
        value: "marketingStrategy",
        type: "checkbox",
        options: params.marketingStrategies.map((strategy) => ({
          label: strategy,
          value: strategy,
        })),
      },
      {
        label: "Marketing Program",
        value: "marketingProgram",
        type: "checkbox",
        options: params.marketingPrograms.map((program) => ({
          label: program,
          value: program,
        })),
      },
      {
        label: "Brand",
        value: "brand",
        type: "checkbox",
        options: params.brands.map((brand) => ({
          label: brand,
          value: brand,
        })),
      },
      {
        label: "Country",
        value: "country",
        type: "checkbox",
        options: params.countries.map((country) => ({
          label: country,
          value: country,
        })),
      },
      {
        label: "Subject",
        value: "subject",
        type: "input",
      },
      {
        label: "Campaign ID",
        value: "campaignId",
        type: "input",
      },
      {
        label: "Campaign Name",
        value: "campaignName",
        type: "input",
      },
    ] satisfies DataTableFilterField<ColumnSchema>[];
  } catch (error) {
    console.error("[v0] Failed to fetch filter parameters:", error);
    return [];
  }
}
