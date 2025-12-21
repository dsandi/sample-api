export interface Transaction {
  id: number;
  user_id: number;
  amount: number;
  status: "success" | "failed" | "pending";
  card_last4: string;
  created_at: Date;
  updated_at: Date;
}

export interface Void {
  id: number;
  transaction_id: number;
  status: string;
  reason: string | null;
  created_at: Date;
}
