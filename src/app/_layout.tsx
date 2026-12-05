import { DarkTheme, DefaultTheme, Icon, Label, ThemeProvider } from "expo-router";
import { NativeTabs } from 'expo-router/native-tabs';
import { useColorScheme } from "react-native";
import { i18n } from "../localisation/mylocalisation";

export default function RootLayout() {
  let title = i18n.t("title")
  let about = i18n.t("about")
  const colorScheme = useColorScheme()
  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <NativeTabs blurEffect="systemDefault">
        <NativeTabs.Trigger name="index">
          <Label>{title}</Label>
          <Icon sf="house.fill" md="home" />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="about">
          <Icon sf="info" md="info" />
          <Label>{about}</Label>
        </NativeTabs.Trigger>
      </NativeTabs>
    </ThemeProvider>
  );
}
