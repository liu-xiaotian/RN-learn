import { ActivityIndicator, TextInput, StyleSheet, Text, View } from "react-native";
import { useState, useEffect } from "react";
import Loading from './components/shared/Loading'
import NetworkError from "./components/shared/NetworkError";

export default function App() {
  const [courses, setCourses] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  /**
  * 获取搜索接口课程数据
  * @returns {Promise<void>}
  */
  const fetchData = async () => {
    try {
      // 延迟 2 秒
      await new Promise(resolve => setTimeout(resolve, 2000))
      const res = await fetch(`http://192.168.0.66:3000/search?q=${keyword}`)
      const { data } = await res.json()
      setCourses(data.courses)
      console.log('获取到的数据是：', data.courses);
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [keyword])

  // 加载中
  if (loading) {
    return <Loading />
  }

  // 网络错误
  if (error) {
    return <NetworkError />
  }

  return (
    <View style={styles.container}>
      <Text>您搜索的关键词是：{keyword}</Text>
      <TextInput placeholder="请输入关键词" style={styles.input} onChangeText={text => setKeyword(text)} defaultValue={keyword} />
      {
        courses.map((course) => (
          <Text key={course.id}>{course.name}</Text>
        ))
      }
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
  input: {
    height: 40,
    width: 300,
    margin: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
  }
});
