import { useEffect, useState, useCallback } from 'react';
import {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withTiming,
  withRepeat,
} from 'react-native-reanimated';
import { useAudioPlayer } from 'expo-audio';

export function useCountdownTimer(
  initialSeconds: number,
  isPaused: boolean,
  riddleKey: number,
  onTimeout?: () => void
) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isDevoured, setIsDevoured] = useState(false);

  // Odtwarzacz dźwięku (dodaj plik assets/chomping.mp3 do projektu lub podmień ścieżkę)
  const player = useAudioPlayer(require('../../assets/chomping.mp3'));

  const jawScale = useSharedValue(1);
  const devourOpacity = useSharedValue(0);
  const shakeX = useSharedValue(0);

  const triggerDevourEffect = useCallback(() => {
    setIsDevoured(true);
    try {
      player.seekTo(0);
      player.play();
    } catch {
      // Pomijamy błąd, jeśli plik dźwiękowy nie jest jeszcze dodany lokalnie
    }

    devourOpacity.value = withTiming(1, { duration: 250 });
    jawScale.value = withRepeat(
      withSequence(
        withTiming(1.22, { duration: 160 }),
        withTiming(0.85, { duration: 160 })
      ),
      4,
      true
    );
    shakeX.value = withRepeat(
      withSequence(
        withTiming(-12, { duration: 70 }),
        withTiming(12, { duration: 70 })
      ),
      6,
      true
    );

    onTimeout?.();
  }, [devourOpacity, jawScale, shakeX, onTimeout, player]);

  useEffect(() => {
    setSecondsLeft(initialSeconds);
    setIsDevoured(false);
    jawScale.value = 1;
    devourOpacity.value = 0;
    shakeX.value = 0;
  }, [initialSeconds, riddleKey, jawScale, devourOpacity, shakeX]);

  useEffect(() => {
    if (isPaused || isDevoured) return;

    if (secondsLeft <= 0) {
      triggerDevourEffect();
      return;
    }

    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [secondsLeft, isPaused, isDevoured, triggerDevourEffect]);

  const devourOverlayStyle = useAnimatedStyle(() => ({
    opacity: devourOpacity.value,
    transform: [{ translateX: shakeX.value }, { scale: jawScale.value }],
  }));

  return {
    secondsLeft,
    isDevoured,
    devourOverlayStyle,
  };
}