import { Stack } from "expo-router";
import { GrubProvider } from "../contexts/GrubContext";
import { OrderProvider } from "../contexts/OrderContext";

export default function RootLayout() {
  return (
    <GrubProvider>
      <OrderProvider>
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }}/>
          <Stack.Screen name="signup" options={{ headerShown: false }}/>
          <Stack.Screen name="tabs" options={{ headerShown: false }}/>
        </Stack>
      </OrderProvider>
    </GrubProvider>
  )
}
