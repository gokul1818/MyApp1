import { View } from "react-native";
import { Card, Text } from "react-native-paper";

export default function Dashboard() {
  return (
    <View style={{ padding: 20 }}>
      <Text variant="headlineMedium">Dashboard</Text>

      <View style={{ flexDirection: "row", gap: 15, marginTop: 20 }}>
        <Card style={{ flex: 1, padding: 20 }}>
          <Text variant="titleMedium">Users</Text>
          <Text variant="headlineSmall">1,240</Text>
        </Card>

        <Card style={{ flex: 1, padding: 20 }}>
          <Text variant="titleMedium">Orders</Text>
          <Text variant="headlineSmall">530</Text>
        </Card>
      </View>

      <Card style={{ marginTop: 20, padding: 20 }}>
        <Text variant="titleMedium">Sales Overview</Text>
        <Text>Chart goes here…</Text>
      </Card>
    </View>
  );
}
