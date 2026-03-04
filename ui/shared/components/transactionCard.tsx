import { Transaction } from "@/data/models/transaction.model";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Swipeable } from "react-native-gesture-handler";

type Props = {
  transaction: Transaction;
  onEdit?: () => void;
  onDelete?: () => void;
};

export function TransactionCard({ transaction, onEdit, onDelete }: Props) {
  function renderRightActions() {
    return (
      <View style={styles.actionsContainer}>
        <TouchableOpacity style={styles.editButton} onPress={onEdit}>
          <Text style={styles.actionText}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
          <Text style={styles.actionText}>Apagar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <Swipeable renderRightActions={renderRightActions}>
      <View style={styles.card}>
        <Text style={styles.title}>{transaction.type}</Text>
        <Text style={styles.amount}>R$ {transaction.amount}</Text>
      </View>
    </Swipeable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1E1E1E",
    padding: 16,
    borderRadius: 12,
    marginVertical: 6,
  },
  title: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  amount: {
    color: "#aaa",
    marginTop: 4,
  },
  actionsContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  editButton: {
    backgroundColor: "#4CAF50",
    justifyContent: "center",
    paddingHorizontal: 20,
    height: 60,
    borderRadius: 12,
  },
  deleteButton: {
    backgroundColor: "#E53935",
    justifyContent: "center",
    height: 60,
    borderRadius: 12,
    paddingHorizontal: 20,
    gap: 10,
  },
  actionText: {
    color: "white",
    fontWeight: "bold",
  },
});
