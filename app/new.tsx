import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { useTasks } from '../src/context/TasksContext';

export default function NewTaskScreen() {
  const [title, setTitle] = useState('');
  const { tasks, addTask } = useTasks();

  const handleSave = () => {
    const cleanTitle = title.trim();

    if (!cleanTitle) {
      Alert.alert('Empty task', 'Please enter a task title.');
      return;
    }

    if (tasks.some(task =>
      task.title.toLowerCase() === cleanTitle.toLowerCase()
    )) {
      Alert.alert('Duplicate task', 'This task already exists.');
      return;
    }

    addTask(cleanTitle);
    setTitle('');
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Create a New Task</Text>
      <Text style={styles.label}>Task Title</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your task..."
        value={title}
        onChangeText={setTitle}
        returnKeyType="done"
        onSubmitEditing={handleSave}
      />

      <Pressable
        onPress={handleSave}
        style={({ pressed }) => [
          styles.button,
          pressed && { opacity: 0.7 },
        ]}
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
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 12,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
