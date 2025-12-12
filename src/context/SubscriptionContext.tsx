// src/context/SubscriptionContext.tsx
import React, { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "../services/supabaseClient";

export interface Subscription {
  id: string;
  user_id: string;
  service: string;
  price: number;
  renewal_date: string;
  created_at?: string;
}

interface SubscriptionContextType {
  subscriptions: Subscription[];
  addSubscription: (sub: Omit<Subscription, "id" | "created_at">) => Promise<void>;
  fetchSubscriptions: () => Promise<void>;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export const SubscriptionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);

  const fetchSubscriptions = async () => {
    const { data, error } = await supabase
      .from<Subscription>("subscriptions")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) {
      console.error("Error fetching subscriptions:", error.message);
    } else {
      setSubscriptions(data || []);
    }
  };

  const addSubscription = async (sub: Omit<Subscription, "id" | "created_at">) => {
    const { data, error } = await supabase
      .from<Subscription>("subscriptions")
      .insert([sub]);

    if (error) {
      console.error("Error adding subscription:", error.message);
    } else {
      await fetchSubscriptions();
    }
  };

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  return (
    <SubscriptionContext.Provider value={{ subscriptions, addSubscription, fetchSubscriptions }}>
      {children}
    </SubscriptionContext.Provider>
  );
};

export const useSubscriptions = () => {
  const context = useContext(SubscriptionContext);
  if (!context) throw new Error("useSubscriptions must be used within a SubscriptionProvider");
  return context;
};
