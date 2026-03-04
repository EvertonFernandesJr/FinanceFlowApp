import { Transaction } from "@/data/models/transaction.model";
import { supabase } from "./supabase-client";

export const transactionService ={
  async getTransactions(): Promise<Transaction[]>{
    const { data, error } = await supabase
      .from("transactions")
      .select("*")
      .order("date", {ascending: false});

    if (error) throw error;
    return data || []
  },
  async createTransaction(transaction: Omit<Transaction, "id">){
    const { data, error } = await supabase
      .from("transactions")
      .insert([transaction])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async updateTransaction(id: string, updates: Partial<Transaction>){
    const { data, error } = await supabase  
      .from("transactions")
      .update(updates)
      .eq("id", id)
      .select()
      .single();
  },

  async deleteTransaction(id: string){
    const { error } = await supabase
      .from("transactions")
      .delete()
      .eq("id", id)
    if(error) throw error;
  },

  subscribe(callback: (payload: any) => void) {
  return supabase
    .channel("transactions-channel")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "transactions",
      },
      callback
    )
    .subscribe();
  }
}