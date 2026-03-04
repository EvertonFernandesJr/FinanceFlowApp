import { mainStyles } from "@/shared/styles/main-styles";
import { ThemedText } from "@/shared/themes/themed-text";
import { ThemedView } from "@/shared/themes/themed-view";
import { TransactionCard } from "@/ui/shared/components/transactionCard";
import { useState } from "react";
import { ActivityIndicator, TouchableOpacity, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import { useTransactionsViewModel } from "../vm/useTransaction";

export const MainView = () => {
  const { transactions, editTransaction, deleteTransaction, loading } =
    useTransactionsViewModel();
  const [expanded, setExpanded] = useState(false);
  const displatedTransactions = expanded
    ? transactions
    : transactions.slice(0, 3);
  if (loading) {
    return <ActivityIndicator size="large" />;
  }
  return (
    <ThemedView style={{ flex: 1 }}>
      <View style={mainStyles.header}>
        <ThemedText type="balance"> $2,500.00 </ThemedText>
        <ThemedText type="title" style={{ marginTop: 15 }}>
          {" "}
          Saldo Total{" "}
        </ThemedText>
        <View style={mainStyles.bottom}>
          <ThemedText type="inoutflow" style={{ color: "#00bd81" }}>
            entradas:{<ThemedText> 500</ThemedText>}
          </ThemedText>
          <ThemedText type="inoutflow" style={{ color: "#b00000" }}>
            saidas: {<ThemedText> 500</ThemedText>}
          </ThemedText>
        </View>
      </View>
      <View style={{ flex: 1 }}>
        <ThemedText type="title" style={{ alignSelf: "center" }}>
          {" "}
          Ultimas transacoes{" "}
        </ThemedText>
        <FlatList
          data={displatedTransactions}
          keyExtractor={item => item.id}
          renderItem={({ item }) => <TransactionCard transaction={item} />}
          ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
        />
        {transactions.length > 3 && (
          <TouchableOpacity
            onPress={() => setExpanded(!expanded)}
            style={{
              position: "absolute",
              right: 20,
              bottom: 80,
              backgroundColor: "gray",
              paddingVertical: 10,
              paddingHorizontal: 16,
              borderRadius: 20,
            }}
          >
            <ThemedText style={{ color: "#fff", fontWeight: "600" }}>
              {expanded ? "Ver menos" : "Ver todos"}
            </ThemedText>
          </TouchableOpacity>
        )}
      </View>
    </ThemedView>
  );
};
