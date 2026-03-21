import { StyleSheet } from "react-native";
import { s, vs } from "react-native-size-matters";
import { Colors } from "../../constant/Colors";

export const createHomeStyles = () => {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.background,
    },
    loginImage: {
      position: "absolute",
      bottom: -70,
      width: "100%",
      height: vs(350),
      borderRadius: 35,
      resizeMode: "cover",
    },

    titleHeader: {
      flexDirection: "row",
      alignItems: "center",
      //backgroundColor: "blue",
      paddingHorizontal: 20,
      paddingTop: 10,
    },

    titleText: {
      color: Colors.whiteText,
      fontWeight: "bold",
      fontSize: 35,
      marginRight: 10,
    },

    nikeIcon: {
      width: s(40),
      height: vs(40),
      resizeMode: "contain",
    },

    messageContainer: {
      //backgroundColor: "red",
      paddingHorizontal: 20,
    },
    messageText: {
      color: Colors.whiteText,
      fontSize: 15,
    },
    signInButton: {
      marginTop: 50,
      backgroundColor: Colors.surface,
      marginHorizontal: 20,
      paddingVertical: 20,
      paddingHorizontal: 20,
      borderRadius: 30,
    },
    signInFirstSection: {
      flexDirection: "row",
      justifyContent: "flex-start",
      alignItems: "center",
    },
    socialIcon: {
      width: s(33),
      height: vs(33),
      resizeMode: "contain",
      marginRight: 15,
    },
    signInText: {
      color: Colors.whiteText,
      fontSize: 20,
      fontWeight: "bold",
    },
    continueWithApple: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      flex: 1,
    },
    signInSecondSection: {
      marginTop: 5,
      paddingRight: 10,
    },
    subText: {
      color: Colors.subText,
      textAlign: "justify",
    },
    orSection: {
      marginTop: 30,
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
    },
    orText: {
      color: Colors.whiteText,
    },
    socialIconsContainer: {
      marginTop: 20,
      flexDirection: "row",
    },
    otherIcon: {
      width: s(30),
      height: vs(30),
      resizeMode: "contain",
    },
    iconButton: {
      backgroundColor: Colors.socialIconButton,
      justifyContent: "center",
      alignItems: "center",
      paddingVertical: vs(7),
      paddingHorizontal: s(10),
      borderRadius: 50,
      marginHorizontal: 10,
    },
  });

  return styles;
};
