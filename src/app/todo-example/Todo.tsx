// Todo.tsx
'use client';

import {
  ActionIcon,
  Badge,
  Card,
  Group,
  Text,
  rem,
} from '@mantine/core';
import { IconCheck, IconTrash, IconFlag, IconCalendar } from '@tabler/icons-react';

interface TodoProps {
  id: string;
  text: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  category: 'personal' | 'work' | 'urgent';
  createdAt: Date;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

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

export function Todo({ 
  id, 
  text, 
  completed, 
  priority, 
  category, 
  createdAt, 
  onToggle, 
  onDelete 
}: TodoProps) {
  return (
    <Card
      withBorder
      radius="md"
      p="lg"
      style={{
        opacity: completed ? 0.7 : 1,
        background: completed 
          ? 'rgba(46, 125, 50, 0.05)' 
          : 'white',
        border: completed
          ? '1px solid rgba(46, 125, 50, 0.2)'
          : '1px solid rgba(0, 0, 0, 0.1)',
        transition: 'all 0.2s ease',
        cursor: 'pointer',
        '&:hover': {
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
          transform: 'translateY(-1px)'
        }
      }}
      onClick={() => onToggle(id)}
    >
      <Group justify="space-between" align="flex-start">
        <Group align="flex-start" gap="md" style={{ flex: 1 }}>
          {/* Checkbox */}
          <ActionIcon
            size="lg"
            radius="xl"
            variant={completed ? 'filled' : 'outline'}
            color="green"
            style={{ 
              marginTop: rem(2),
              transition: 'all 0.2s ease'
            }}
          >
            <IconCheck size={16} stroke={2} />
          </ActionIcon>

          {/* Content */}
          <div style={{ flex: 1 }}>
            {/* Todo Text */}
            <Text
              fw={completed ? 400 : 500}
              size="md"
              style={{
                textDecoration: completed ? 'line-through' : 'none',
                color: completed 
                  ? 'var(--mantine-color-gray-6)' 
                  : 'var(--mantine-color-gray-9)',
                marginBottom: rem(8),
                wordBreak: 'break-word'
              }}
            >
              {text}
            </Text>

            {/* Badges */}
            <Group gap="xs">
              <Badge
                size="sm"
                color={priorityColors[priority]}
                variant="light"
                radius="sm"
                leftSection={<IconFlag size={10} />}
              >
                {priority}
              </Badge>
              
              <Badge
                size="sm"
                color={categoryColors[category]}
                variant="outline"
                radius="sm"
              >
                {category}
              </Badge>
              
              <Badge
                size="sm"
                color="gray"
                variant="subtle"
                radius="sm"
                leftSection={<IconCalendar size={10} />}
              >
                {createdAt.toLocaleDateString()}
              </Badge>
            </Group>
          </div>
        </Group>

        {/* Delete Button */}
        <ActionIcon
          size="sm"
          radius="xl"
          variant="subtle"
          color="red"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(id);
          }}
          style={{ 
            opacity: 0.6,
            '&:hover': {
              opacity: 1,
              backgroundColor: 'var(--mantine-color-red-0)'
            }
          }}
        >
          <IconTrash size={14} />
        </ActionIcon>
      </Group>
    </Card>
  );
}