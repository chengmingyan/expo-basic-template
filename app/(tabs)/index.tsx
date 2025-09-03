import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView className="flex-1 bg-gray-50">
      {/* 头部区域 */}
      <View className="bg-blue-600 px-6 py-8 pt-16">
        <Text className="text-white text-3xl font-bold mb-2">Tailwind CSS 测试</Text>
        <Text className="text-blue-100 text-lg">NativeWind 样式展示</Text>
      </View>

      {/* 主要内容区域 */}
      <View className="px-6 py-8">
        {/* 颜色测试区域 */}
        <View className="mb-8">
          <Text className="text-2xl font-semibold text-gray-800 mb-4">颜色系统测试</Text>
          <View className="flex-row flex-wrap gap-3">
            <View className="w-16 h-16 bg-red-500 rounded-lg items-center justify-center">
              <Text className="text-white text-xs font-bold">Red</Text>
            </View>
            <View className="w-16 h-16 bg-green-500 rounded-lg items-center justify-center">
              <Text className="text-white text-xs font-bold">Green</Text>
            </View>
            <View className="w-16 h-16 bg-blue-500 rounded-lg items-center justify-center">
              <Text className="text-white text-xs font-bold">Blue</Text>
            </View>
            <View className="w-16 h-16 bg-yellow-500 rounded-lg items-center justify-center">
              <Text className="text-white text-xs font-bold">Yellow</Text>
            </View>
            <View className="w-16 h-16 bg-purple-500 rounded-lg items-center justify-center">
              <Text className="text-white text-xs font-bold">Purple</Text>
            </View>
            <View className="w-16 h-16 bg-pink-500 rounded-lg items-center justify-center">
              <Text className="text-white text-xs font-bold">Pink</Text>
            </View>
          </View>
        </View>

        {/* 间距和尺寸测试 */}
        <View className="mb-8">
          <Text className="text-2xl font-semibold text-gray-800 mb-4">间距和尺寸测试</Text>
          <View className="bg-white rounded-xl p-6 shadow-lg">
            <View className="mb-4">
              <Text className="text-lg font-medium text-gray-700 mb-2">不同间距示例</Text>
              <View className="flex-row items-center">
                <View className="w-4 h-4 bg-blue-400 rounded-full mr-2"></View>
                <View className="w-4 h-4 bg-blue-400 rounded-full mr-4"></View>
                <View className="w-4 h-4 bg-blue-400 rounded-full mr-6"></View>
                <View className="w-4 h-4 bg-blue-400 rounded-full mr-8"></View>
                <View className="w-4 h-4 bg-blue-400 rounded-full"></View>
              </View>
            </View>
            <View>
              <Text className="text-lg font-medium text-gray-700 mb-2">不同尺寸示例</Text>
              <View className="flex-row items-end">
                <View className="w-8 h-8 bg-green-400 rounded mr-2"></View>
                <View className="w-12 h-12 bg-green-400 rounded mr-2"></View>
                <View className="w-16 h-16 bg-green-400 rounded mr-2"></View>
                <View className="w-20 h-20 bg-green-400 rounded"></View>
              </View>
            </View>
          </View>
        </View>

        {/* 按钮样式测试 */}
        <View className="mb-8">
          <Text className="text-2xl font-semibold text-gray-800 mb-4">按钮样式测试</Text>
          <View className="space-y-3">
            <TouchableOpacity className="bg-blue-600 px-6 py-3 rounded-lg">
              <Text className="text-white text-center font-semibold">主要按钮</Text>
            </TouchableOpacity>
            <TouchableOpacity className="bg-gray-200 px-6 py-3 rounded-lg">
              <Text className="text-gray-800 text-center font-semibold">次要按钮</Text>
            </TouchableOpacity>
            <TouchableOpacity className="border-2 border-blue-600 px-6 py-3 rounded-lg">
              <Text className="text-blue-600 text-center font-semibold">边框按钮</Text>
            </TouchableOpacity>
            <TouchableOpacity className="bg-red-500 px-6 py-3 rounded-full">
              <Text className="text-white text-center font-semibold">圆角按钮</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 卡片布局测试 */}
        <View className="mb-8">
          <Text className="text-2xl font-semibold text-gray-800 mb-4">卡片布局测试</Text>
          <View className="space-y-4">
            <View className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
              <Text className="text-xl font-bold text-gray-800 mb-2">卡片标题</Text>
              <Text className="text-gray-600 leading-6">
                这是一个使用 Tailwind CSS 样式的卡片组件，展示了阴影、圆角、内边距等样式效果。
              </Text>
            </View>
            <View className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6">
              <Text className="text-white text-xl font-bold mb-2">渐变卡片</Text>
              <Text className="text-purple-100 leading-6">
                这个卡片使用了渐变背景色，展示了 Tailwind CSS 的渐变功能。
              </Text>
            </View>
          </View>
        </View>

        {/* 文本样式测试 */}
        <View className="mb-8">
          <Text className="text-2xl font-semibold text-gray-800 mb-4">文本样式测试</Text>
          <View className="bg-white rounded-xl p-6 shadow-md">
            <Text className="text-3xl font-black text-gray-900 mb-2">超大标题</Text>
            <Text className="text-2xl font-bold text-gray-800 mb-2">大标题</Text>
            <Text className="text-xl font-semibold text-gray-700 mb-2">中标题</Text>
            <Text className="text-lg font-medium text-gray-600 mb-2">小标题</Text>
            <Text className="text-base text-gray-500 mb-2">正文内容</Text>
            <Text className="text-sm text-gray-400 mb-2">小字内容</Text>
            <Text className="text-xs text-gray-300">超小字内容</Text>
          </View>
        </View>

        {/* 布局测试 */}
        <View className="mb-8">
          <Text className="text-2xl font-semibold text-gray-800 mb-4">布局测试</Text>
          <View className="bg-white rounded-xl p-6 shadow-md">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-lg font-semibold text-gray-700">Flex 布局</Text>
              <View className="w-8 h-8 bg-blue-500 rounded-full"></View>
            </View>
            <View className="flex-row space-x-2 mb-4">
              <View className="flex-1 h-12 bg-red-200 rounded"></View>
              <View className="flex-1 h-12 bg-green-200 rounded"></View>
              <View className="flex-1 h-12 bg-blue-200 rounded"></View>
            </View>
            <View className="flex-col space-y-2">
              <View className="h-8 bg-yellow-200 rounded"></View>
              <View className="h-8 bg-purple-200 rounded"></View>
              <View className="h-8 bg-pink-200 rounded"></View>
            </View>
          </View>
        </View>

        {/* 状态指示器 */}
        <View className="mb-8">
          <Text className="text-2xl font-semibold text-gray-800 mb-4">状态指示器</Text>
          <View className="flex-row space-x-4">
            <View className="flex-1 bg-white rounded-xl p-4 shadow-md">
              <View className="flex-row items-center mb-2">
                <View className="w-3 h-3 bg-green-500 rounded-full mr-2"></View>
                <Text className="text-green-600 font-semibold">在线</Text>
              </View>
              <Text className="text-gray-600 text-sm">系统运行正常</Text>
            </View>
            <View className="flex-1 bg-white rounded-xl p-4 shadow-md">
              <View className="flex-row items-center mb-2">
                <View className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></View>
                <Text className="text-yellow-600 font-semibold">警告</Text>
              </View>
              <Text className="text-gray-600 text-sm">需要注意</Text>
            </View>
            <View className="flex-1 bg-white rounded-xl p-4 shadow-md">
              <View className="flex-row items-center mb-2">
                <View className="w-3 h-3 bg-red-500 rounded-full mr-2"></View>
                <Text className="text-red-600 font-semibold">错误</Text>
              </View>
              <Text className="text-gray-600 text-sm">需要处理</Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
