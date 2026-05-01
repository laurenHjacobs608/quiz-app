import React, { useState } from "react";
import { View, Text, Button } from "react-native";
import { ButtonGroup } from "@rneui/themed";

export default function Question({ navigation, route, data }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState([]);

  const question = data[index];

  const toggleSelect = (i) => {
    if (question.type === "multiple-answer") {
      setSelected((prev) =>
        prev.includes(i)
          ? prev.filter((x) => x !== i)
          : [...prev, i]
      );
    } else {
      setSelected([i]);
    }
  };

  const nextQuestion = () => {
    const newAnswers = [...answers, selected];

    // LAST QUESTION → GO TO SUMMARY
    if (index === data.length - 1) {
      navigation.navigate("Summary", {
        data,
        answers: newAnswers,
      });
      return;
    }

    // NEXT QUESTION
    setAnswers(newAnswers);
    setIndex(index + 1);
    setSelected([]);
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18, marginBottom: 20 }}>
        {question.prompt}
      </Text>

      <ButtonGroup
        testID="choices"
        buttons={question.choices}
        vertical
        selectedIndexes={selected}
        onPress={toggleSelect}
      />

      <Button
        testID="next-question"
        title="Next Question"
        onPress={nextQuestion}
      />
    </View>
  );
}