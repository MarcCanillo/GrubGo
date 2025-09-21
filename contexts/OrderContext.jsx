import { addDoc, collection, deleteDoc, doc, onSnapshot, query, where } from "firebase/firestore";
import { createContext, useContext, useState } from "react";
import { db } from "../firebaseConfig";

const OrderContext = createContext();

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState([]);

  // Place a new order
  const placeOrder = async (itemName, userId) => {
    if (!userId) {
      alert("You must be logged in!");
      return;
    }
    try {
      await addDoc(collection(db, "orders"), {
        userId,
        item: itemName,
        placedAt: new Date(),
        status: "pending"
      });
      alert(`${itemName} order placed successfully!`);
    } catch (error) {
      console.error("Failed to place order:", error);
      alert("Failed to place order.");
    }
  };

  // Cancel an order
  const cancelOrder = async (orderId) => {
    try {
      await deleteDoc(doc(db, "orders", orderId));
      alert("Order canceled!");
    } catch (error) {
      console.error("Failed to cancel order:", error);
      alert("Failed to cancel order.");
    }
  };

  // Real-time listener for user's orders
  const subscribeToOrders = (userId) => {
    if (!userId) return () => {};
    const q = query(collection(db, "orders"), where("userId", "==", userId));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          placedAt: data.placedAt?.toDate ? data.placedAt.toDate() : data.placedAt
        };
      });
      setOrders(items);
    });
    return unsubscribe;
  };

  return (
    <OrderContext.Provider value={{ orders, placeOrder, cancelOrder, subscribeToOrders }}>
      {children}
    </OrderContext.Provider>
  );
}

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) throw new Error("useOrder must be used within an OrderProvider");
  return context;
};
