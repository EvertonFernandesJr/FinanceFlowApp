import { Transaction } from "@/data/models/transaction.model";
import { transactionService } from "@/data/services/supabase/transaction-service";
import { useEffect, useState } from "react";

export function useTransactionsViewModel() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTransactions();

    const subscription = transactionService.subscribe((payload) => {
      console.log("Realtime payload: ",payload)
      const newItem = payload.new as Transaction;
      const oldItem = payload.old as Transaction;

      switch(payload.eventType){
        case "INSERT":
          setTransactions((prev) => [newItem, ...prev]);
          break;
        case "UPDATE":
          setTransactions((prev) =>
          prev.map((item)=> item.id === newItem.id ? newItem : item))
          break;
        case "DELETE":
          setTransactions((prev)=> prev.filter((item)=> item.id !== oldItem.id)
        );
        break;
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function loadTransactions(){
    try{
      setLoading(true);
      const data = await transactionService.getTransactions();
      setTransactions(data)
    } catch (error){
      console.error("Erro ao carregar transacoes: ", error);
    } finally{
      setLoading(false);
    }
  }

  async function editTransaction(id:string, updates: Partial<Transaction>){
    try{
      await transactionService.updateTransaction(id, updates);
    }catch(error){
      console.error("Erro ao editar transacao: ", error)
    }
  }

  async function deleteTransaction(id: string) {
    try {
      await transactionService.deleteTransaction(id);
    } catch (error) {
      console.error("Erro ao deletar transação:", error);
    }
  }


  return{
    transactions,
    loading,
    editTransaction,
    deleteTransaction
  }
}
