import { MainView } from "@/ui/auth/view/main-view";

export default function mainScreen() {
  return <MainView />;
}

/*
export default function HomeScreen() {
  const { user, signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
    // TODO: navegar para login
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ThemedView
        style={{ flex: 1, paddingHorizontal: 24, justifyContent: "center" }}
      >
        <View style={{ gap: 16 }}>
          <ThemedText type="title">Bem-vindo!</ThemedText>
          <ThemedText>Email: {user?.email}</ThemedText>
          <Button title="Logout" onPress={handleLogout} />
        </View>
      </ThemedView>
    </SafeAreaView>
  );
}
*/
