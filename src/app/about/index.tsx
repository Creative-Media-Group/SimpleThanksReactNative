// import IsDarkMode from "@/components/CheckDarkMode";
import { FieldGroup, Host, Text, } from "@expo/ui";
import { Stack, useTheme } from "expo-router";
import * as Webbrowser from "expo-web-browser";
import { i18n } from "../../localisation/mylocalisation";

export default function About() {
    const theme = useTheme();
    const abouttext = i18n.t("about");

    return (
        <>
            <Stack.Title>{abouttext}</Stack.Title>
            <Host style={{ flex: 1 }}>
                <FieldGroup>
                    <Text textStyle={{ color: "blue" }} onPress={()=>{Webbrowser.openBrowserAsync("https://github.com/Creative-Media-Group/SimpleThanksReactNative")}}>GitHub</Text>
                </FieldGroup>
            </Host>
        </>
    )
}