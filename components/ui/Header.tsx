import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export const Header = ({ children }: { children: React.ReactNode }) => {
  const insets = useSafeAreaInsets();
  return <View className="w-full" style={{ paddingTop: insets.top }}>{children}</View>;
};
