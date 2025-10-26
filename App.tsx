import React from "react";
import { SafeAreaView, StatusBar } from "react-native";
import { Home } from "./src/view/Home"

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar backgroundColor="#6D28D9" barStyle="light-content" />
      <Home />
    </SafeAreaView>
  );
}
