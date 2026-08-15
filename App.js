import { Button, StyleSheet, Text, View } from "react-native";
import { useState, useEffect } from "react";

export default function App() {
  const [courses, setCourses] = useState([]);

  /**
  * 获取搜索接口课程数据
  * @returns {Promise<void>}
  */
  const fetchData = async () => {
    const res = await fetch('http://192.168.0.66:3000/search')
    const { data } = await res.json()
    setCourses(data.courses)
    console.log('获取到的数据是：', data.courses);
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <View style={styles.container}>
      {
        courses.map((course) => (
          <Text key={course.id}>{course.name}</Text>
        ))
      }
      <Button title="fetch" onPress={fetchData} />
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
