// page.tsx
'use client';

import {
  Button,
  Card,
  Container,
  Group,
  rem,
  Stack,
  Text,
  TextInput,
  Title,
  UnstyledButton,
  Center,
  Badge,
} from '@mantine/core';
import { IconPlus, IconStar } from '@tabler/icons-react';
import { useState } from 'react';
import { Todo } from './Todo';

interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  category: 'personal' | 'work' | 'urgent';
  createdAt: Date;
}

const initialTodos: TodoItem[] = [
  {
    id: '1',
    text: 'Design new landing page mockups',
    completed: false,
    priority: 'high',
    category: 'work',
    createdAt: new Date('2024-01-15')
  },
  {
    id: '2',
    text: 'Review quarterly budget reports',
    completed: true,
    priority: 'medium',
    category: 'work',
    createdAt: new Date('2024-01-14')
  },
  {
    id: '3',
    text: 'Plan weekend hiking trip',
    completed: false,
    priority: 'low',
    category: 'personal',
    createdAt: new Date('2024-01-13')
  },
  {
    id: '4',
    text: 'Prepare presentation slides',
    completed: false,
    priority: 'high',
    category: 'personal',
    createdAt: new Date('2024-01-13')
  },
  {
    id: '5',
    text: 'Book doctor appointment',
    completed: true,
    priority: 'medium',
    category: 'personal',
    createdAt: new Date('2024-01-12')
  }
];

const priorityColors = {
  low: 'green',
  medium: 'yellow',
  high: 'red'
} as const;

const categoryColors = {
  personal: 'blue',
  work: 'violet',
  urgent: 'orange'
} as const;

export default function TodoExamplePage() {
  const [todos, setTodos] = useState<TodoItem[]>(initialTodos);
  const [newTodo, setNewTodo] = useState('');
  const [selectedPriority, setSelectedPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [selectedCategory, setSelectedCategory] = useState<'personal' | 'work' | 'urgent'>('personal');
  const [showCompleted, setShowCompleted] = useState(true);

  // Add new todo
  const addTodo = () => {
    if (newTodo.trim()) {
      const todo: TodoItem = {
        id: Date.now().toString(),
        text: newTodo.trim(),
        completed: false,
        priority: selectedPriority,
        category: selectedCategory,
        createdAt: new Date()
      };
      setTodos(prev => [todo, ...prev]);
      setNewTodo('');
    }
  };

  // Toggle todo completion
  const toggleTodo = (id: string) => {
    setTodos(prev => 
      prev.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Delete todo
  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  // Handle Enter key
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  // Filter todos
  const filteredTodos = showCompleted 
    ? todos 
    : todos.filter(todo => !todo.completed);

  // Calculate stats
  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;
  const progressPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <Container size="md" py="xl">
      {/* Header */}
      <Stack gap="xl" mb="xl">
        <Center>
          <Stack gap="md" align="center">
            <Title
              order={1}
              size={rem(42)}
              fw={900}
              variant="gradient"
              ta="center"
            >
              Todo for Example Page HealtyhOne
            </Title>
            
            <Text 
              size="lg" 
              c="dimmed" 
              ta="center"
              fw={300}
            >
              Simple and elegant task management
            </Text>
          </Stack> 
        </Center>

        {/* Stats Card */}
        <Card
          withBorder
          radius="lg"
          p="lg"
          style={{
            background: 'linear-gradient(135deg, rgba(103, 58, 183, 0.05) 0%, rgba(33, 150, 243, 0.05) 100%)',
            border: '1px solid rgba(103, 58, 183, 0.1)'
          }}
        >
          <Group justify="space-between">
            <Stack gap="xs" align="center">
              <Text size="xl" fw={700} c="violet">
                {totalCount}
              </Text>
              <Text size="sm" c="dimmed">Total</Text>
            </Stack>
            
            <Stack gap="xs" align="center">
              <Text size="xl" fw={700} c="green">
                {completedCount}
              </Text>
              <Text size="sm" c="dimmed">Done</Text>
            </Stack>
            
            <Stack gap="xs" align="center">
              <Text size="xl" fw={700} c="blue">
                {progressPercentage}%
              </Text>
              <Text size="sm" c="dimmed">Progress</Text>
            </Stack>
          </Group>
        </Card>
      </Stack>

      {/* Add Todo Form */}
      <Card
        withBorder
        radius="lg"
        p="lg"
        mb="xl"
        style={{
          background: 'rgba(255, 255, 255, 0.7)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}
      >
        <Stack gap="md">
          <TextInput
            placeholder="What needs to be done?"
            value={newTodo}
            onChange={(e) => setNewTodo(e.currentTarget.value)}
            size="lg"
            radius="md"
            onKeyDown={handleKeyDown}
            styles={{
              input: {
                fontSize: rem(16),
                border: '2px solid transparent',
                '&:focus': {
                  border: '2px solid rgba(103, 58, 183, 0.5)',
                }
              }
            }}
          />
          
          <Group justify="space-between">
            {/* Priority Selector */}
            <Group gap="xs">
              <Text size="sm" fw={500} c="dimmed">Priority:</Text>
              {(['low', 'medium', 'high'] as const).map((priority) => (
                <UnstyledButton
                  key={priority}
                  onClick={() => setSelectedPriority(priority)}
                  style={{
                    padding: '4px 12px',
                    borderRadius: rem(16),
                    background: selectedPriority === priority 
                      ? `var(--mantine-color-${priorityColors[priority]}-1)`
                      : 'rgba(255, 255, 255, 0.5)',
                    border: `1px solid var(--mantine-color-${priorityColors[priority]}-4)`,
                    transition: 'all 0.2s ease'
                  }}
                >
                  <Text 
                    size="xs" 
                    fw={selectedPriority === priority ? 600 : 400}
                    c={priorityColors[priority]}
                    tt="capitalize"
                  >
                    {priority}
                  </Text>
                </UnstyledButton>
              ))}
            </Group>

            {/* Category Selector */}
            <Group gap="xs">
              <Text size="sm" fw={500} c="dimmed">Category:</Text>
              {(['personal', 'work', 'urgent'] as const).map((category) => (
                <UnstyledButton
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  style={{
                    padding: '4px 12px',
                    borderRadius: rem(16),
                    background: selectedCategory === category 
                      ? `var(--mantine-color-${categoryColors[category]}-1)`
                      : 'rgba(255, 255, 255, 0.5)',
                    border: `1px solid var(--mantine-color-${categoryColors[category]}-4)`,
                    transition: 'all 0.2s ease'
                  }}
                >
                  <Text 
                    size="xs" 
                    fw={selectedCategory === category ? 600 : 400}
                    c={categoryColors[category]}
                    tt="capitalize"
                  >
                    {category}
                  </Text>
                </UnstyledButton>
              ))}
            </Group>

            {/* Add Button */}
            <Button
              leftSection={<IconPlus size={16} />}
              onClick={addTodo}
              disabled={!newTodo.trim()}
              size="md"
              radius="md"
              variant="gradient"
              gradient={{ from: 'violet', to: 'cyan' }}
            >
              Add
            </Button>
          </Group>
        </Stack>
      </Card>

      {/* Controls */}
      <Group justify="space-between" mb="lg">
        <Title order={3} fw={600}>
          Your Tasks
        </Title>
        
        <Group gap="md">
          <Badge variant="light" color="gray" size="sm">
            {filteredTodos.length} {showCompleted ? 'total' : 'active'}
          </Badge>
          
          <Button
            variant={showCompleted ? 'light' : 'outline'}
            size="sm"
            radius="md"
            onClick={() => setShowCompleted(!showCompleted)}
            color="gray"
          >
            {showCompleted ? 'Hide Completed' : 'Show All'}
          </Button>
        </Group>
      </Group>

      {/* Todo List */}
      <Stack gap="md">
        {filteredTodos.length === 0 ? (
          <Card withBorder radius="lg" p="xl" ta="center">
            <Stack gap="md" align="center">
              <IconStar size={48} stroke={1.5} color="var(--mantine-color-gray-4)" />
              <Text size="lg" c="dimmed" fw={500}>
                {todos.length === 0 
                  ? "Ready to start? Add your first task above!"
                  : "All done! Great work! 🎉"
                }
              </Text>
            </Stack>
          </Card>
        ) : (
          filteredTodos.map((todo) => (
            <Todo
              key={todo.id}
              id={todo.id}
              text={todo.text}
              completed={todo.completed}
              priority={todo.priority}
              category={todo.category}
              createdAt={todo.createdAt}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))
        )}
      </Stack>

      {/* Footer Tip */}
      {todos.length > 0 && (
        <Card withBorder radius="md" p="md" mt="xl" style={{ opacity: 0.7 }}>
          <Text size="sm" c="dimmed" ta="center">
            💡 Click on any task to mark it as complete
          </Text>
        </Card>
      )}
    </Container>
  );
}