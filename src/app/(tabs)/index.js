import {
  ScrollView,
  // FlatList,
  // View,
  // Text,
  StyleSheet,
  // TouchableWithoutFeedback,
} from 'react-native'
// import { Image } from 'expo-image'
// import { Link } from 'expo-router'
import useFetchData from '@/hooks/useFetchData'
import Loading from '@/components/shared/Loading'
import NetworkError from '@/components/shared/NetworkError'
import Slides from '@/components/(tabs)/index/Slides'
import CoursesList from '@/components/(tabs)/index/CoursesList'
import { RefreshControl } from 'react-native'


export default function Index() {
  const url = '/'
  const { data, loading, error, refreshing, onReload, onRefresh } = useFetchData(url)
  // console.log('首页数据', data, loading, error)
  const { recommendedCourses, likesCourses, introductoryCourses } = data

  // 加载中
  if (loading) {
    return <Loading />
  }

  // 网络错误
  if (error) {
    return <NetworkError onReload={onReload} />
  }

  return (
    <ScrollView style={styles.container}
      contentContainerStyle={styles.contentContainer}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor={'#1f99b0'}
        />
      }

    >
      {/* 推荐的课程 */}
      <Slides courses={recommendedCourses} />
      <CoursesList courses={likesCourses} title="人气视频课程" />
      <CoursesList courses={introductoryCourses} title="入门视频课程" />
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
})
