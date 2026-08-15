import { StyleSheet, Text, View } from "react-native";
import { useState } from "react";

export default function App() {
  const [courses, setCourses] = useState([
    { id: 1, name: 'HTML' },
    { id: 2, name: 'CSS' },
    { id: 3, name: 'JavaScript' },
    { id: 4, name: 'React' },
    { id: 5, name: 'React Native' },
    { id: 6, name: 'Node.js' },
    { id: 7, name: 'Express' },
    { id: 8, name: 'MySQL' },
    { id: 9, name: 'Ruby On Rails' },
    { id: 10, name: 'Python' },
    { id: 11, name: 'Django' },
    { id: 12, name: 'C#' },
  ]);


  return (
    <View style={styles.container}>
      {courses.map((course) => (
        <Text key={course.id}>
          {course.name}
        </Text>
      ))}
    </View >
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
