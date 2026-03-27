'use client';

import { Alert, Text } from '@mantine/core';
import { IconInfoCircle } from '@tabler/icons-react';

interface PatientAlertProps {
  message: string;
  onClick?: () => void;
}

export default function PatientAlert({ message, onClick }: PatientAlertProps) {
  return (
    <Alert
      color="yellow"
      icon={<IconInfoCircle size={18} />}
      radius="md"
      mb="md"
      styles={{
        root: {
          backgroundColor: '#fef3c7',
          borderColor: '#fcd34d',
          cursor: onClick ? 'pointer' : 'default',
          transition: 'all 0.2s ease',
          '&:hover': onClick
            ? {
                backgroundColor: '#fde68a',
                transform: 'scale(1.01)',
              }
            : {},
        },
        title: { color: '#92400e', fontWeight: 600 },
        message: { color: '#92400e' },
      }}
      onClick={onClick}
    >
      <Text size="sm" fw={500} c="#92400e">
        {message}
      </Text>
    </Alert>
  );
}