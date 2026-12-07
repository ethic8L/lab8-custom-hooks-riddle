import React, { useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
} from 'react-native';
import Animated from 'react-native-reanimated';
import { RiddleItem } from '../data/riddles';
import { useAnswerValidation } from '../hooks/useAnswerValidation';
import { useScreenOrientation } from '../hooks/useScreenOrientation';
import { useCountdownTimer } from '../hooks/useCountdownTimer';
import { useOutcomeAnimation } from '../hooks/useOutcomeAnimation';

interface RiddleStageProps {
  riddle: RiddleItem;
  stepIndex: number;
  totalSteps: number;
  onNextRiddle: (wasCorrect: boolean) => void;
}

export function RiddleStage({
  riddle,
  stepIndex,
  totalSteps,
  onNextRiddle,
}: RiddleStageProps) {
  const {
    inputValue,
    setInputValue,
    isCorrect,
    validate,
    resetValidation,
  } = useAnswerValidation(riddle.acceptedAnswers);

  const {
    isLandscape,
    containerLayoutStyle,
    contentColumnStyle,
    hintImageStyle,
  } = useScreenOrientation();

  const {
    animatedCardStyle,
    playSuccessAnimation,
    playFailureAnimation,
    resetAnimation,
  } = useOutcomeAnimation();

  const { secondsLeft, isDevoured, devourOverlayStyle } = useCountdownTimer(
    riddle.timeLimitSeconds,
    isCorrect === true,
    riddle.id
  );

  useEffect(() => {
    resetValidation();
    resetAnimation();
  }, [riddle.id, resetValidation, resetAnimation]);

  const handleCheckAnswer = () => {
    if (isDevoured || !inputValue.trim()) return;
    const result = validate();
    if (result) {
      playSuccessAnimation();
    } else {
      playFailureAnimation();
    }
  };

  const imageElement = (
    <View style={isLandscape ? styles.landscapeImageWrapper : undefined}>
      <Image
        source={{ uri: riddle.imageUri }}
        style={hintImageStyle}
        resizeMode="cover"
      />
      <Text style={styles.hintCaption}>{riddle.hintLabel}</Text>
    </View>
  );

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <Animated.View style={[styles.card, animatedCardStyle]}>
        <View style={styles.topBar}>
          <Text style={styles.stepText}>
            Zagadka {stepIndex + 1} / {totalSteps}
          </Text>
          <Text
            style={[
              styles.timerText,
              secondsLeft <= 5 && styles.timerDanger,
            ]}
          >
            Czas: {secondsLeft}s
          </Text>
        </View>

        <Text style={styles.orientationBadge}>
          Orientacja: {isLandscape ? 'Pozioma (obraz po prawej)' : 'Pionowa (obraz u góry)'}
        </Text>

        <View style={containerLayoutStyle}>
          {!isLandscape && imageElement}

          <View style={contentColumnStyle}>
            <Text style={styles.questionText}>{riddle.question}</Text>

            <TextInput
              style={styles.input}
              placeholder="Wpisz odpowiedź..."
              placeholderTextColor="#888"
              value={inputValue}
              onChangeText={setInputValue}
              editable={!isDevoured && isCorrect !== true}
              onSubmitEditing={handleCheckAnswer}
              returnKeyType="done"
            />

            {isCorrect !== true && !isDevoured && (
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={handleCheckAnswer}
              >
                <Text style={styles.buttonText}>Sprawdź odpowiedź</Text>
              </TouchableOpacity>
            )}

            {isCorrect === false && !isDevoured && (
              <Text style={styles.errorText}>
                Niepoprawna odpowiedź — spróbuj jeszcze raz!
              </Text>
            )}

            {isCorrect === true && (
              <View style={styles.successBox}>
                <Text style={styles.successText}>Świetnie! Poprawna odpowiedź.</Text>
                <TouchableOpacity
                  style={styles.nextButton}
                  onPress={() => onNextRiddle(true)}
                >
                  <Text style={styles.buttonText}>
                    {stepIndex + 1 < totalSteps ? 'Następna zagadka →' : 'Zakończ grę'}
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            {isDevoured && (
              <View style={styles.devouredBox}>
                <Text style={styles.devouredTitle}>
                  CZAS MINĄŁ — POTWÓR CIĘ POŻARŁ!
                </Text>
                <TouchableOpacity
                  style={styles.nextButton}
                  onPress={() => onNextRiddle(false)}
                >
                  <Text style={styles.buttonText}>
                    {stepIndex + 1 < totalSteps ? 'Przejdź dalej →' : 'Zobacz podsumowanie'}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {isLandscape && imageElement}
        </View>

        {isDevoured && (
          <Animated.View
            pointerEvents="none"
            style={[styles.devourOverlay, devourOverlayStyle]}
          >
            <Text style={styles.devourEmoji}>👹</Text>
          </Animated.View>
        )}
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    position: 'relative',
    overflow: 'hidden',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  stepText: {
    fontWeight: '700',
    fontSize: 15,
    color: '#334155',
  },
  timerText: {
    fontWeight: '700',
    fontSize: 15,
    color: '#0f766e',
  },
  timerDanger: {
    color: '#dc2626',
  },
  orientationBadge: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 12,
  },
  landscapeImageWrapper: {
    alignItems: 'center',
  },
  hintCaption: {
    fontSize: 12,
    color: '#475569',
    marginBottom: 10,
    fontStyle: 'italic',
  },
  questionText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#0f172a',
    marginBottom: 12,
    backgroundColor: '#f8fafc',
  },
  primaryButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  nextButton: {
    backgroundColor: '#059669',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 15,
  },
  errorText: {
    color: '#dc2626',
    marginTop: 10,
    fontWeight: '600',
  },
  successBox: {
    marginTop: 12,
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#ecfdf5',
  },
  successText: {
    color: '#065f46',
    fontWeight: '700',
  },
  devouredBox: {
    marginTop: 12,
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#fef2f2',
  },
  devouredTitle: {
    color: '#991b1b',
    fontWeight: '800',
  },
  devourOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(127, 29, 29, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  devourEmoji: {
    fontSize: 96,
  },
});