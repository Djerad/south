// Not detailed in any picture (the phone approvals screen defaults to the
// "Listings" tab). Simplest option in the same style: one pending company
// application. See NOTES.md.
export interface SellerApplication {
  id: string;
  companyName: string;
  registrationNumber: string;
  city: string;
  address: string;
  contactName: string;
  email: string;
  phone: string;
  status: "Waiting for approval" | "Available" | "Rejected";
  submittedAgo: string;
}

export const SELLER_APPLICATIONS: SellerApplication[] = [
  {
    id: "seller-app-1",
    companyName: "Hanok Trading Co.",
    registrationNumber: "118-55-00231",
    city: "Busan",
    address: "44 Hanok-ro, Building 2",
    contactName: "Jin Demo",
    email: "jin@example.com",
    phone: "+82 10 5550 0199",
    status: "Waiting for approval",
    submittedAgo: "Sent 2 days ago",
  },
];
