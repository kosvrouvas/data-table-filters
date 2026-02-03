export type ColumnSchema = {
  id: number;
  fromAddress: string;
  toAddress: string;
  sentDate: string;
  emailLink: string;
  subject: string;
  brand: string;
  country: string;
  marketingProgram: string;
  marketingStrategy: string;
  campaignId: string;
  campaignName: string;
  orderNumber: string;
};

export type FilterParameters = {
  marketingStrategies: string[];
  marketingPrograms: string[];
  brands: string[];
  countries: string[];
};
