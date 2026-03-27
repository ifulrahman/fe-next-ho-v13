'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box,
  Button,
  Card,
  Group,
  MultiSelect,
  Radio,
  Select,
  Stack,
  Text,
  Textarea,
  Title,
} from '@mantine/core';
import { IconPlus, IconX } from '@tabler/icons-react';

interface HasilProps {
  queueNumber: string;
}

// ── Dummy data ──────────────────────────────────────────────────────────────

const DUMMY_KELUHAN = {
  judul: 'Mata merah',
  catatan: {
    rasa: ['Gatal', 'Panas', 'Perih'],
    warna: ['Merah'],
  },
};

const DUMMY_PHOTOS = [
  { id: 1, preview: 'https://placehold.co/160x120/fde8e8/c0392b?text=Foto+1' },
  { id: 2, preview: 'https://placehold.co/160x120/e8e8e8/888888?text=Foto+2' },
];

const ALERGI_OPTIONS = [
  { value: 'kacang', label: 'Kacang-kacangan' },
  { value: 'udang', label: 'Udang' },
  { value: 'debu', label: 'Debu' },
  { value: 'obat', label: 'Obat-obatan' },
  { value: 'lateks', label: 'Lateks' },
];

const PENYAKIT_OPTIONS = [
  { value: 'hipertensi', label: 'Hipertensi' },
  { value: 'diabetes', label: 'Diabetes Melitus' },
  { value: 'asma', label: 'J45.909: Asma tidak spesifik' },
  { value: 'jantung', label: 'Penyakit Jantung' },
  { value: 'ginjal', label: 'Penyakit Ginjal' },
];

const RIWAYAT_KELUARGA_OPTIONS = [
  { value: 'hipertensi', label: 'Hipertensi' },
  { value: 'diabetes', label: 'Diabetes Melitus' },
  { value: 'kanker', label: 'Kanker' },
  { value: 'jantung', label: 'Penyakit Jantung' },
];

const RIWAYAT_PENGOBATAN_OPTIONS = [
  { value: 'paracetamol', label: 'Paracetamol' },
  { value: 'amoxicilin', label: 'Amoxicilin' },
  { value: 'metformin', label: 'Metformin' },
];

const ANSWER_OPTIONS = [
  { value: 'ya', label: 'Ya' },
  { value: 'tidak', label: 'Tidak' },
  { value: 'tidak-tahu', label: 'Tidak Tahu' },
];

// ── Helper: render tags di bawah MultiSelect ────────────────────────────────

function SelectedTags({
  values,
  options,
  onRemove,
}: {
  values: string[];
  options: { value: string; label: string }[];
  onRemove: (value: string) => void;
}) {
  if (values.length === 0) { return null; }
  return (
    <Group gap="xs" mt="xs" wrap="wrap">
      {values.map((val) => {
        const label = options.find((o) => o.value === val)?.label || val;
        return (
          <Box
            key={val}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              backgroundColor: '#02626b',
              color: 'white',
              borderRadius: 20,
              padding: '5px 12px',
              fontSize: '13px',
              fontWeight: 500,
            }}
          >
            <span>{label}</span>
            <Box
              onClick={(e) => { e.stopPropagation(); onRemove(val); }}
              style={{
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 16,
                height: 16,
                borderRadius: '50%',
                backgroundColor: 'rgba(255,255,255,0.25)',
                flexShrink: 0,
              }}
            >
              <IconX size={10} color="white" />
            </Box>
          </Box>
        );
      })}
    </Group>
  );
}

// ── Component ────────────────────────────────────────────────────────────────

export default function Hasil({ queueNumber }: HasilProps) {
  const router = useRouter();

  // Anamnesa state
  const [keluhanExpanded, setKeluhanExpanded] = useState(true);
  const [uploadedPhotos, setUploadedPhotos] = useState(DUMMY_PHOTOS);
  const [subjective, setSubjective] = useState('');
  const [alergi, setAlergi] = useState<string[]>([]);
  const [riwayatPribadi, setRiwayatPribadi] = useState<string[]>(['asma']);
  const [riwayatKeluarga, setRiwayatKeluarga] = useState<string[]>([]);
  const [riwayatPengobatan, setRiwayatPengobatan] = useState<string[]>([]);
  const [statusKehamilan, setStatusKehamilan] = useState('tidak-hamil');

  // Skrining state (dari localStorage)
  const [questions, setQuestions] = useState<Array<{ id: string; text: string }>>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  // Objective state
  const [objective, setObjective] = useState('');

  // Baca skrining dari localStorage
  useEffect(() => {
    if (typeof window === 'undefined') { return; }
    const stored = localStorage.getItem(`assessmentQuestions_${queueNumber}`);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setQuestions(parsed.questions || []);
        setAnswers(parsed.answers || {});
      } catch { /* ignore */ }
    }
  }, [queueNumber]);

  const handleAnswerChange = (questionId: string, value: string) => {
    const updated = { ...answers, [questionId]: value };
    setAnswers(updated);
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
    router.push(`/consultation-v3/pengisian/${queueNumber}/tambah-pertanyaan?from=hasil`);
  };

  const triggerFileInput = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.multiple = true;
    input.onchange = (e: any) => {
      const files = Array.from(e.target.files || []) as File[];
      const newPhotos = files.map((file) => ({
        id: Date.now() + Math.random(),
        preview: URL.createObjectURL(file),
      }));
      setUploadedPhotos((prev) => [...prev, ...newPhotos]);
    };
    input.click();
  };

  return (
    <Box>
      <Stack gap="xl">
        {/* ── ANAMNESA ─────────────────────────────────────────── */}
        <div>
          <Title order={5} fw={700} mb="md">
            Anamnesa
          </Title>

          <Card withBorder radius="md" shadow="sm" p={0}>
            {/* Header collapsible */}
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
                  <Text fw={700} size="sm">Keluhan Pasien</Text>
                  <Text size="sm" c="dimmed">{DUMMY_KELUHAN.judul}</Text>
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
                    <Box style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                      {uploadedPhotos.map((photo) => (
                        <img
                          key={photo.id}
                          src={photo.preview}
                          alt="Foto keluhan"
                          style={{
                            width: 160, height: 120,
                            objectFit: 'cover', borderRadius: 8,
                            border: '1px solid #dee2e6', flexShrink: 0,
                          }}
                        />
                      ))}
                      <Box
                        onClick={triggerFileInput}
                        style={{
                          width: 160, height: 120,
                          border: '2px dashed #dee2e6', borderRadius: 8,
                          display: 'flex', alignItems: 'center',
                          justifyContent: 'center', cursor: 'pointer',
                          backgroundColor: '#f8f9fa', transition: 'all 0.2s',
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
                        flex: 1, border: '1px solid #e9ecef',
                        borderRadius: 8, padding: '12px 16px', minHeight: 120,
                      }}
                    >
                      <Text fw={600} size="sm" mb="xs">Catatan</Text>
                      <Group align="flex-start" gap="xl">
                        <div>
                          <Text size="xs" c="dimmed" fw={500} mb={4}>Rasa</Text>
                          <Stack gap={2}>
                            {DUMMY_KELUHAN.catatan.rasa.map((item) => (
                              <Text key={item} size="xs" c="dimmed">· {item}</Text>
                            ))}
                          </Stack>
                        </div>
                        <div>
                          <Text size="xs" c="dimmed" fw={500} mb={4}>Warna</Text>
                          <Stack gap={2}>
                            {DUMMY_KELUHAN.catatan.warna.map((item) => (
                              <Text key={item} size="xs" c="dimmed">· {item}</Text>
                            ))}
                          </Stack>
                        </div>
                      </Group>
                    </Box>
                  </Group>

                  {/* Subjective */}
                  <div>
                    <Text size="sm" fw={500} mb="xs" c="#495057">
                      Subjective (Keluhan)
                    </Text>
                    <Textarea
                      placeholder="Isi dengan keluhan pasien"
                      minRows={6} autosize
                      value={subjective}
                      onChange={(e) => setSubjective(e.target.value)}
                      size="sm"
                    />
                  </div>

                  {/* Alergi Pasien */}
                  <Box>
                    <Text size="sm" fw={500} mb="xs" c="#495057">Alergi Pasien</Text>
                    <MultiSelect
                      placeholder="Pilih Alergi"
                      data={ALERGI_OPTIONS}
                      value={alergi}
                      onChange={setAlergi}
                      size="sm"
                      clearable
                      searchable
                      hidePickedOptions
                    />
                    <SelectedTags
                      values={alergi}
                      options={ALERGI_OPTIONS}
                      onRemove={(v) => setAlergi(alergi.filter((a) => a !== v))}
                    />
                  </Box>

                  {/* Riwayat Penyakit Pribadi */}
                  <Box>
                    <Text size="sm" fw={500} mb="xs" c="#495057">Riwayat Penyakit Pribadi</Text>
                    <MultiSelect
                      placeholder="Pilih Penyakit"
                      data={PENYAKIT_OPTIONS}
                      value={riwayatPribadi}
                      onChange={setRiwayatPribadi}
                      size="sm"
                      clearable
                      searchable
                      hidePickedOptions
                    />
                    <SelectedTags
                      values={riwayatPribadi}
                      options={PENYAKIT_OPTIONS}
                      onRemove={(v) => setRiwayatPribadi(riwayatPribadi.filter((a) => a !== v))}
                    />
                  </Box>

                  {/* Riwayat Penyakit Keluarga */}
                  <Box>
                    <Text size="sm" fw={500} mb="xs" c="#495057">Riwayat Penyakit Keluarga</Text>
                    <MultiSelect
                      placeholder="Pilih Penyakit"
                      data={RIWAYAT_KELUARGA_OPTIONS}
                      value={riwayatKeluarga}
                      onChange={setRiwayatKeluarga}
                      size="sm"
                      clearable
                      searchable
                      hidePickedOptions
                    />
                    <SelectedTags
                      values={riwayatKeluarga}
                      options={RIWAYAT_KELUARGA_OPTIONS}
                      onRemove={(v) => setRiwayatKeluarga(riwayatKeluarga.filter((a) => a !== v))}
                    />
                  </Box>

                  {/* Riwayat Pengobatan */}
                  <Box>
                    <Text size="sm" fw={500} mb="xs" c="#495057">Riwayat Pengobatan</Text>
                    <MultiSelect
                      placeholder="Pilih Produk"
                      data={RIWAYAT_PENGOBATAN_OPTIONS}
                      value={riwayatPengobatan}
                      onChange={setRiwayatPengobatan}
                      size="sm"
                      clearable
                      searchable
                      hidePickedOptions
                    />
                    <SelectedTags
                      values={riwayatPengobatan}
                      options={RIWAYAT_PENGOBATAN_OPTIONS}
                      onRemove={(v) => setRiwayatPengobatan(riwayatPengobatan.filter((a) => a !== v))}
                    />
                  </Box>

                  {/* Status Kehamilan */}
                  <Box>
                    <Text size="sm" fw={500} mb="xs" c="#495057">Status Kehamilan</Text>
                    <Radio.Group value={statusKehamilan} onChange={setStatusKehamilan}>
                      <Group gap="xl">
                        <Radio value="sedang-hamil" label="Sedang Hamil" color="#02626b" />
                        <Radio value="tidak-hamil" label="Tidak Hamil" color="#02626b" />
                      </Group>
                    </Radio.Group>
                  </Box>
                </Stack>
              </Box>
            )}
          </Card>
        </div>

        {/* ── SKRINING KONTRA INDIKASI ─────────────────────────── */}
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
                    data={ANSWER_OPTIONS}
                    value={answers[question.id] || null}
                    onChange={(value) => handleAnswerChange(question.id, value || '')}
                    size="sm"
                    clearable
                  />
                </Box>
              ))}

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

        {/* ── TOMBOL TAMBAH PERTANYAAN ASSESSMENT ──────────────── */}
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

        {/* ── OBJECTIVE ────────────────────────────────────────── */}
        <div>
          <Text size="sm" fw={500} mb="xs" c="#495057">
            Objective (Pemeriksaan)
          </Text>
          <Textarea
            placeholder="Masukkan Pemeriksaan"
            minRows={4} autosize
            value={objective}
            onChange={(e) => setObjective(e.target.value)}
            size="sm"
          />
        </div>
      </Stack>
    </Box>
  );
}