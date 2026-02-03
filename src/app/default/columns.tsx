"use client";

import type { ColumnDef } from "@tanstack/react-table";
import type { ColumnSchema } from "./types";

export const columns: ColumnDef<ColumnSchema>[] = [
  {
    accessorKey: "subject",
    header: "Subject",
    cell: ({ row }) => {
      const value = row.getValue("subject");
      return <div className="max-w-[300px] truncate">{`${value}`}</div>;
    },
  },
  {
    accessorKey: "fromAddress",
    header: "From",
    cell: ({ row }) => {
      const value = row.getValue("fromAddress");
      return <div className="max-w-[200px] truncate">{`${value}`}</div>;
    },
  },
  {
    accessorKey: "toAddress",
    header: "To",
    cell: ({ row }) => {
      const value = row.getValue("toAddress");
      return <div className="max-w-[200px] truncate">{`${value}`}</div>;
    },
  },
  {
    accessorKey: "sentDate",
    header: "Sent Date",
    cell: ({ row }) => {
      const value = row.getValue("sentDate");
      return <div className="text-sm text-muted-foreground">{`${value}`}</div>;
    },
  },
  {
    accessorKey: "brand",
    header: "Brand",
  },
  {
    accessorKey: "country",
    header: "Country",
    filterFn: (row, id, value) => {
      const rowValue = row.getValue(id) as string;
      if (typeof value === "string") return rowValue === value;
      if (Array.isArray(value)) return value.includes(rowValue);
      return false;
    },
  },
  {
    accessorKey: "marketingProgram",
    header: "Marketing Program",
    filterFn: (row, id, value) => {
      const rowValue = row.getValue(id) as string;
      if (typeof value === "string") return rowValue === value;
      if (Array.isArray(value)) return value.includes(rowValue);
      return false;
    },
  },
  {
    accessorKey: "marketingStrategy",
    header: "Marketing Strategy",
    filterFn: (row, id, value) => {
      const rowValue = row.getValue(id) as string;
      if (typeof value === "string") return rowValue === value;
      if (Array.isArray(value)) return value.includes(rowValue);
      return false;
    },
  },
  {
    accessorKey: "campaignId",
    header: "Campaign ID",
    cell: ({ row }) => {
      const value = row.getValue("campaignId");
      return <div className="font-mono text-sm">{`${value}`}</div>;
    },
  },
  {
    accessorKey: "campaignName",
    header: "Campaign Name",
    cell: ({ row }) => {
      const value = row.getValue("campaignName");
      return <div className="max-w-[250px] truncate">{`${value}`}</div>;
    },
  },
];
