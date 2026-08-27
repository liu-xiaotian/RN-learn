import { ActivityIndicator, TextInput, StyleSheet, Text, View } from "react-native";
import { useState, useEffect } from "react";
import Loading from './components/shared/Loading'
import NetworkError from "./components/shared/NetworkError";
// import useFetchData from './hooks/useFetchData';
import useFetchData from './hooks/useReduceFetchData';

export default function App() {
  const [keyword, setKeyword] = useState('');

  const { data, loading, error, onReload } = useFetchData(
    '/search',
    { q: keyword }
  );
  const { courses } = data;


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
