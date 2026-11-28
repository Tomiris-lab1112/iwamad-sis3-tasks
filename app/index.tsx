import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import { useTasks, Task } from '../src/context/TasksContext';

type TaskRowProps = {
  task: Task;
  selected: boolean;
  onSelect: () => void;
  onUnselect: () => void;
  onDelete: () => void;
};

function TaskRow({
  task,
  selected,
  onSelect,
  onUnselect,
  onDelete,
}: TaskRowProps) {
  const opacity = useRef(new Animated.Value(0)).current;
  const moveY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 450,
        useNativeDriver: true,
      }),
      Animated.timing(moveY, {
        toValue: 0,
        duration: 450,
        useNativeDriver: true,
      }),
    ]).start();
  }, [opacity, moveY]);

  return (
    <Animated.View
      style={[
        styles.row,
        {
          opacity,
          transform: [{ translateY: moveY }],
        },
      ]}
    >
      <Swipeable
        friction={2}
        rightThreshold={60}
        renderRightActions={() => (
          <Pressable
            style={styles.swipeDelete}
            onPress={onDelete}
          >
            <Text style={styles.swipeDeleteText}>
              Delete
            </Text>
          </Pressable>
        )}
      >
        <Pressable
          style={({ pressed }) => [
            styles.task,
            pressed && styles.pressed,
            selected && styles.selectedTask,
          ]}
          delayLongPress={450}
          onLongPress={onSelect}
          onPress={() => {
            if (selected) {
              onUnselect();
              return;
            }

            router.push({
              pathname: '/tasks/[id]',
              params: { id: String(task.id) },
            });
          }}
        >
          <Text style={styles.taskTitle}>
            {task.title}
          </Text>

          <Pressable
            style={styles.deleteButton}
            onPress={(event) => {
              event.stopPropagation();
              onDelete();
            }}
          >
            <Text style={styles.deleteText}>
              Delete
            </Text>
          </Pressable>
        </Pressable>
      </Swipeable>
    </Animated.View>
  );
}

export default function HomeScreen() {
  const { tasks, deleteTask } = useTasks();
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const handleDelete = (id: number) => {
    deleteTask(id);

    if (selectedId === id) {
      setSelectedId(null);
    }
  };

  return (
    <SafeAreaView
      style={styles.container}
      edges={['top', 'bottom']}
    >
      <Text style={styles.title}>
        My Task Manager
      </Text>

      <Text style={styles.subtitle}>
        You have {tasks.length} tasks
      </Text>

      <Text style={styles.hint}>
        Swipe left to delete • Hold to select
      </Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => String(item.id)}
        extraData={selectedId}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No tasks yet. Add your first task!
          </Text>
        }
        renderItem={({ item }) => (
          <TaskRow
            task={item}
            selected={selectedId === item.id}
            onSelect={() => setSelectedId(item.id)}
            onUnselect={() => setSelectedId(null)}
            onDelete={() => handleDelete(item.id)}
          />
        )}
      />

      <Pressable
        style={({ pressed }) => [
          styles.addButton,
          pressed && styles.pressed,
        ]}
        onPress={() => router.push('/new')}
      >
        <Text style={styles.addText}>
          + Add New Task
        </Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#172554',
    marginTop: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748B',
    marginTop: 6,
    marginBottom: 8,
  },
  hint: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 20,
  },
  row: {
    marginBottom: 12,
    borderRadius: 12,
    overflow: 'hidden',
  },
  task: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 64,
  },
  selectedTask: {
    borderWidth: 2,
    borderColor: '#2563EB',
    backgroundColor: '#EFF6FF',
  },
  taskTitle: {
    fontSize: 16,
    color: '#1E293B',
    flex: 1,
    marginRight: 12,
  },
  deleteButton: {
    backgroundColor: '#FEE2E2',
    padding: 10,
    borderRadius: 8,
  },
  deleteText: {
    color: '#DC2626',
    fontWeight: '600',
  },
  swipeDelete: {
    backgroundColor: '#DC2626',
    width: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  swipeDeleteText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  empty: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 60,
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#2563EB',
    padding: 18,
    borderRadius: 14,
    alignItems: 'center',
    minHeight: 48,
    justifyContent: 'center',
    marginBottom: 16,
  },
  addText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  pressed: {
    opacity: 0.7,
  },
});
