import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>今天开始，你有信心吗!</Text>
        <Text style={{ fontSize: 22, fontWeight: 'bold', color: '#ff7f6f' }}>今天开始，你有信心吗!</Text>
        <Text style={[styles.title, { fontWeight: 'bold', fontSize: 33 }]}>look my eyes：</Text>
      </View>
      <View>
        <Text>HELLO React Native</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({ // 样式是 js 对象，使用StyleSheet.create来创建
  container: {
    flex: 1,
    backgroundColor: '#fff', // 样式使用 驼峰法
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    color: '#f6f',
  }
});
