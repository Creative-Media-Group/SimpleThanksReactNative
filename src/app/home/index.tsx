import { useAudioPlayer } from "expo-audio";
import * as Clipboard from 'expo-clipboard';
import * as Device from 'expo-device';
import { Alert, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import IsDarkMode from "../../components/CheckDarkMode";
import CustomButton from "../../components/CustomButton";
import { fathersday, happybirthday, happyfathersday, happymotersday, motersday, text } from "../../localisation/text";


const platform = Device.osName?.toLowerCase();
function myalert(title: string, message: string) {
  if (platform === "android") {
    Alert.alert(title, message)
  } else {
    alert(message)
  }
}

const audiosrc = require("../../../assets/sounds/happy-birthday-whistled.wav")

export default function HomeIndex() {
  const { width, height } = useWindowDimensions();
  const isDark = IsDarkMode();
  const styles = StyleSheet.create({
    bg: {
      flex: 1,
      resizeMode: "cover",
      width: width,
      height: height,
    },
    topview: {
      flex: 1,
      alignItems: "center",
    },
    bottomview: {
      flex: 1,
      width: "100%",
      paddingEnd: 10,
    },
    title: {
      flex: 1,
      fontSize: 50,
      fontWeight: "bold",
      color: isDark ? "white" : "black",
    },
    safeareaview: {
      flex: 1,
    },
    contentcontainer: { gap: 10, padding: 10, alignItems: "center" },
    button: { width: "100%" }
  });
  const player = useAudioPlayer(audiosrc)

  const playaudio = () => {
    player.seekTo(0);
    player.play()
  }
  const funcmothersday = () => {
    return myalert(motersday, happymotersday)
  }
  const funcfathersday = () => {
    return myalert(fathersday, happyfathersday)
  }

  const copyToClipboard = async (text: string) => {
    await Clipboard.setStringAsync(text);
  };

  return (
    <SafeAreaView style={styles.safeareaview}>
      <View style={styles.topview}>
        <Text style={styles.title}>{text}</Text>
      </View>
      <ScrollView style={styles.bottomview} contentContainerStyle={styles.contentcontainer}>
        <View style={styles.button}>
          <CustomButton onPress={() => playaudio()} title={happybirthday} onLongPress={() => { copyToClipboard(happybirthday) }} />
        </View>
        <View style={styles.button}>
          <CustomButton onPress={() => funcmothersday()} title={happymotersday} onLongPress={() => { }} />
        </View>
        <View style={styles.button}>
          <CustomButton onPress={() => funcfathersday()} title={happyfathersday} onLongPress={() => { }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
