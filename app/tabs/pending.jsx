import { useEffect, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useGrub } from "../../contexts/GrubContext";
import { useOrder } from "../../contexts/OrderContext";

export default function PendingOrdersScreen() {
  const { user } = useGrub();
  const { orders, subscribeToOrders, cancelOrder } = useOrder();
  const [pendingOrders, setPendingOrders] = useState([]);

  useEffect(() => {
    if (!user) return;
    const unsubscribe = subscribeToOrders(user.id);
    return unsubscribe;
  }, [user]);

  // Filter pending orders
  useEffect(() => {
    setPendingOrders(orders.filter(o => o.status === "pending"));
  }, [orders]);

  const handleCancelOrder = (orderId) => {
    cancelOrder(orderId);
  };

  if (!user) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>Please log in to see your orders.</Text>
      </View>
    );
  }

  if (pendingOrders.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>You have no pending orders.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pending Orders</Text>
      <FlatList
        data={pendingOrders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.orderCard}>
            <Text style={styles.orderText}>🍔 {item.item}</Text>
            <Text style={styles.orderDate}>{new Date(item.placedAt).toLocaleString()}</Text>
            <Pressable style={styles.cancelButton} onPress={() => handleCancelOrder(item.id)}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </Pressable>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff5e6" },
  title: { fontSize: 24, fontWeight: "bold", color: "#ff6f00", textAlign: "center", marginBottom: 15 },
  message: { fontSize: 16, textAlign: "center", marginTop: 50, color: "#555" },
  orderCard: {
    backgroundColor: "#fff3e0",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
  },
  orderText: { fontSize: 18, fontWeight: "bold", color: "#ff6f00" },
  orderDate: { fontSize: 14, color: "#555", marginVertical: 5 },
  cancelButton: { backgroundColor: "#dc3545", paddingVertical: 10, borderRadius: 10, alignItems: "center", marginTop: 5 },
  cancelButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
