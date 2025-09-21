import { useState } from "react";
import { FlatList, Image, Modal, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useGrub } from "../../contexts/GrubContext"; // for user info
import { useOrder } from "../../contexts/OrderContext";
import { FOOD_ITEMS } from "../../data/allFood"; // make sure this contains unique IDs and correct images

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedFood, setSelectedFood] = useState(null);

  const { placeOrder } = useOrder()
  const { user } = useGrub();

  const filteredFood = FOOD_ITEMS.filter(food =>
    food.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleFoodPress = (food) => {
    setSelectedFood(food);
    setModalVisible(true);
  };

  const handleAddToOrder = async () => {
  if (!user) {
    alert("You must be logged in to place an order!");
    return;
  }

  try {
    await placeOrder(selectedFood.name, user.id); // only pass item name and userId
    alert(`${selectedFood.name} has been added to your orders!`);
    setModalVisible(false);
  } catch (error) {
    console.error("Error creating order:", error);
    alert("Failed to add order.");
  }
};


  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.title}>Welcome to Grub Go!</Text>
      <Text style={styles.subtitle}>Find your favorite meals below 🍔🍕🍣</Text>

      {/* Search Bar */}
      <TextInput
        placeholder="Search for food..."
        value={searchQuery}
        onChangeText={setSearchQuery}
        style={styles.searchBar}
      />

      {/* Food List */}
      <FlatList
        data={filteredFood}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Pressable style={styles.foodCard} onPress={() => handleFoodPress(item)}>
            <Image source={{ uri: item.image }} style={styles.foodImage} resizeMode="cover" />
            <Text style={styles.foodName}>{item.name}</Text>
          </Pressable>
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
        style={{ width: "100%" }}
      />

      {/* Add to Order Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Place Order</Text>
            <Text style={styles.modalText}>Do you want to add "{selectedFood?.name}" to your orders?</Text>

            <View style={styles.modalButtons}>
              <Pressable
                style={[styles.modalButton, { backgroundColor: "#28a745" }]}
                onPress={handleAddToOrder}
              >
                <Text style={styles.modalButtonText}>Yes</Text>
              </Pressable>
              <Pressable
                style={[styles.modalButton, { backgroundColor: "#dc3545" }]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>No</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff5e6" },
  title: { fontSize: 28, fontWeight: "bold", color: "#ff6f00", textAlign: "center", marginBottom: 5 },
  subtitle: { fontSize: 16, color: "#555", textAlign: "center", marginBottom: 15 },
  searchBar: { backgroundColor: "#fff", padding: 12, borderRadius: 10, borderWidth: 1, borderColor: "#ddd", marginBottom: 15, fontSize: 16 },

  foodCard: {
    backgroundColor: "#fff3e0",
    borderRadius: 15,
    marginBottom: 15,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
    alignItems: "center",
  },
  foodImage: { width: "100%", height: 150 },
  foodName: { fontSize: 18, fontWeight: "bold", color: "#ff6f00", padding: 10 },

  modalBackground: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.5)" },
  modalContainer: { width: "80%", backgroundColor: "#fff", borderRadius: 15, padding: 20, alignItems: "center" },
  modalTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  modalText: { fontSize: 16, marginBottom: 20, textAlign: "center" },
  modalButtons: { flexDirection: "row", justifyContent: "space-between", width: "100%" },
  modalButton: { flex: 1, marginHorizontal: 5, paddingVertical: 12, borderRadius: 10, alignItems: "center" },
  modalButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
