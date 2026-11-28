import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useTasks } from '../../src/context/TasksContext';
export function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
  ];
}

export default function TaskDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks, deleteTask } = useTasks();

  const task = tasks.find(
    (item) => String(item.id) === id
  );

  if (!task) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Task not found</Text>

        <Text style={styles.subtitle}>
          This task does not exist or has been deleted.
        </Text>

        <Pressable
          style={styles.button}
          onPress={() => router.replace('/')}
        >
          <Text style={styles.buttonText}>Back to Tasks</Text>
        </Pressable>
      </View>
    );
  }

  const handleDelete = () => {
    deleteTask(task.id);
    router.replace('/');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>TASK DETAILS</Text>

      <View style={styles.card}>
        <Text style={styles.title}>{task.title}</Text>
        <Text style={styles.subtitle}>
          Task ID: {task.id}
        </Text>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.deleteButton,
          pressed && styles.pressed,
        ]}
        onPress={handleDelete}
      >
        <Text style={styles.buttonText}>Delete Task</Text>
      </Pressable>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.pressed,
        ]}
        onPress={() => router.back()}
      >
        <Text style={styles.buttonText}>Back to List</Text>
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
  label: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#64748B',
    marginTop: 30,
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 16,
    marginBottom: 28,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#172554',
  },
  subtitle: {
    fontSize: 15,
    color: '#64748B',
    marginTop: 12,
  },
  deleteButton: {
    backgroundColor: '#DC2626',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    minHeight: 48,
    justifyContent: 'center',
    marginBottom: 14,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    minHeight: 48,
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  pressed: {
    opacity: 0.7,
  },
});
