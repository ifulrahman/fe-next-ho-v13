'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box,
  Button,
  Card,
  Group,
  Select,
  Stack,
  Text,
  Textarea,
  Title,
} from '@mantine/core';
import { IconPlus } from '@tabler/icons-react';

interface AssessmentAwalTabProps {
  queueNumber: string;
}

// Dummy data keluhan pasien
const DUMMY_KELUHAN = {
  judul: 'Mata merah',
  catatan: {
    rasa: ['Gatal', 'Panas', 'Perih'],
    warna: ['Merah'],
  },
};

// Dummy data foto keluhan
const DUMMY_PHOTOS = [
  {
    id: 1,
    preview: 'https://placehold.co/160x120/fde8e8/c0392b?text=Foto+1',
    caption: 'Mata merah kiri',
  },
  {
    id: 2,
    preview: 'https://placehold.co/160x120/e8e8e8/888888?text=Foto+2',
    caption: '',
  },
];

export default function AssessmentAwalTab({ queueNumber }: AssessmentAwalTabProps) {
  const router = useRouter();

  // Form state
  const [subjective, setSubjective] = useState('');
  const [uploadedPhotos, setUploadedPhotos] = useState(DUMMY_PHOTOS);
  const [keluhanExpanded, setKeluhanExpanded] = useState(true);

  // Pertanyaan skrining dari localStorage
  const [questions, setQuestions] = useState<Array<{ id: string; text: string }>>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  // Baca dari localStorage saat mount
  useEffect(() => {
    if (typeof window === 'undefined') { return; }
    const stored = localStorage.getItem(`assessmentQuestions_${queueNumber}`);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setQuestions(parsed.questions || []);
        setAnswers(parsed.answers || {});
      } catch {
        // ignore parse error
      }
    }
  }, [queueNumber]);

  const handleAnswerChange = (questionId: string, value: string) => {
    const updated = { ...answers, [questionId]: value };
    setAnswers(updated);
    // Sync ke localStorage
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(`assessmentQuestions_${queueNumber}`);
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          localStorage.setItem(
            `assessmentQuestions_${queueNumber}`,
            JSON.stringify({ ...parsed, answers: updated })
          );
        } catch { /* ignore */ }
      }
    }
  };

  const handleHapusPertanyaan = () => {
    setQuestions([]);
    setAnswers({});
    if (typeof window !== 'undefined') {
      localStorage.removeItem(`assessmentQuestions_${queueNumber}`);
    }
  };

  const handleTambahPertanyaan = () => {
    router.push(`/consultation-v3/pengisian/${queueNumber}/tambah-pertanyaan?from=assessment-awal`);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const newPhotos = files.map((file: File) => ({
      id: Date.now() + Math.random(),
      preview: URL.createObjectURL(file),
      caption: '',
    }));
    setUploadedPhotos((prev) => [...prev, ...newPhotos]);
  };

  const triggerFileInput = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.multiple = true;
    input.onchange = (e: any) => handleFileUpload(e);
    input.click();
  };

  return (
    <Stack gap="lg">
      {/* ── SECTION: ANAMNESA ── */}
      <div>
        <Title order={5} fw={700} mb="md">
          Anamnesa
        </Title>

        {/* Card Keluhan Pasien - collapsible */}
        <Card withBorder radius="md" shadow="sm" p={0}>
          <Box
            p="md"
            style={{
              borderBottom: keluhanExpanded ? '1px solid #e9ecef' : 'none',
              cursor: 'pointer',
              userSelect: 'none',
            }}
            onClick={() => setKeluhanExpanded((v) => !v)}
          >
            <Group justify="space-between" align="flex-start">
              <div>
                <Text fw={700} size="sm">
                  Keluhan Pasien
                </Text>
                <Text size="sm" c="dimmed">
                  {DUMMY_KELUHAN.judul}
                </Text>
              </div>
              <Text size="md" c="dimmed" style={{ lineHeight: 1, marginTop: 2 }}>
                {keluhanExpanded ? '▲' : '▼'}
              </Text>
            </Group>
          </Box>

          {keluhanExpanded && (
            <Box p="md">
              <Stack gap="md">
                {/* Foto + Catatan */}
                <Group align="flex-start" gap="md" wrap="nowrap">
                  {/* Foto-foto berjejer */}
                  <Box style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                    {uploadedPhotos.map((photo) => (
                      <img
                        key={photo.id}
                        src={photo.preview}
                        alt="Foto keluhan"
                        style={{
                          width: 160,
                          height: 120,
                          objectFit: 'cover',
                          borderRadius: 8,
                          border: '1px solid #dee2e6',
                          flexShrink: 0,
                        }}
                      />
                    ))}
                    {/* Tombol tambah foto */}
                    <Box
                      onClick={triggerFileInput}
                      style={{
                        width: 160,
                        height: 120,
                        border: '2px dashed #dee2e6',
                        borderRadius: 8,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        backgroundColor: '#f8f9fa',
                        transition: 'all 0.2s',
                        flexShrink: 0,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = '#02626b';
                        e.currentTarget.style.backgroundColor = '#e6f7f5';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = '#dee2e6';
                        e.currentTarget.style.backgroundColor = '#f8f9fa';
                      }}
                    >
                      <IconPlus size={28} color="#02626b" />
                    </Box>
                  </Box>

                  {/* Catatan Rasa & Warna */}
                  <Box
                    style={{
                      flex: 1,
                      border: '1px solid #e9ecef',
                      borderRadius: 8,
                      padding: '12px 16px',
                      minHeight: 120,
                    }}
                  >
                    <Text fw={600} size="sm" mb="xs">
                      Catatan
                    </Text>
                    <Group align="flex-start" gap="xl">
                      <div>
                        <Text size="xs" c="dimmed" fw={500} mb={4}>
                          Rasa
                        </Text>
                        <Stack gap={2}>
                          {DUMMY_KELUHAN.catatan.rasa.map((item) => (
                            <Text key={item} size="xs" c="dimmed">
                              · {item}
                            </Text>
                          ))}
                        </Stack>
                      </div>
                      <div>
                        <Text size="xs" c="dimmed" fw={500} mb={4}>
                          Warna
                        </Text>
                        <Stack gap={2}>
                          {DUMMY_KELUHAN.catatan.warna.map((item) => (
                            <Text key={item} size="xs" c="dimmed">
                              · {item}
                            </Text>
                          ))}
                        </Stack>
                      </div>
                    </Group>
                  </Box>
                </Group>

                {/* Subjective */}
                <div>
                  <Text size="sm" fw={600} mb="xs">
                    Subjective (Keluhan)
                  </Text>
                  <Textarea
                    placeholder="Isi dengan keluhan pasien"
                    minRows={6}
                    autosize
                    value={subjective}
                    onChange={(e) => setSubjective(e.target.value)}
                    size="sm"
                  />
                </div>


              </Stack>
            </Box>
          )}
        </Card>
      </div>

      {/* ── SECTION: SKRINING KONTRA INDIKASI ── */}
      {questions.length > 0 && (
        <Card withBorder radius="md" shadow="sm" p="lg">
          <Stack gap="lg">
            <Title order={5} fw={700}>
              Skrining Kontra Indikasi terhadap Vaksin
            </Title>

            {questions.map((question, index) => (
              <Box key={question.id}>
                <Text size="sm" fw={500} mb="xs" c="#495057">
                  {index + 1}. {question.text}
                </Text>
                <Select
                  placeholder="Pilih jawaban..."
                  data={[
                    { value: 'ya', label: 'Ya' },
                    { value: 'tidak', label: 'Tidak' },
                    { value: 'tidak-tahu', label: 'Tidak Tahu' },
                  ]}
                  value={answers[question.id] || null}
                  onChange={(value) =>
                    handleAnswerChange(question.id, value || '')
                  }
                  size="sm"
                  clearable
                />
              </Box>
            ))}

            {/* Hapus Pertanyaan */}
            <Box style={{ borderTop: '1px solid #e9ecef', paddingTop: 8 }}>
              <Button
                variant="subtle"
                color="gray"
                size="sm"
                fullWidth
                onClick={handleHapusPertanyaan}
                styles={{
                  root: {
                    color: '#495057',
                    '&:hover': { backgroundColor: '#f8f9fa' },
                  },
                }}
              >
                Hapus Pertanyaan
              </Button>
            </Box>
          </Stack>
        </Card>
      )}

      {/* Tombol Tambah Pertanyaan Assessment (jika belum ada pertanyaan) */}
      {questions.length === 0 && (
        <Button
          variant="outline"
          color="#02626b"
          size="sm"
          radius="md"
          fullWidth
          onClick={handleTambahPertanyaan}
        >
          Tambah Pertanyaan Assessment
        </Button>
      )}

      {/* Progress Indicator */}
      {questions.length > 0 && (
        <Text size="xs" c="dimmed" ta="center">
          {Object.values(answers).filter(Boolean).length} dari {questions.length} pertanyaan terjawab
        </Text>
      )}
    </Stack>
  );
}