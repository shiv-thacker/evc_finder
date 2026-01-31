import { View, Text, StyleSheet, Image, TouchableOpacity, Alert, Platform } from "react-native";
import React, { useCallback } from "react";
import Colors from "../../Utils/Colors";
import * as WebBrowser from "expo-web-browser";
import { useSSO } from "@clerk/clerk-expo";
import { useWarmUpBrowser } from "../../../hooks/useWarmUpBrowser";
import { horizontalScale, verticalScale } from "../../Utils/Dimensions";
import * as Linking from "expo-linking";

WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen() {
  useWarmUpBrowser();

  const { startSSOFlow } = useSSO();

  const onPress = useCallback(async () => {
    try {
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy: "oauth_google",
        redirectUrl: Linking.createURL("/"),
      });

      if (createdSessionId) {
        setActive({ session: createdSessionId });
      }
    } catch (err) {
      console.error("OAuth error", err);
      if (Platform.OS === "ios") {
        Alert.alert("Login Error", "Failed to sign in. Please try again.");
      }
    }
  }, [startSSOFlow]);

  return (
    <View style={styles.container}>
      <Image
        style={styles.logoImage}
        source={require("../../../assets/Images/evlogo.png")}
      />

      <Image
        source={require("../../../assets/Images/ev-vehicle.png")}
        style={styles.bgImage}
      />

      <View style={styles.contentContainer}>
        <Text style={styles.heading}>
          Your ultimate EV charging Station Finder app
        </Text>
        <Text style={styles.desc}>
          Find EV charging Station near you, plan trip and so much more in just
          one click
        </Text>
        <TouchableOpacity style={styles.buttons} onPress={onPress}>
          <Text style={styles.buttonText}>
            Login with Google
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    marginTop: 80,
  },
  logoImage: {
    width: horizontalScale(200),
    height: verticalScale(80),
    resizeMode: "stretch",
  },
  bgImage: {
    width: "100%",
    height: verticalScale(240),
    marginTop: 20,
    objectFit: "cover",
  },
  contentContainer: {
    padding: 20,
  },
  heading: {
    fontSize: 25,
    fontFamily: "outfit-bold",
    textAlign: "center",
    marginTop: 20,
  },
  desc: {
    fontSize: 17,
    fontFamily: "outfit",
    textAlign: "center",
    marginTop: 15,
    color: Colors.GRAY,
  },
  buttons: {
    backgroundColor: Colors.PRIMARY,
    padding: 16,
    display: "flex",
    borderRadius: 99,
    marginTop: 40,
  },
  buttonText: {
    color: Colors.WHITE,
    textAlign: "center",
    fontFamily: "outfit",
    fontSize: 17,
  },
});
