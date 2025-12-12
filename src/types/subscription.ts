export interface Subscription {
  id: string;
  user_id: string;
  service: string;
  price: number;
  renewal_date: string; // YYYY-MM-DD
  created_at: string;
}
