import { Animated, Easing } from "react-native";

export class EyeLens {
  lensShift: Animated.Value;

  constructor() {
    this.lensShift = new Animated.Value(0);
  }

  shift(emotion: string) {
    let target = 0;

    switch (emotion) {
      case "happy":
        target = 1;
        break;
      case "sad":
        target = 0.2;
        break;
      case "angry":
        target = 0.8;
        break;
      case "curious":
        target = 0.5;
        break;
      default:
        target = 0.4;
    }

    Animated.timing(this.lensShift, {
      toValue: target,
      duration: 450,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: false,
    }).start();
  }

  getStyle() {
    return {
      opacity: this.lensShift.interpolate({
        inputRange: [0, 1],
        outputRange: [0.5, 1],
      }),
      transform: [
        {
          scale: this.lensShift.interpolate({
            inputRange: [0, 1],
            outputRange: [1, 1.1],
          }),
        },
      ],
    };
  }
}
