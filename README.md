## Bluetooth（Expo + React Native）

一个基于 Expo Router 的 React Native 项目，集成了 NativeWind（Tailwind CSS）用于样式开发，并预置了蓝牙相关的原生工程配置（iOS/Android）。当前首页为 Tailwind CSS 功能演示页，便于快速验证样式能力与组件外观。

### 目录
- **项目特性**
- **环境要求**
- **快速开始**
- **脚本命令**
- **样式开发（Tailwind/NativeWind）**
- **项目结构**
- **平台注意事项（iOS/Android）**
- **常见问题（FAQ）**
- **贡献与规范**

### 项目特性
- **Expo Router**：基于文件系统的路由，开发体验一致。
- **NativeWind**：在 React Native 中使用 Tailwind CSS 类名进行样式编写。
- **跨平台**：iOS、Android、Web 三端运行（Web 主要用于样式预览与基本交互）。
- **示例丰富**：首页包含颜色、间距、按钮、卡片、文本与布局等 Tailwind 演示。

### 环境要求
- Node.js 18+（建议使用 18 LTS 或更高）
- npm 9+（或与 Node 版本匹配的稳定版本）
- Xcode（iOS 开发/运行所需）
- Android Studio（Android 开发/运行所需）
- CocoaPods（macOS 下为 iOS 原生依赖管理）

### 快速开始
1. 安装依赖：
   ```bash
   npm install
   ```
2. 启动开发服务：
   ```bash
   npm run start
   ```
3. 运行到平台：
   ```bash
   npm run ios
   npm run android
   npm run web
   ```

> 提示：首次 iOS 运行可能会触发 Pods 安装与构建，耗时较久属正常现象。

### 脚本命令
```bash
npm run start     # 启动 Expo 开发服务器
npm run ios       # 运行 iOS（需要 Xcode 与模拟器/真机）
npm run android   # 运行 Android（需要 Android Studio/模拟器）
npm run web       # 运行 Web 预览
npm run lint      # 执行 ESLint
```

### 样式开发（Tailwind/NativeWind）
- 已集成 `nativewind` 与 `tailwindcss`，核心配置：
  - `global.css`：包含 `@tailwind base; @tailwind components; @tailwind utilities;`
  - `tailwind.config.js`：已配置 `content` 指向 `app/` 与 `components/`，并启用 `nativewind/preset`
- 在 React Native 组件上直接使用 `className`：
  ```tsx
  <View className="bg-blue-600 px-4 py-2 rounded-lg">
    <Text className="text-white font-semibold">按钮</Text>
  </View>
  ```
- 示例页面：`app/(tabs)/index.tsx`（已内置颜色、间距、按钮、卡片、文本、布局演示）

### 项目结构（节选）
```
app/               # Expo Router 页面目录
  (tabs)/
    index.tsx      # 首页（Tailwind 演示）
components/        # 复用组件
constants/         # 常量与主题
ios/               # iOS 原生工程（包含蓝牙相关配置/权限）
android/           # Android 原生工程
global.css         # Tailwind 入口
tailwind.config.js # Tailwind 配置（含 nativewind preset）
```

### 平台注意事项（iOS/Android）
- iOS：
  - 请确保已安装 CocoaPods，并在首次构建时完成依赖安装。
  - 如涉及蓝牙功能，需在 `Info.plist` 中配置相关权限描述（如 `NSBluetoothAlwaysUsageDescription` 等）。
- Android：
  - 运行前需安装并配置 Android SDK/模拟器。
  - 如涉及蓝牙功能，需在 `AndroidManifest.xml` 中声明所需权限与特性。

### 常见问题（FAQ）
- 样式未生效或类名不识别：
  1) 确认组件上使用的是 `className`（非 `style`）。
  2) 检查 `tailwind.config.js` 的 `content` 是否包含对应目录。
  3) 清缓存重启 Metro：
     ```bash
     rm -rf .expo .expo-shared node_modules/.cache
     npm run start -- --clear
     ```
- iOS 构建缓慢或失败：
  - 确认 Xcode 版本、CocoaPods 环境正常，必要时在 `ios/` 下执行：
    ```bash
    cd ios && pod install && cd ..
    ```

### 贡献与规范
- 代码风格：TypeScript + ESLint，命名清晰、可读性优先。
- 提交：建议使用语义化提交信息（如 feat/fix/docs/chore 等）。
- 分支：功能分支开发，合并前请确保无 ESLint 报错与基本功能自测通过。

如需进一步完善蓝牙业务或页面结构，请在 Issue/PR 中说明需求与场景。欢迎贡献！

 