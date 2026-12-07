import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { RIDDLES } from './src/data/riddles';
import { RiddleStage } from './src/components/RiddleStage';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const handleNextRiddle = (wasCorrect: boolean) => {
    if (wasCorrect) {
      setScore((prev) => prev + 1);
    }

    if (currentIndex + 1 < RIDDLES.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setScore(0);
    setIsFinished(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      {!isFinished ? (
        <RiddleStage
          riddle={RIDDLES[currentIndex]}
          stepIndex={currentIndex}
          totalSteps={RIDDLES.length}
          onNextRiddle={handleNextRiddle}
        />
      ) : (
        <View style={styles.summaryContainer}>
          <Text style={styles.summaryTitle}>Koniec gry!</Text>
          <Text style={styles.summaryScore}>
            Poprawne odpowiedzi: {score} / {RIDDLES.length}
          </Text>
          <TouchableOpacity style={styles.restartButton} onPress={handleRestart}>
            <Text style={styles.restartText}>Zagraj ponownie</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e2e8f0',
  },
  summaryContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  summaryTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 10,
  },
  summaryScore: {
    fontSize: 18,
    color: '#334155',
    marginBottom: 20,
  },
  restartButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
  },
  restartText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
  },
});