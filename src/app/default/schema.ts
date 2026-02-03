/**
 * Default Route Schema - BYOS (Bring Your Own Store)
 *
 * This file defines the filter schema using the new BYOS system.
 */

import { createSchema, field } from "@/lib/store/schema";

/**
 * Filter schema for the default data table
 */
export const filterSchema = createSchema({
  // Text input filters
  subject: field.string(),
  campaignId: field.string(),
  campaignName: field.string(),

  // Checkbox filters (arrays)
  marketingStrategy: field.array(field.string()).delimiter(","),
  marketingProgram: field.array(field.string()).delimiter(","),
  brand: field.array(field.string()).delimiter(","),
  country: field.array(field.string()).delimiter(","),
});

/**
 * Inferred type from schema
 */
export type FilterState = typeof filterSchema._type;
