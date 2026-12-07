import { useCallback } from 'react';
import {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

export function useOutcomeAnimation() {
  const scale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const rotation = useSharedValue(0);

  const playSuccessAnimation = useCallback(() => {
    translateX.value = 0;
    scale.value = withSequence(
      withSpring(1.08, { damping: 6, stiffness: 180 }),
      withSpring(1, { damping: 10 })
    );
    rotation.value = withSequence(
      withTiming(-3, { duration: 90 }),
      withTiming(3, { duration: 90 }),
      withTiming(0, { duration: 90 })
    );
  }, [scale, translateX, rotation]);

  const playFailureAnimation = useCallback(() => {
    rotation.value = 0;
    scale.value = withSequence(
      withTiming(0.96, { duration: 100 }),
      withTiming(1, { duration: 120 })
    );
    translateX.value = withSequence(
      withTiming(-14, { duration: 65 }),
      withTiming(14, { duration: 65 }),
      withTiming(-10, { duration: 65 }),
      withTiming(10, { duration: 65 }),
      withTiming(0, { duration: 65 })
    );
  }, [scale, translateX, rotation]);

  const resetAnimation = useCallback(() => {
    scale.value = withTiming(1, { duration: 150 });
    translateX.value = withTiming(0, { duration: 150 });
    rotation.value = withTiming(0, { duration: 150 });
  }, [scale, translateX, rotation]);

  const animatedCardStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { scale: scale.value },
      { rotate: `${rotation.value}deg` },
    ],
  }));

  return {
    animatedCardStyle,
    playSuccessAnimation,
    playFailureAnimation,
    resetAnimation,
  };
}