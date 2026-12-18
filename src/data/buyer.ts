export interface BuyerAccount {
  name: string;
  company: string;
  email: string;
  phone: string;
  city: string;
  country: string;
}

export const CURRENT_BUYER: BuyerAccount = {
  name: "Omar Demo",
  company: "Demo Imports LLC",
  email: "omar@example.com",
  phone: "+971 50 555 0142",
  city: "Dubai",
  country: "UAE",
};

export const BUYER_ID = "omar-demo";
