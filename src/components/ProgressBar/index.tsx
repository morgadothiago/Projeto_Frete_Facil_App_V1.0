import { useEffect, useRef } from "react";
import { Animated, DimensionValue, View, ViewStyle } from "react-native";
import { styles } from "./styles";

interface IProgressBarProps {
  progress: number;
  duration?: number;
  width?: DimensionValue;
  color?: string;
  style?: ViewStyle;
  onComplete?: () => void;
}

export default function ProgressBar({
  progress,
  duration = 3000,
  width = "80%",
  color = "#2E6A8E",
  style,
  onComplete,
}: IProgressBarProps) {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: progress,
      duration,
      useNativeDriver: false,
    }).start(({ finished }) => {
      if (finished && progress >= 1) {
        onComplete?.();
      }
    });
  }, [progress, duration, onComplete]);

  return (
    <View style={[styles.track, { width }, style]}>
      <Animated.View
        style={[
          styles.fill,
          {
            backgroundColor: color,
            width: animatedValue.interpolate({
              inputRange: [0, 1],
              outputRange: ["0%", "100%"],
            }),
          },
        ]}
      />
    </View>
  );
}
