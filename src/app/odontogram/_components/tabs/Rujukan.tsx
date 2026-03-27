'use client';

import { useState } from 'react';
import {
  Button,
  Group,
  Stack,
  Textarea,
  Modal,
  TextInput,
  Card,
  Text,
  Title,
  Box,
  ActionIcon,
} from '@mantine/core';
import { IconPlus, IconBrandWhatsapp } from '@tabler/icons-react';

interface RujukanProps {
  consultationId: string;
}

interface KonsultasiItem {
  id: number;
  text: string;
}

interface LaboratoriumItem {
  id: number;
  name: string;
  description: string;
  notes: string;
}

interface RadiologiItem {
  id: number;
  name: string;
  description: string;
  notes: string;
}

export default function Rujukan({ consultationId: _consultationId }: RujukanProps) {
  const [rujukanType, setRujukanType] = useState<'internal' | 'eksternal'>('internal');

  // Modal states
  const [konsultasiInternalModalOpened, setKonsultasiInternalModalOpened] = useState(false);
  const [konsultasiEksternalModalOpened, setKonsultasiEksternalModalOpened] = useState(false);
  const [laboratoriumModalOpened, setLaboratoriumModalOpened] = useState(false);
  const [radiologiModalOpened, setRadiologiModalOpened] = useState(false);

  // List states - Rujukan Internal
  const [konsultasiInternalList, setKonsultasiInternalList] = useState<KonsultasiItem[]>([]);

  // List states - Rujukan Eksternal
  const [konsultasiEksternalList, setKonsultasiEksternalList] = useState<KonsultasiItem[]>([]);
  const [laboratoriumList, setLaboratoriumList] = useState<LaboratoriumItem[]>([]);
  const [radiologiList, setRadiologiList] = useState<RadiologiItem[]>([]);

  // Input states
  const [konsultasiInternalInput, setKonsultasiInternalInput] = useState('');
  const [konsultasiEksternalInput, setKonsultasiEksternalInput] = useState('');
  const [laboratoriumInput, setLaboratoriumInput] = useState({ name: '', description: '', notes: '' });
  const [radiologiInput, setRadiologiInput] = useState({ name: '', description: '', notes: '' });

  // Handlers - Konsultasi Internal
  const handleAddKonsultasiInternal = () => {
    if (konsultasiInternalInput.trim()) {
      setKonsultasiInternalList([...konsultasiInternalList, { id: Date.now(), text: konsultasiInternalInput }]);
      setKonsultasiInternalInput('');
      setKonsultasiInternalModalOpened(false);
    }
  };

  const handleDeleteKonsultasiInternal = (id: number) => {
    setKonsultasiInternalList(konsultasiInternalList.filter(item => item.id !== id));
  };

  // Handlers - Konsultasi Eksternal
  const handleAddKonsultasiEksternal = () => {
    if (konsultasiEksternalInput.trim()) {
      setKonsultasiEksternalList([...konsultasiEksternalList, { id: Date.now(), text: konsultasiEksternalInput }]);
      setKonsultasiEksternalInput('');
      setKonsultasiEksternalModalOpened(false);
    }
  };

  const handleDeleteKonsultasiEksternal = (id: number) => {
    setKonsultasiEksternalList(konsultasiEksternalList.filter(item => item.id !== id));
  };

  // Handlers - Laboratorium
  const handleAddLaboratorium = () => {
    if (laboratoriumInput.name.trim()) {
      setLaboratoriumList([...laboratoriumList, { id: Date.now(), ...laboratoriumInput }]);
      setLaboratoriumInput({ name: '', description: '', notes: '' });
      setLaboratoriumModalOpened(false);
    }
  };

  const handleDeleteLaboratorium = (id: number) => {
    setLaboratoriumList(laboratoriumList.filter(item => item.id !== id));
  };

  // Handlers - Radiologi
  const handleAddRadiologi = () => {
    if (radiologiInput.name.trim()) {
      setRadiologiList([...radiologiList, { id: Date.now(), ...radiologiInput }]);
      setRadiologiInput({ name: '', description: '', notes: '' });
      setRadiologiModalOpened(false);
    }
  };

  const handleDeleteRadiologi = (id: number) => {
    setRadiologiList(radiologiList.filter(item => item.id !== id));
  };

  return (
    <Stack gap="md">
      {/* Tab Toggle */}
      <Group grow>
        <Button
          variant={rujukanType === 'internal' ? 'filled' : 'outline'}
          color="#02626b"
          onClick={() => setRujukanType('internal')}
          size="sm"
        >
          Rujukan Internal
        </Button>
        <Button
          variant={rujukanType === 'eksternal' ? 'filled' : 'outline'}
          color="#02626b"
          onClick={() => setRujukanType('eksternal')}
          size="sm"
        >
          Rujukan Eksternal
        </Button>
      </Group>

      {rujukanType === 'internal' ? (
        /* RUJUKAN INTERNAL - 1 SECTION ONLY */
        <Box
          p="md"
          style={{
            border: '1px solid #dee2e6',
            borderRadius: '8px',
            backgroundColor: 'white',
          }}
        >
          <Title order={5} mb="md">
            Konsultasi
          </Title>

          {konsultasiInternalList.length > 0 && (
            <Stack gap="sm" mb="md">
              {konsultasiInternalList.map((item) => (
                <Card key={item.id} withBorder radius="md" p="md">
                  <Group justify="space-between" align="flex-start">
                    <Box style={{ flex: 1 }}>
                      <Text size="sm">{item.text}</Text>
                    </Box>
                    <Group gap="xs">
                      <Button size="xs" color="red" variant="light" onClick={() => handleDeleteKonsultasiInternal(item.id)}>
                        Hapus
                      </Button>
                      <Button size="xs" color="#02626b" variant="light">
                        Cetak Surat
                      </Button>
                      <ActionIcon color="green" variant="light">
                        <IconBrandWhatsapp size={16} />
                      </ActionIcon>
                    </Group>
                  </Group>
                </Card>
              ))}
            </Stack>
          )}

          <Button
            variant="outline"
            color="#02626b"
            fullWidth
            size="sm"
            leftSection={<IconPlus size={16} />}
            onClick={() => setKonsultasiInternalModalOpened(true)}
          >
            Tambah Konsultasi Rujukan
          </Button>
        </Box>
      ) : (
        /* RUJUKAN EKSTERNAL - 3 SECTIONS */
        <>
          {/* KONSULTASI SECTION */}
          <Box
            p="md"
            style={{
              border: '1px solid #dee2e6',
              borderRadius: '8px',
              backgroundColor: 'white',
            }}
          >
            <Title order={5} mb="md">
              Konsultasi
            </Title>

            {konsultasiEksternalList.length > 0 && (
              <Stack gap="sm" mb="md">
                {konsultasiEksternalList.map((item) => (
                  <Card key={item.id} withBorder radius="md" p="md">
                    <Group justify="space-between" align="flex-start">
                      <Box style={{ flex: 1 }}>
                        <Text size="sm">{item.text}</Text>
                      </Box>
                      <Group gap="xs">
                        <Button size="xs" color="red" variant="light" onClick={() => handleDeleteKonsultasiEksternal(item.id)}>
                          Hapus
                        </Button>
                        <Button size="xs" color="#02626b" variant="light">
                          Cetak Surat
                        </Button>
                        <ActionIcon color="green" variant="light">
                          <IconBrandWhatsapp size={16} />
                        </ActionIcon>
                      </Group>
                    </Group>
                  </Card>
                ))}
              </Stack>
            )}

            <Button
              variant="outline"
              color="#02626b"
              fullWidth
              size="sm"
              leftSection={<IconPlus size={16} />}
              onClick={() => setKonsultasiEksternalModalOpened(true)}
            >
              Tambah Konsultasi Rujukan
            </Button>
          </Box>

          {/* LABORATORIUM SECTION */}
          <Box
            p="md"
            style={{
              border: '1px solid #dee2e6',
              borderRadius: '8px',
              backgroundColor: 'white',
            }}
          >
            <Title order={5} mb="md">
              Laboratorium
            </Title>

            {laboratoriumList.length > 0 && (
              <Stack gap="sm" mb="md">
                {laboratoriumList.map((item) => (
                  <Card key={item.id} withBorder radius="md" p="md">
                    <Stack gap="xs">
                      <Text size="sm" fw={600} c="#02626b">
                        {item.name}
                      </Text>
                      {item.description && <Text size="sm">{item.description}</Text>}
                      {item.notes && (
                        <Text size="xs" c="dimmed">
                          Catatan Untuk Dokter: {item.notes}
                        </Text>
                      )}
                      <Group gap="xs" mt="xs">
                        <Button size="xs" color="red" variant="light" onClick={() => handleDeleteLaboratorium(item.id)}>
                          Hapus
                        </Button>
                        <Button size="xs" color="#02626b" variant="light">
                          Cetak Surat
                        </Button>
                        <ActionIcon color="green" variant="light">
                          <IconBrandWhatsapp size={16} />
                        </ActionIcon>
                      </Group>
                    </Stack>
                  </Card>
                ))}
              </Stack>
            )}

            <Button
              variant="outline"
              color="#02626b"
              fullWidth
              size="sm"
              leftSection={<IconPlus size={16} />}
              onClick={() => setLaboratoriumModalOpened(true)}
            >
              Tambah Laboratorium Rujukan
            </Button>
          </Box>

          {/* RADIOLOGI SECTION */}
          <Box
            p="md"
            style={{
              border: '1px solid #dee2e6',
              borderRadius: '8px',
              backgroundColor: 'white',
            }}
          >
            <Title order={5} mb="md">
              Radiologi
            </Title>

            {radiologiList.length > 0 && (
              <Stack gap="sm" mb="md">
                {radiologiList.map((item) => (
                  <Card key={item.id} withBorder radius="md" p="md">
                    <Stack gap="xs">
                      <Text size="sm" fw={600} c="#02626b">
                        {item.name}
                      </Text>
                      {item.description && <Text size="sm">{item.description}</Text>}
                      {item.notes && (
                        <Text size="xs" c="dimmed">
                          Catatan Untuk Dokter: {item.notes}
                        </Text>
                      )}
                      <Group gap="xs" mt="xs">
                        <Button size="xs" color="red" variant="light" onClick={() => handleDeleteRadiologi(item.id)}>
                          Hapus
                        </Button>
                        <Button size="xs" color="#02626b" variant="light">
                          Cetak Surat
                        </Button>
                        <ActionIcon color="green" variant="light">
                          <IconBrandWhatsapp size={16} />
                        </ActionIcon>
                      </Group>
                    </Stack>
                  </Card>
                ))}
              </Stack>
            )}

            <Button
              variant="outline"
              color="#02626b"
              fullWidth
              size="sm"
              leftSection={<IconPlus size={16} />}
              onClick={() => setRadiologiModalOpened(true)}
            >
              Tambah Radiologi Rujukan
            </Button>
          </Box>
        </>
      )}

      {/* MODAL - Konsultasi Internal */}
      <Modal
        opened={konsultasiInternalModalOpened}
        onClose={() => setKonsultasiInternalModalOpened(false)}
        title="Tambah Konsultasi Rujukan Internal"
        centered
        size="md"
      >
        <Stack gap="md">
          <Textarea
            label="Konsultasi"
            placeholder="Masukkan detail konsultasi..."
            value={konsultasiInternalInput}
            onChange={(e) => setKonsultasiInternalInput(e.target.value)}
            minRows={4}
            autosize
          />
          <Group justify="flex-end" gap="sm">
            <Button variant="outline" color="gray" onClick={() => setKonsultasiInternalModalOpened(false)}>
              Batal
            </Button>
            <Button color="#02626b" onClick={handleAddKonsultasiInternal}>
              Simpan
            </Button>
          </Group>
        </Stack>
      </Modal>

      {/* MODAL - Konsultasi Eksternal */}
      <Modal
        opened={konsultasiEksternalModalOpened}
        onClose={() => setKonsultasiEksternalModalOpened(false)}
        title="Tambah Konsultasi Rujukan Eksternal"
        centered
        size="md"
      >
        <Stack gap="md">
          <Textarea
            label="Konsultasi"
            placeholder="Masukkan detail konsultasi..."
            value={konsultasiEksternalInput}
            onChange={(e) => setKonsultasiEksternalInput(e.target.value)}
            minRows={4}
            autosize
          />
          <Group justify="flex-end" gap="sm">
            <Button variant="outline" color="gray" onClick={() => setKonsultasiEksternalModalOpened(false)}>
              Batal
            </Button>
            <Button color="#02626b" onClick={handleAddKonsultasiEksternal}>
              Simpan
            </Button>
          </Group>
        </Stack>
      </Modal>

      {/* MODAL - Laboratorium */}
      <Modal
        opened={laboratoriumModalOpened}
        onClose={() => setLaboratoriumModalOpened(false)}
        title="Tambah Laboratorium Rujukan"
        centered
        size="md"
      >
        <Stack gap="md">
          <TextInput
            label="Nama Laboratorium"
            placeholder="Contoh: radiologi"
            value={laboratoriumInput.name}
            onChange={(e) => setLaboratoriumInput({ ...laboratoriumInput, name: e.target.value })}
          />
          <TextInput
            label="Deskripsi"
            placeholder="Contoh: sda"
            value={laboratoriumInput.description}
            onChange={(e) => setLaboratoriumInput({ ...laboratoriumInput, description: e.target.value })}
          />
          <Textarea
            label="Catatan Untuk Dokter"
            placeholder="Masukkan catatan..."
            value={laboratoriumInput.notes}
            onChange={(e) => setLaboratoriumInput({ ...laboratoriumInput, notes: e.target.value })}
            minRows={3}
            autosize
          />
          <Group justify="flex-end" gap="sm">
            <Button variant="outline" color="gray" onClick={() => setLaboratoriumModalOpened(false)}>
              Batal
            </Button>
            <Button color="#02626b" onClick={handleAddLaboratorium}>
              Simpan
            </Button>
          </Group>
        </Stack>
      </Modal>

      {/* MODAL - Radiologi */}
      <Modal
        opened={radiologiModalOpened}
        onClose={() => setRadiologiModalOpened(false)}
        title="Tambah Radiologi Rujukan"
        centered
        size="md"
      >
        <Stack gap="md">
          <TextInput
            label="Nama Radiologi"
            placeholder="Contoh: radiologi"
            value={radiologiInput.name}
            onChange={(e) => setRadiologiInput({ ...radiologiInput, name: e.target.value })}
          />
          <TextInput
            label="Deskripsi"
            placeholder="Contoh: sda"
            value={radiologiInput.description}
            onChange={(e) => setRadiologiInput({ ...radiologiInput, description: e.target.value })}
          />
          <Textarea
            label="Catatan Untuk Dokter"
            placeholder="Masukkan catatan..."
            value={radiologiInput.notes}
            onChange={(e) => setRadiologiInput({ ...radiologiInput, notes: e.target.value })}
            minRows={3}
            autosize
          />
          <Group justify="flex-end" gap="sm">
            <Button variant="outline" color="gray" onClick={() => setRadiologiModalOpened(false)}>
              Batal
            </Button>
            <Button color="#02626b" onClick={handleAddRadiologi}>
              Simpan
            </Button>
          </Group>
        </Stack>
      </Modal>
    </Stack>
  );
}