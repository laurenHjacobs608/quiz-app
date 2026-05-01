import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Question from "./components/Question";
import Summary from "./components/Summary";

const Stack = createNativeStackNavigator();

const data = [
  {
    prompt: "Who was the first President of the United States?",
    type: "multiple-choice",
    choices: ["Benjamin Franklin", "Abraham Lincoln", "George Washington", "Beyonce"],
    correct: 2,
  },
  {
    prompt: "What color is a school bus?",
    type: "multiple-answer",
    choices: ["Yellow", "White", "Black", "Purple"],
    correct: 0,
  },
  {
    prompt: "An octopus has three hearts.",
    type: "true-false",
    choices: ["False", "True"],
    correct: 1,
  },
  {
    prompt: "What gets wetter the more it dries?",
    type: "multiple-choice",
    choices: ["Blanket", "Towel", "T-Shirt", "Jeans"],
    correct: 1,
  },
];

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>

        <Stack.Screen name="Question">
          {(props) => (
            <Question
              {...props}
              data={data}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Summary">
          {(props) => (
            <Summary
              {...props}
              data={data}
            />
          )}
        </Stack.Screen>

      </Stack.Navigator>
    </NavigationContainer>
  );
}