import { Button, StyleSheet, Text, View } from "react-native";
import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text>一共{count}次</Text>
      <Button title="点我" onPress={() => setCount(count + 1)}></Button>
    </View>
  );
}

const styles = StyleSheet.create({
  // 样式是 js 对象，使用StyleSheet.create来创建
  container: {
    flex: 1,
    backgroundColor: "#fff", // 样式使用 驼峰法
    alignItems: "center",
    justifyContent: "center",
  },
});
