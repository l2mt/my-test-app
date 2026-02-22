import { Stack } from 'expo-router';

export default function PersonalExpensesLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen
        name="add-expense"
        options={{
          presentation: 'modal',
          headerShown: false,
        }}
      />
      <Stack.Screen name="[expenseId]" options={{ headerShown: false }} />
    </Stack>
  );
}
