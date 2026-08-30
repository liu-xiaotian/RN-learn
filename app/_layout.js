import { Stack } from 'expo-router';

export default function Layout() {
  return <Stack
    screenOptions={{
      headerTitleAlign: 'center',     // 安卓标题栏居中
      animation: 'simple_push',       // 安卓使用左右切屏
    }}
  />;
}
