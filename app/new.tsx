import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';
import { router } from 'expo-router';
import { useTasks } from '../src/context/TasksContext';

export default function NewTaskScreen() {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const { tasks, addTask } = useTasks();

  const handleSave = () => {
    const cleanTitle = title.trim();

    if (!cleanTitle) {
      setError('Please enter a task title.');
      return;
    }

    const alreadyExists = tasks.some(
      (task) =>
        task.title.toLowerCase() === cleanTitle.toLowerCase()
    );

    if (alreadyExists) {
      setError('This task already exists.');
      return;
    }

    setError('');
    addTask(cleanTitle);
    setTitle('');
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Create a New Task</Text>

      <Text style={styles.label}>Task Title</Text>

      <TextInput
        style={[styles.input, error ? styles.inputError : null]}
        placeholder="Enter your task..."
        value={title}
        onChangeText={(text) => {
          setTitle(text);
          setError('');
        }}
        returnKeyType="done"
        onSubmitEditing={handleSave}
      />

      {error ? (
        <Text style={styles.error} accessibilityRole="alert">
          {error}
        </Text>
      ) : null}

      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.pressed,
        ]}
        onPress={handleSave}
      >
        <Text style={styles.buttonText}>Save Task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#F5F7FB',
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#172554',
    marginTop: 30,
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 12,
  },
  inputError: {
    borderColor: '#DC2626',
    borderWidth: 2,
  },
  error: {
    color: '#DC2626',
    fontSize: 14,
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 12,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
