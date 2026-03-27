'use client';

import { useState } from 'react';
import {
  ActionIcon,
  Box,
  Button,
  Card,
  Checkbox,
  Group,
  Modal,
  Popover,
  Select,
  Stack,
  Text,
  TextInput,
  Tooltip,
} from '@mantine/core';
import {
  IconInfoCircle,
  IconSearch,
  IconChevronDown,
  IconPlus,
} from '@tabler/icons-react';

interface PesanTerjadwalProps {
  consultationId: string;
}

interface MessageTemplate {
  id: number;
  method_label: string;
  message_title: string;
  message: string;
  tanggal: string;
}

const dummyMessageTemplates = [
  {
    id: 1,
    title: 'Follow Up #1',
    preview: 'Halo Bapak/Ibu [Nama Pasien], 🙏\nSalam hangat dari Tim [Nama Klinik] 🏥',
    fullMessage:
      'Halo Bapak/Ibu [Nama Pasien], 🙏\nSalam hangat dari Tim [Nama Klinik] 🏥\n\n✨ Beberapa waktu lalu, kami mengirimkan pesan mengenai kelanjutan perawatan dengan [Nama Dokter]. Kami harap Bapak/Ibu dalam kondisi baik saat ini. 🔆',
  },
  {
    id: 2,
    title: 'Follow Up #2',
    preview: 'Halo Bapak/Ibu [Nama Pasien], 🙏',
    fullMessage:
      'Halo Bapak/Ibu [Nama Pasien], 🙏\n\nKami dari [Nama Klinik] ingin mengingatkan kembali mengenai kelanjutan perawatan dengan [Nama Dokter].',
  },
  {
    id: 3,
    title: 'Bertanya Kabar',
    preview: 'Halo Bapak/Ibu [Nama Pasien],',
    fullMessage: 'Halo Bapak/Ibu [Nama Pasien],\n\nKami dari [Nama Klinik] ingin menanyakan kabar Anda. Semoga dalam keadaan sehat selalu.',
  },
  {
    id: 4,
    title: 'Edukasi Pola Makan',
    preview: 'Halo Bapak/Ibu [Nama Pasien],',
    fullMessage: 'Halo Bapak/Ibu [Nama Pasien],\n\nKami ingin berbagi tips pola makan sehat untuk menjaga kesehatan gigi dan mulut Anda.',
  },
  {
    id: 5,
    title: 'Penjadwalan Ulang',
    preview: 'Halo Bapak/Ibu [Nama Pasien],',
    fullMessage: 'Halo Bapak/Ibu [Nama Pasien],\n\nKami ingin menginformasikan bahwa jadwal konsultasi Anda perlu diubah.',
  },
  {
    id: 6,
    title: 'Apresiasi Pasca Konsultasi dan Reviews Google Maps',
    preview: 'Halo Bapak/Ibu [Nama Pasien],',
    fullMessage:
      'Halo Bapak/Ibu [Nama Pasien],\n\nTerima kasih telah mempercayakan konsultasi kesehatan Anda kepada Klinik [Nama Klinik].',
  },
];

export default function PesanTerjadwal({ consultationId: _consultationId }: PesanTerjadwalProps) {
  const [nomorTelepon, setNomorTelepon] = useState('6281346595046');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('Table View');
  const [fontSize, setFontSize] = useState(14);

  // Modal states
  const [addMessageModalOpened, setAddMessageModalOpened] = useState(false);

  // Column visibility
  const [visibleColumns, setVisibleColumns] = useState({
    method_label: true,
    message_title: true,
    message: true,
    tanggal: true,
    hapus: true,
  });

  // Message list
  const [messageList, setMessageList] = useState<MessageTemplate[]>([
    {
      id: 1,
      method_label: 'Gratis',
      message_title: 'Follow Up #2',
      message: 'Halo Bapak/Ibu [Nama Pasien], 🙏',
      tanggal: '30 Maret 2026',
    },
    {
      id: 2,
      method_label: 'Gratis',
      message_title: 'Bertanya Kabar',
      message: 'Halo Bapak/Ibu [Nama Pasien],',
      tanggal: '18 Maret 2026',
    },
    {
      id: 3,
      method_label: 'Gratis',
      message_title: 'Edukasi Pola Makan',
      message: 'Halo Bapak/Ibu [Nama Pasien],',
      tanggal: '20 Maret 2026',
    },
    {
      id: 4,
      method_label: 'Gratis',
      message_title: 'Follow Up #1',
      message: 'Halo Bapak/Ibu [Nama Pasien], 🙏 Salam hangat dari Tim [Nama Klinik] 🏥',
      tanggal: '16 Maret 2026',
    },
  ]);

  const handleSelectTemplate = (template: typeof dummyMessageTemplates[0]) => {
    const newMessage: MessageTemplate = {
      id: Date.now(),
      method_label: 'Gratis',
      message_title: template.title,
      message: template.preview,
      tanggal: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
    };
    setMessageList([...messageList, newMessage]);
    setAddMessageModalOpened(false);
  };

  const handleDeleteMessage = (id: number) => {
    setMessageList(messageList.filter((msg) => msg.id !== id));
  };

  const toggleColumn = (column: keyof typeof visibleColumns) => {
    setVisibleColumns((prev) => ({ ...prev, [column]: !prev[column] }));
  };

  const filteredMessages = messageList.filter(
    (msg) =>
      msg.message_title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      msg.message.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Stack gap="md">
      {/* Nomor Telepon */}
      <TextInput
        label="Nomor Telepon"
        placeholder="628xxxxxxxxxx"
        description="Gunakan format HP. Contoh: 628xxxxxxxxxx"
        rightSection={<IconInfoCircle size={16} />}
        size="sm"
        value={nomorTelepon}
        onChange={(e) => setNomorTelepon(e.target.value)}
      />

      {/* Controls Row */}
      <Group justify="flex-end" wrap="nowrap" gap="xs">
        {viewMode === 'Table View' && (
          <>
            <ActionIcon variant="subtle" size="lg" onClick={() => setFontSize(Math.max(10, fontSize - 2))}>
              <Text size="sm" fw={500}>
                A-
              </Text>
            </ActionIcon>
            <ActionIcon variant="subtle" size="lg" onClick={() => setFontSize(Math.min(20, fontSize + 2))}>
              <Text size="sm" fw={500}>
                A+
              </Text>
            </ActionIcon>
          </>
        )}

        <Select
          value={viewMode}
          onChange={(value) => setViewMode(value || 'Table View')}
          data={['Table View', 'Card View']}
          size="sm"
          rightSection={<IconChevronDown size={14} />}
          style={{ minWidth: 150 }}
        />

        {viewMode === 'Table View' && (
          <Popover width={200} position="bottom-end" shadow="md">
            <Popover.Target>
              <Button variant="default" size="sm">
                Atur Kolom
              </Button>
            </Popover.Target>
            <Popover.Dropdown>
              <Stack gap="xs">
                <Text size="sm" fw={600}>
                  Atur Kolom
                </Text>
                <Checkbox
                  label="Method Label"
                  checked={visibleColumns.method_label}
                  onChange={() => toggleColumn('method_label')}
                  size="xs"
                />
                <Checkbox
                  label="Message Title"
                  checked={visibleColumns.message_title}
                  onChange={() => toggleColumn('message_title')}
                  size="xs"
                />
                <Checkbox
                  label="Message"
                  checked={visibleColumns.message}
                  onChange={() => toggleColumn('message')}
                  size="xs"
                />
                <Checkbox
                  label="Tanggal"
                  checked={visibleColumns.tanggal}
                  onChange={() => toggleColumn('tanggal')}
                  size="xs"
                />
                <Checkbox
                  label="Hapus"
                  checked={visibleColumns.hapus}
                  onChange={() => toggleColumn('hapus')}
                  size="xs"
                />
              </Stack>
            </Popover.Dropdown>
          </Popover>
        )}
      </Group>

      {/* Search */}
      <TextInput
        placeholder="Cari..."
        leftSection={<IconSearch size={16} />}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.currentTarget.value)}
        size="sm"
      />

      {/* Table View */}
      {viewMode === 'Table View' && (
        <Box style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: `${fontSize}px` }}>
            <thead>
              <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                {visibleColumns.method_label && (
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>
                    method_label
                  </th>
                )}
                {visibleColumns.message_title && (
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>
                    message_title
                  </th>
                )}
                {visibleColumns.message && (
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>message</th>
                )}
                {visibleColumns.tanggal && (
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>
                    Tanggal *
                  </th>
                )}
                {visibleColumns.hapus && (
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Hapus</th>
                )}
              </tr>
            </thead>
            <tbody>
              {filteredMessages.map((msg, index) => (
                <tr
                  key={msg.id}
                  style={{ borderBottom: '1px solid #e9ecef', backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa' }}
                >
                  {visibleColumns.method_label && (
                    <td style={{ padding: '12px 16px', color: '#495057' }}>{msg.method_label}</td>
                  )}
                  {visibleColumns.message_title && (
                    <td style={{ padding: '12px 16px', color: '#495057' }}>{msg.message_title}</td>
                  )}
                  {visibleColumns.message && (
                    <td style={{ padding: '12px 16px', color: '#495057' }}>
                      <Tooltip
                        label={msg.message}
                        withArrow
                        multiline
                        w={500}
                        position="top"
                        styles={{
                          tooltip: {
                            whiteSpace: 'pre-wrap',
                            wordBreak: 'break-word',
                          },
                        }}
                      >
                        <Text
                          size="sm"
                          style={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            maxWidth: '400px',
                            cursor: 'pointer',
                          }}
                        >
                          {msg.message}
                        </Text>
                      </Tooltip>
                    </td>
                  )}
                  {visibleColumns.tanggal && <td style={{ padding: '12px 16px', color: '#495057' }}>{msg.tanggal}</td>}
                  {visibleColumns.hapus && (
                    <td style={{ padding: '12px 16px' }}>
                      <Button size="xs" color="red" variant="light" onClick={() => handleDeleteMessage(msg.id)}>
                        Hapus
                      </Button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      )}

      {/* Card View */}
      {viewMode === 'Card View' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
          {filteredMessages.map((msg) => (
            <Card key={msg.id} withBorder radius="md" p="md">
              <Stack gap="xs">
                <Group justify="space-between">
                  <Text size="xs" c="dimmed">
                    {msg.method_label}
                  </Text>
                  <Button size="xs" color="red" variant="light" onClick={() => handleDeleteMessage(msg.id)}>
                    Hapus
                  </Button>
                </Group>
                <Text size="sm" fw={600} c="#02626b">
                  {msg.message_title}
                </Text>
                <Tooltip
                  label={msg.message}
                  withArrow
                  multiline
                  w={400}
                  position="top"
                  disabled={msg.message.length <= 60}
                  styles={{
                    tooltip: {
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word',
                    },
                  }}
                >
                  <Text size="sm" lineClamp={2} style={{ cursor: msg.message.length > 60 ? 'pointer' : 'default' }}>
                    {msg.message}
                  </Text>
                </Tooltip>
                <Text size="xs" c="dimmed">
                  Tanggal: {msg.tanggal}
                </Text>
              </Stack>
            </Card>
          ))}
        </div>
      )}

      {/* Tambah Pesan Button */}
      <Button
        variant="outline"
        color="#02626b"
        leftSection={<IconPlus size={16} />}
        fullWidth
        size="sm"
        onClick={() => setAddMessageModalOpened(true)}
      >
        Tambah Pesan
      </Button>

      {/* Modal - Pilih Template Message */}
      <Modal
        opened={addMessageModalOpened}
        onClose={() => setAddMessageModalOpened(false)}
        title="Pilih Template Pesan"
        centered
        size="xl"
      >
        <Stack gap="md">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '12px' }}>
            {dummyMessageTemplates.map((template) => (
              <Card
                key={template.id}
                withBorder
                radius="md"
                p="md"
                style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                onClick={() => handleSelectTemplate(template)}
              >
                <Stack gap="xs">
                  <Text size="sm" fw={600} c="#02626b">
                    {template.title}
                  </Text>
                  <Text size="xs" c="dimmed" lineClamp={3}>
                    {template.preview}
                  </Text>
                </Stack>
              </Card>
            ))}
          </div>
        </Stack>
      </Modal>
    </Stack>
  );
}