import { Stack } from "expo-router";
import { headerbar_home_title } from "../../localisation/text";

export default function HomeLayout() {
    return <Stack screenOptions={{ title: headerbar_home_title }} />
}