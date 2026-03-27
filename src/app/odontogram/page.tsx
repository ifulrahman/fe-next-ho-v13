'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  Affix,
  Alert,
  Box,
  Button,
  Container,
  FileInput,
  Group,
  Modal,
  Stack,
  Text,
  Title,
  Transition,
  rem,
  Paper, 
  ActionIcon, 

} from '@mantine/core';
import {
  IconUpload,
  IconMicrophone,
  IconFile,
  IconX,
  IconCheck,
  IconInfoCircle,
  IconArrowLeft,

} from '@tabler/icons-react';

// Import components
import TopHeader from './_components/shared/TopHeader';
import ConsultationHeader from './_components/detail/ConsultationHeader';
import ConsultationContent from './_components/detail/ConsultationContent';

export default function ConsultationPage() {
  const router = useRouter();

  // State untuk modals
  const [modalOpened, setModalOpened] = useState(false);
  const [akhiriKonsultasiModal, setAkhiriKonsultasiModal] = useState(false);
  const [actionModal, setActionModal] = useState({
    opened: false,
    title: '',
    message: '',
  });
  const [alergiModalOpened, setAlergiModalOpened] = useState(false);
  const [uploadModalOpened, setUploadModalOpened] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // Dummy data consultation
  const consultationData = {
    consultationId: 'CONS-001',
    patientName: 'Audelia',
    noRME: 'ayamnaget3c',
    gender: 'Laki-laki',
    birthDate: '2000-02-02',
    status: 'Berlangsung',
    statusColor: 'orange',
    secondaryStatus: 'Umum',
    secondaryStatusColor: 'blue',
    date: '18 Feb 2026',
    keluhan: '-',
    cekVital: '-',
    alergi:
      'Pasien memiliki alergi terhadap 10-hydroxycarbazepine, 1,4-benzoquinone, 2-hydroxyquinoline 8-monooxygenase, 2-hydroxyquinoline 5,6-dioxygenase, 2,2,4-trimethyl-1,2-dihydroquinoline dan 10-hydroxydihydrosanguinarine 10-O-methyltransferase.',
    alergiDetail: {
      patientName: 'kopigulaaren',
      allergens:
        '1,4-benzoquinone, 10-hydroxycarbazepine, 2-hydroxyquinoline 8-monooxygenase, 2-hydroxyquinoline 5,6-dioxygenase, 2,2,4-trimethyl-1,2-dihydroquinoline dan 10-hydroxydihydrosanguinarine 10-O-methyltransferase.',
    },
  };

  const handleSimpan = () => {
    setModalOpened(true);
  };

  const handleAkhiriKonsultasi = () => {
    setAkhiriKonsultasiModal(true);
  };

  return (
    <Box className="min-h-screen bg-gray-50">
      {/* Top Header */}
      <TopHeader userRole="Admin Super" hospitalName="RS Melati" branchName="Quality Assurance" />

      {/* TAMBAHKAN SECTION INI */}
      <Paper
        radius={0}
        p="md"
        style={{ backgroundColor: 'white', borderBottom: '1px solid #e9ecef' }}
        withBorder={false}
      >
        <Group align="center" justify="center" style={{ position: 'relative' }}>
          <ActionIcon
            variant="subtle"
            color="gray"
            size="lg"
            onClick={() => router.push('/')}
            aria-label="Kembali ke halaman utama"
            style={{ position: 'absolute', left: 0 }}
          >
            <IconArrowLeft size={20} stroke={2.5} />
          </ActionIcon>
          <Title order={4} c="#02626b">
            Konsultasi Odontogram
          </Title>
        </Group>
      </Paper>

      <Container fluid px="md" py="md">
        {/* Patient Header dengan Alert & Info Cards */}
        <ConsultationHeader {...consultationData} onAlergiClick={() => setAlergiModalOpened(true)} />

        {/* Tab Content */}
        <ConsultationContent
          consultationId={consultationData.consultationId}
          onSimpan={handleSimpan}
          onAkhiri={handleAkhiriKonsultasi}
        />
      </Container>

      {/* FAB - Unggah Rekaman Suara */}
      <Affix position={{ bottom: rem(20), right: rem(20) }}>
        <Transition transition="slide-up" mounted>
          {(transitionStyles) => (
            <Button
              variant="filled"
              color="#02626b"
              radius="xl"
              size="md"
              leftSection={<IconUpload size={18} />}
              rightSection={<IconMicrophone size={18} />}
              style={{
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                ...transitionStyles,
              }}
              onClick={() => setUploadModalOpened(true)}
            >
              Unggah Rekaman Suara
            </Button>
          )}
        </Transition>
      </Affix>

      {/* Modal Berhasil Simpan */}
      <Modal opened={modalOpened} onClose={() => setModalOpened(false)} centered withCloseButton={false} size="md" padding="xl" radius="lg">
        <Stack align="center" gap="xl">
          <Box
            style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              backgroundColor: '#e6f7f5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <IconCheck size={48} stroke={2.5} color="#02626b" />
          </Box>
          <Title order={3} c="#02626b" fw={700} ta="center">
            Berhasil
          </Title>
          <Text size="md" c="dimmed" ta="center" fw={500}>
            Data konsultasi berhasil disimpan
          </Text>
          <Button variant="filled" color="#02626b" size="md" radius="md" fullWidth onClick={() => setModalOpened(false)}>
            OK
          </Button>
        </Stack>
      </Modal>

      {/* Modal Konfirmasi Akhiri Konsultasi */}
      <Modal opened={akhiriKonsultasiModal} onClose={() => setAkhiriKonsultasiModal(false)} centered withCloseButton={false} size="md" padding="xl" radius="lg">
        <Stack align="center" gap="xl">
          <Box
            style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              backgroundColor: '#fff3cd',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <IconInfoCircle size={48} stroke={2.5} color="#f59e0b" />
          </Box>
          <Title order={3} c="#f59e0b" fw={700} ta="center">
            Konfirmasi
          </Title>
          <Text size="md" c="dimmed" ta="center" fw={500}>
            Apakah Anda yakin ingin mengakhiri konsultasi ini?
          </Text>
          <Group grow style={{ width: '100%' }} gap="md">
            <Button variant="outline" color="gray" size="md" radius="md" onClick={() => setAkhiriKonsultasiModal(false)}>
              Batal
            </Button>
            <Button
              variant="filled"
              color="#f59e0b"
              size="md"
              radius="md"
              onClick={() => {
                setAkhiriKonsultasiModal(false);
                setActionModal({
                  opened: true,
                  title: 'Konsultasi Diakhiri',
                  message: 'Konsultasi telah berhasil diakhiri',
                });
              }}
            >
              Ya, Akhiri
            </Button>
          </Group>
        </Stack>
      </Modal>

      {/* Modal Action Generic */}
      <Modal opened={actionModal.opened} onClose={() => setActionModal({ opened: false, title: '', message: '' })} centered withCloseButton={false} size="md" padding="xl" radius="lg">
        <Stack align="center" gap="xl">
          <Box
            style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              backgroundColor: '#e6f7f5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <IconCheck size={48} stroke={2.5} color="#02626b" />
          </Box>
          <Title order={3} c="#02626b" fw={700} ta="center">
            {actionModal.title}
          </Title>
          <Text size="md" c="dimmed" ta="center" fw={500}>
            {actionModal.message}
          </Text>
          <Button variant="filled" color="#02626b" size="md" radius="md" fullWidth onClick={() => setActionModal({ opened: false, title: '', message: '' })}>
            OK
          </Button>
        </Stack>
      </Modal>

      {/* Modal Zoom Informasi Alergi */}
      <Modal
        opened={alergiModalOpened}
        onClose={() => setAlergiModalOpened(false)}
        centered
        size="lg"
        padding="xl"
        radius="lg"
        title={
          <Group gap="sm">
            <IconInfoCircle size={24} color="#f59e0b" />
            <Title order={4} c="#92400e">
              Informasi Alergi Pasien
            </Title>
          </Group>
        }
        styles={{
          title: {
            width: '100%',
            padding: '0 0 16px 0',
            borderBottom: '2px solid #fcd34d',
          },
        }}
      >
        <Stack gap="lg">
          <Box
            style={{
              backgroundColor: '#fef3c7',
              padding: '24px',
              borderRadius: '8px',
              border: '2px solid #fcd34d',
            }}
          >
            <Stack gap="md">
              <div>
                <Text fw={600} size="sm" c="#92400e" mb={8}>
                  Nama Pasien
                </Text>
                <Text size="lg" fw={700} c="#78350f">
                  {consultationData.alergiDetail.patientName}
                </Text>
              </div>
              <div>
                <Text fw={600} size="sm" c="#92400e" mb={8}>
                  Alergi Terhadap
                </Text>
                <Text size="md" c="#78350f" style={{ lineHeight: 1.6 }}>
                  {consultationData.alergiDetail.allergens}
                </Text>
              </div>
              <Alert
                icon={<IconInfoCircle size={16} />}
                color="orange"
                variant="light"
                styles={{
                  root: { backgroundColor: '#fff7ed', borderColor: '#fb923c' },
                }}
              >
                <Text size="sm" fw={500}>
                  Harap berhati-hati dalam pemberian obat yang mengandung zat di atas
                </Text>
              </Alert>
            </Stack>
          </Box>
          <Button variant="filled" color="#02626b" size="md" radius="md" fullWidth onClick={() => setAlergiModalOpened(false)}>
            Tutup
          </Button>
        </Stack>
      </Modal>

      {/* Modal Upload Rekaman Suara */}
      <Modal
        opened={uploadModalOpened}
        onClose={() => {
          setUploadModalOpened(false);
          setSelectedFile(null);
        }}
        centered
        withCloseButton={false}
        size="md"
        padding="xl"
        radius="lg"
      >
        <Stack align="center" gap="xl">
          <Box
            style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              backgroundColor: '#e0f2fe',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <IconMicrophone size={48} stroke={2.5} color="#0284c7" />
          </Box>
          <Title order={3} c="#0284c7" fw={700} ta="center">
            Unggah Rekaman Suara
          </Title>
          <Text size="sm" c="dimmed" ta="center" fw={500}>
            Pilih file audio rekaman konsultasi untuk diunggah
          </Text>
          <Box style={{ width: '100%' }}>
            <FileInput placeholder="Pilih file audio..." leftSection={<IconFile size={16} />} clearable accept="audio/*,.mp3,.wav,.m4a,.ogg" value={selectedFile} onChange={setSelectedFile} size="md" />
            {selectedFile && (
              <Text size="xs" c="dimmed" mt="xs">
                File terpilih: {selectedFile.name} ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
              </Text>
            )}
          </Box>
          <Group grow style={{ width: '100%' }} gap="md">
            <Button
              variant="outline"
              color="gray"
              size="md"
              radius="md"
              leftSection={<IconX size={16} />}
              onClick={() => {
                setUploadModalOpened(false);
                setSelectedFile(null);
              }}
            >
              Batal
            </Button>
            <Button
              variant="filled"
              color="#02626b"
              size="md"
              radius="md"
              leftSection={<IconUpload size={16} />}
              disabled={!selectedFile}
              onClick={() => {
                setUploadModalOpened(false);
                setActionModal({
                  opened: true,
                  title: 'Berhasil Diunggah',
                  message: `File ${selectedFile?.name} berhasil diunggah`,
                });
                setSelectedFile(null);
              }}
            >
              Unggah
            </Button>
          </Group>
        </Stack>
      </Modal>
    </Box>
  );
}