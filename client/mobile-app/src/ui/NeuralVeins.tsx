import { Animated, Easing } from "react-native";

export class NeuralVeins {
  pulseValue: Animated.Value;

  constructor() {
    this.pulseValue = new Animated.Value(0);
  }

  pulse(energyLevel: number) {
    Animated.timing(this.pulseValue, {
      toValue: energyLevel,
      duration: 500,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: false,
    }).start(() => {
      this.pulseValue.setValue(0);
    });
  }

  /**
   * Returns animated style you can apply to any component
   * Example: <Animated.View style={veins.getStyle()} />
   */
  getStyle() {
    return {
      opacity: this.pulseValue.interpolate({
        inputRange: [0, 1],
        outputRange: [0.2, 1],
      }),
      transform: [
        {
          scale: this.pulseValue.interpolate({
            inputRange: [0, 1],
            outputRange: [1, 1.06],
          }),
        },
      ],
    };
  }
}
