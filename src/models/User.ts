export interface User {
  id: number;
  email: string;
  status: "active" | "suspended" | "pending";
  last_login: Date | null;
  created_at: Date;
  updated_at: Date;
}
