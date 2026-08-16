import { ActivityIndicator, TextInput, StyleSheet, Text, View } from "react-native";
import { useState, useEffect } from "react";
import request, { get } from "./utils/request";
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
      // 使用 request
      // const { data } = await request(`/search?q=${keyword}`);
      // const { data } = await request('/search', {
      //   params: { q: keyword },
      // });

      // 使用 get
      // const { data } = await get(`/search?q=${keyword}`);
      const { data } = await get('/search', { q: keyword });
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

  // 重新加载
  const onReload = async () => {
    setLoading(true)
    setError(false)
    await fetchData()
  }

  // 加载中
  if (loading) {
    return <Loading />
  }

  // 网络错误
  if (error) {
    return <NetworkError title='🤪唉呀妈呀，网坏了，咋回事呢？' onReload={onReload} />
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
