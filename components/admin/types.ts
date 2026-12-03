import type { Timestamp } from "firebase/firestore";

export type Customer = {
  id: string;
  customerCode?: string;
  name: string;
  phone: string;
  dateOfBirth?: string;
  loginPin?: string;
  visitCount?: number;
  requiredVisits?: number;
  rewardStatus?: "locked" | "unlocked" | "sent" | string;
  rewardsSent?: number;
  registeredAt?: Timestamp;
};
