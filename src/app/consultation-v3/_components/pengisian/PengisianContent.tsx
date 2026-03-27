'use client';

import { useState } from 'react';
import { Box, Button, Group, Stack } from '@mantine/core';

// Import 2 Main Tab Wrappers
import AssessmentAwalTab from './tabs/AssessmentAwalTab';
import KonsultasiTab from './tabs/KonsultasiTab';

interface PengisianContentProps {
  queueNumber: string;
  patientData?: {
    fullName: string;
    noRME: string;
    gender: string;
    birthDate: string;
    complaint: string;
    vitalCheck: string;
  };
  onSimpan?: () => void;
  onAkhiri?: () => void;
}

export default function PengisianContent({
  queueNumber,
  // patientData,
  onSimpan,
  onAkhiri,
}: PengisianContentProps) {
  const [mainTab] = useState('assessment-awal');

  return (
    <Box>
      {/* TAB CONTENT */}
      <Box>
        {mainTab === 'assessment-awal' ? (
          <Stack gap="lg">
            <AssessmentAwalTab queueNumber={queueNumber} />
            
            {/* Footer Buttons */}
            <Group 
              justify="space-between" 
              mt="xl" 
              pt="md" 
              style={{ borderTop: '1px solid #e9ecef' }}
            >
              <Button
                variant="light"
                color="gray"
                size="md"
                radius="md"
                onClick={onAkhiri}
                style={{ minWidth: 150 }}
              >
                Simpan dan Akhiri
              </Button>
              <Button
                variant="filled"
                color="#02626b"
                size="md"
                radius="md"
                onClick={onSimpan}
                style={{ minWidth: 150 }}
              >
                Simpan
              </Button>
            </Group>
          </Stack>
        ) : (
          <Stack gap="lg">
            <KonsultasiTab queueNumber={queueNumber} />
            
            {/* Footer Buttons */}
            <Group 
              justify="space-between" 
              mt="xl" 
              pt="md" 
              style={{ borderTop: '1px solid #e9ecef' }}
            >
              <Button
                variant="light"
                color="gray"
                size="md"
                radius="md"
                onClick={onAkhiri}
                style={{ minWidth: 150 }}
              >
                Simpan dan Akhiri
              </Button>
              <Button
                variant="filled"
                color="#02626b"
                size="md"
                radius="md"
                onClick={onSimpan}
                style={{ minWidth: 150 }}
              >
                Simpan
              </Button>
            </Group>
          </Stack>
        )}
      </Box>
    </Box>
  );
}