import { useCallback, useState } from "react";
import agent from "../services/agent";
import { Alert } from "react-native";

// react custom hook file
export const useTransactions = (userId) => {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({
    balance: 0,
    income: 0,
    expense: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  // useCallback is used for performance reasons, it will memoize the function
  const fetchTransactions = useCallback(async () => {
    try {
      const response = await agent.transactions.getTransactions(userId);
      setTransactions(response.transactions || []);
    } catch (error) {
      console.error("Error fetching transactions:", error);
    }
  }, [userId]);
  const fetchSummary = useCallback(async () => {
    try {
      const response = await agent.transactions.getTransactionsSummary(userId);
      const data = await response;
      setSummary(data);
    } catch (error) {
      console.error("Error fetching summary:", error);
    }
  }, [userId]);
  const loadData = useCallback(async () => {
    if (!userId) return;

    setIsLoading(true);
    try {
      // can be run in parallel
      await Promise.all([fetchTransactions(), fetchSummary()]);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setIsLoading(false);
    }
  }, [fetchTransactions, fetchSummary, userId]);
  const deleteTransaction = async (id) => {
    try {
      const response = await agent.transactions.deleteTransaction(id);
      //   console.log("Delete Response:", response);
      if (!response?.message?.toLowerCase().includes("deleted")) {
        throw new Error("Failed to delete transaction");
      }
      // Refresh data after deletion
      loadData();
      Alert.alert("Success", "Transaction deleted successfully");
    } catch (error) {
      console.error("Error deleting transaction:", error);
      Alert.alert("Error", error.message);
    }
  };

  return { transactions, summary, isLoading, loadData, deleteTransaction };
};
