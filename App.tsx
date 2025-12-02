import React from "react";
import { StyleSheet, View } from "react-native";
import Dashboard from "./Dashboard";

function App() {
  return (
    <View style={styles.container}>
      <Dashboard />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 40,
  },

});


export default App