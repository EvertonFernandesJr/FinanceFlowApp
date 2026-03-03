import { mainStyles } from "@/shared/styles/main-styles";
import { ThemedText } from "@/shared/themes/themed-text";
import { ThemedView } from "@/shared/themes/themed-view";
import { KeyboardAvoidingView, Platform, View } from "react-native";

export const MainView = () => {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={mainStyles.container}
    >
      <ThemedView style={mainStyles.container}>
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
        <View></View>
      </ThemedView>
    </KeyboardAvoidingView>
  );
};
