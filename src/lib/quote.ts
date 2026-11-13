export const SERVICE_OPTIONS = ["Household", "Office", "Car", "Bike", "Packing", "Storage", "Pet"] as const;

export type QuoteField = "name" | "phone" | "from" | "to" | "service";

export type QuoteState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<QuoteField, string>>;
  values?: Partial<Record<QuoteField, string>>;
};
