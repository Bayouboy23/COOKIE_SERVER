import React from "react";
import { Image, View } from "react-native";

export default function AvatarDisplay({ size = 200 }) {
  return (
    <View>
      <Image
        source={require("../assets/images/avatars/avatar_happy.png")}
        style={{ width: size, height: size, borderRadius: size / 2 }}
        resizeMode="contain"
      />
    </View>
  );
}


