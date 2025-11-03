import { View, Animated, Easing } from "react-native";
import { useEffect, useRef } from "react";
import { styles } from "../assets/styles/home.styles";
import { COLORS } from "../constants/colors";

const LoadingSpinner = () => {
  // Create 4 animated values (for 4 circles)
  //  Define refs individually
  const circle1 = useRef(new Animated.Value(0)).current;
  const circle2 = useRef(new Animated.Value(0)).current;
  const circle3 = useRef(new Animated.Value(0)).current;
  const circle4 = useRef(new Animated.Value(0)).current;

  const animations = [circle1, circle2, circle3, circle4];

  useEffect(() => {
    animations.forEach((anim, index) => {
      const isOdd = index % 2 !== 0;

      const bounce = Animated.loop(
        Animated.sequence([
          Animated.timing(anim, {
            toValue: -15, // move up
            duration: 700,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0, // move down
            duration: 700,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      );

      // delay alternate circles (2 & 4)
      setTimeout(() => bounce.start(), isOdd ? 400 : 0);
    });
  }, [animations ]);
  return (
    <View style={styles.container}>
      <View style={styles.loadingContainer}>
        <View
          style={{ flexDirection: "row", justifyContent: "center", gap: 12 }}
        >
          {animations.map((anim, index) => (
            <Animated.View
              key={index}
              style={{
                width: 14,
                height: 14,
                borderRadius: 7,
                backgroundColor: COLORS.primary,
                transform: [{ translateY: anim }],
              }}
            />
          ))}
        </View>
      </View>
    </View>
  );
};

export default LoadingSpinner;
