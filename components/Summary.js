import React from "react";
import { View, Text } from "react-native";

export default function Summary({ route, data }) {
  const answers = route.params?.answers || [];

  const score = data.reduce((total, q, i) => {
    const user = answers[i] || [];

    const correct = Array.isArray(q.correct)
      ? q.correct
      : [q.correct];

    const isCorrect =
      JSON.stringify([...user].sort()) ===
      JSON.stringify([...correct].sort());

    return total + (isCorrect ? 1 : 0);
  }, 0);

  return (
    <View style={{ padding: 20 }}>
      <Text testID="total">Score: {score}</Text>

      {data.map((q, i) => {
        const user = answers[i] || [];
        const correct = Array.isArray(q.correct)
          ? q.correct
          : [q.correct];

        const isCorrect =
          JSON.stringify([...user].sort()) ===
          JSON.stringify([...correct].sort());

        return (
          <View key={i}>
            <Text>{q.prompt}</Text>
            <Text style={{ fontWeight: isCorrect ? "bold" : "normal" }}>
              Correct Answer: {correct.map((c) => q.choices[c]).join(", ")}
            </Text>
          </View>
        );
      })}
    </View>
  );
}