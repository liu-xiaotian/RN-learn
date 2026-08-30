import { Stack, Link } from 'expo-router';
import { Image } from 'expo-image';
import { SimpleLineIcons } from '@expo/vector-icons';
import { StyleSheet, TouchableOpacity } from 'react-native';



/**
 * 导航栏 Logo 组件
 */
function LogoTitle() {
  return <Image style={styles.logo} contentFit="contain" source={require('../assets/favicon.png')} />;
}

/**
 * 导航栏按钮组件
 * @param props
 */
function HeaderButton(props) {
  const { name, ...rest } = props;

  return (
    <Link asChild {...rest} >
      <TouchableOpacity>
        <SimpleLineIcons size={20} color="#1f99b0" name={name} />
      </TouchableOpacity>
    </Link>
  );
}


export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerTitleAlign: 'center',     // 安卓标题栏居中
        animation: 'simple_push',       // 安卓使用左右切屏
        headerTintColor: '#1f99b0',     // 导航栏中文字、按钮、图标的颜色
        // 标题组件的样式
        headerTitleStyle: {
          fontWeight: '400',
          color: '#2A2929',
          fontSize: 16,
        },
        title: '',                      // 默认标题为空
        headerBackButtonDisplayMode: 'minimal', // 设置返回按钮只显示箭头，不显示文字
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          headerTitle: props => <LogoTitle {...props} />,
          headerLeft: () => <HeaderButton name="bell" href="/articles" style={styles.headerButton} />,
          headerRight: () => (
            <>
              <HeaderButton name="magnifier" href="/search" style={[styles.headerButton, styles.searchButton]} />
              <HeaderButton name="options" href="/settings" style={styles.headerRight} />
            </>
          ),
        }}
      />

      <Stack.Screen
        name="courses/[id]"
        options={({ route }) => ({
          title: route.params?.title || '课程页', // 使用 params 中的 title，如果没有则显示默认值
        })}
      />
    </Stack>
  );
}

const styles = StyleSheet.create({
  logo: {
    width: 130,
    height: 30,
  },
  headerButton: {
    padding: 8,
  },
  searchButton: {
    marginRight: 8,
  },
});
