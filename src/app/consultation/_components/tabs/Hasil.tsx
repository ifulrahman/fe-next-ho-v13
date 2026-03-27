'use client';

import { useState } from 'react';
import {
  ActionIcon,
  Box,
  Button,
  Group,
  Select,
  Stack,
  Text,
  Textarea,
  TextInput,
  Title,
  Modal,
} from '@mantine/core';
import {
  IconChevronDown,
  IconPlus,
  IconX,
  IconCheck,
} from '@tabler/icons-react';

interface HasilProps {
  consultationId: string;
}

export default function Hasil({ consultationId: __consultationId }: HasilProps) {
  const [tableFontSize, setTableFontSize] = useState(14);
  const [viewMode, setViewMode] = useState('Table View');
  const [tindakanList, setTindakanList] = useState<any[]>([]);
  const [uploadedPhotos, setUploadedPhotos] = useState<any[]>([]);
  const [photoModalOpened, setPhotoModalOpened] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [tempPhotos, setTempPhotos] = useState<any[]>([]);

  return (
    <Stack gap="xl">
      {/* Plan */}
      <div>
        <Title order={5} mb="sm">
          Plan
        </Title>
        <Textarea placeholder="Plan (Penatalaksanaan)" minRows={5} autosize />
        <Text size="xs" c="dimmed" ta="right" mt={4}>
          0/3000
        </Text>
      </div>

      {/* Tindakan Section */}
      <div>
        <Group justify="space-between" align="center" mb="md">
          <Title order={5}>Tindakan</Title>
          <Group gap="xs">
            <ActionIcon
              variant="subtle"
              size="lg"
              onClick={() => setTableFontSize(Math.max(10, tableFontSize - 2))}
            >
              <Text size="sm" fw={500}>
                A-
              </Text>
            </ActionIcon>
            <ActionIcon
              variant="subtle"
              size="lg"
              onClick={() => setTableFontSize(Math.min(20, tableFontSize + 2))}
            >
              <Text size="sm" fw={500}>
                A+
              </Text>
            </ActionIcon>
            <Select
              value={viewMode}
              onChange={(value) => setViewMode(value || 'Table View')}
              data={['Table View', 'Card View']}
              size="sm"
              rightSection={<IconChevronDown size={14} />}
              style={{ minWidth: 150 }}
            />
          </Group>
        </Group>

        {tindakanList.length === 0 ? (
          <Box ta="center" py="xl" c="dimmed">
            <Text>No Data Found.</Text>
          </Box>
        ) : viewMode === 'Table View' ? (
          <Box style={{ overflowX: 'auto' }}>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: `${tableFontSize}px`,
              }}
            >
              <thead>
                <tr
                  style={{
                    backgroundColor: '#f8f9fa',
                    borderBottom: '2px solid #dee2e6',
                  }}
                >
                  <th
                    style={{
                      padding: '12px 16px',
                      textAlign: 'left',
                      fontWeight: 600,
                      color: '#495057',
                    }}
                  >
                    Nama Tindakan *
                  </th>
                  <th
                    style={{
                      padding: '12px 16px',
                      textAlign: 'left',
                      fontWeight: 600,
                      color: '#495057',
                    }}
                  >
                    ICD-9 CM
                  </th>
                  <th
                    style={{
                      padding: '12px 16px',
                      textAlign: 'left',
                      fontWeight: 600,
                      color: '#495057',
                    }}
                  >
                    Poli/Kategori
                  </th>
                  <th
                    style={{
                      padding: '12px 16px',
                      textAlign: 'left',
                      fontWeight: 600,
                      color: '#495057',
                    }}
                  >
                    Jumlah *
                  </th>
                  <th
                    style={{
                      padding: '12px 16px',
                      textAlign: 'left',
                      fontWeight: 600,
                      color: '#495057',
                    }}
                  >
                    Harga
                  </th>
                  <th
                    style={{
                      padding: '12px 16px',
                      textAlign: 'left',
                      fontWeight: 600,
                      color: '#495057',
                    }}
                  >
                    Harga Total *
                  </th>
                  <th
                    style={{
                      padding: '12px 16px',
                      textAlign: 'center',
                      fontWeight: 600,
                      color: '#495057',
                    }}
                  />
                </tr>
              </thead>
              <tbody>
                {tindakanList.map((item, index) => (
                  <tr
                    key={index}
                    style={{
                      borderBottom: '1px solid #e9ecef',
                      backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa',
                    }}
                  >
                    <td style={{ padding: '12px 16px' }}>
                      <Group gap="xs">
                        <ActionIcon
                          size="sm"
                          variant="subtle"
                          onClick={() => {
                            const newList = tindakanList.filter((_, i) => i !== index);
                            setTindakanList(newList);
                          }}
                        >
                          <IconX size={14} />
                        </ActionIcon>
                        <Select
                          placeholder="- 21 jan"
                          data={['- 21 jan', '- 22 jan', '- 23 jan']}
                          size="xs"
                          style={{ minWidth: 120 }}
                        />
                      </Group>
                    </td>
                    <td style={{ padding: '12px 16px', color: '#495057', fontSize: '13px' }}>
                      12.59 - Other facilitation of intraocular circulat ...
                    </td>
                    <td style={{ padding: '12px 16px', color: '#495057' }}>USG</td>
                    <td style={{ padding: '12px 16px' }}>
                      <Group gap="xs" wrap="nowrap">
                        <ActionIcon
                          size="sm"
                          variant="default"
                          onClick={() => {
                            const newList = [...tindakanList];
                            newList[index].jumlah = Math.max(1, (newList[index].jumlah || 1) - 1);
                            setTindakanList(newList);
                          }}
                        >
                          −
                        </ActionIcon>
                        <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>
                          {item.jumlah || 1}
                        </Text>
                        <ActionIcon
                          size="sm"
                          variant="default"
                          onClick={() => {
                            const newList = [...tindakanList];
                            newList[index].jumlah = (newList[index].jumlah || 1) + 1;
                            setTindakanList(newList);
                          }}
                        >
                          +
                        </ActionIcon>
                      </Group>
                    </td>
                    <td style={{ padding: '12px 16px', color: '#495057' }}>55000</td>
                    <td style={{ padding: '12px 16px', color: '#495057', fontWeight: 600 }}>
                      Rp{((item.jumlah || 1) * 55000).toLocaleString('id-ID')},00
                    </td>
                    <td style={{ padding: '12px 16px', textAlign: 'center' }}>
                      <ActionIcon
                        color="red"
                        variant="subtle"
                        onClick={() => {
                          const newList = tindakanList.filter((_, i) => i !== index);
                          setTindakanList(newList);
                        }}
                      >
                        <IconX size={16} />
                      </ActionIcon>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Box>
        ) : (
          /* Card View */
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '16px',
            }}
          >
            {tindakanList.map((item, index) => (
              <Box
                key={index}
                p="md"
                style={{
                  border: '1px solid #dee2e6',
                  borderRadius: '8px',
                  backgroundColor: 'white',
                }}
              >
                <Stack gap="xs">
                  <Group justify="space-between">
                    <Select
                      placeholder="- 21 jan"
                      data={['- 21 jan', '- 22 jan', '- 23 jan']}
                      size="xs"
                      style={{ flex: 1 }}
                    />
                    <ActionIcon
                      color="red"
                      variant="subtle"
                      onClick={() => {
                        const newList = tindakanList.filter((_, i) => i !== index);
                        setTindakanList(newList);
                      }}
                    >
                      <IconX size={16} />
                    </ActionIcon>
                  </Group>
                  <div>
                    <Text size="xs" c="dimmed">
                      ICD-9 CM
                    </Text>
                    <Text size="sm">12.59 - Other facilitation of intraocular circulat ...</Text>
                  </div>
                  <div>
                    <Text size="xs" c="dimmed">
                      Poli/Kategori
                    </Text>
                    <Text size="sm">USG</Text>
                  </div>
                  <div>
                    <Text size="xs" c="dimmed">
                      Jumlah
                    </Text>
                    <Group gap="xs" wrap="nowrap">
                      <ActionIcon
                        size="sm"
                        variant="default"
                        onClick={() => {
                          const newList = [...tindakanList];
                          newList[index].jumlah = Math.max(1, (newList[index].jumlah || 1) - 1);
                          setTindakanList(newList);
                        }}
                      >
                        −
                      </ActionIcon>
                      <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>
                        {item.jumlah || 1}
                      </Text>
                      <ActionIcon
                        size="sm"
                        variant="default"
                        onClick={() => {
                          const newList = [...tindakanList];
                          newList[index].jumlah = (newList[index].jumlah || 1) + 1;
                          setTindakanList(newList);
                        }}
                      >
                        +
                      </ActionIcon>
                    </Group>
                  </div>
                  <Group justify="space-between" mt="xs">
                    <div>
                      <Text size="xs" c="dimmed">
                        Harga
                      </Text>
                      <Text size="sm">55000</Text>
                    </div>
                    <div>
                      <Text size="xs" c="dimmed">
                        Harga Total
                      </Text>
                      <Text size="sm" fw={600}>
                        Rp{((item.jumlah || 1) * 55000).toLocaleString('id-ID')},00
                      </Text>
                    </div>
                  </Group>
                </Stack>
              </Box>
            ))}
          </div>
        )}

        <Group gap="md" mt="md">
          <Button
            variant="filled"
            color="#02626b"
            size="sm"
            onClick={() => setTindakanList([...tindakanList, { jumlah: 1 }])}
          >
            Tambah
          </Button>
          <Button variant="filled" color="red" size="sm" onClick={() => setTindakanList([])}>
            Batal
          </Button>
        </Group>
      </div>

      {/* Catatan */}
      <div>
        <Title order={5} mb="sm">
          Catatan
        </Title>
        <Textarea placeholder="" minRows={4} autosize />
        <Text size="xs" c="dimmed" ta="right" mt={4}>
          0/300
        </Text>
      </div>

      {/* Foto Catatan/Kondisi */}
      <div>
        <Title order={5} mb="sm">
          Foto Catatan/Kondisi
        </Title>

        {uploadedPhotos.length > 0 && (
          <Stack gap="md" mb="md">
            {uploadedPhotos.map((photo, index) => (
              <Box key={index} style={{ position: 'relative' }}>
                <Group gap="md" align="flex-start">
                  <img
                    src={photo.preview}
                    alt={`Upload ${index + 1}`}
                    style={{
                      width: 200,
                      height: 150,
                      objectFit: 'cover',
                      borderRadius: 8,
                      border: '1px solid #dee2e6',
                    }}
                  />
                  <Stack style={{ flex: 1 }} gap="xs">
                    <TextInput
                      value={photo.caption}
                      onChange={(e) => {
                        const newPhotos = [...uploadedPhotos];
                        newPhotos[index].caption = e.target.value;
                        setUploadedPhotos(newPhotos);
                      }}
                      placeholder="Masukan keterangan..."
                      size="sm"
                    />
                    <Text size="xs" c="dimmed">
                      {photo.caption.length}/500
                    </Text>
                  </Stack>
                  <Group gap="xs">
                    <ActionIcon color="blue" variant="light" size="lg">
                      <IconCheck size={18} />
                    </ActionIcon>
                    <ActionIcon
                      color="red"
                      variant="light"
                      size="lg"
                      onClick={() => {
                        const newPhotos = uploadedPhotos.filter((_, i) => i !== index);
                        setUploadedPhotos(newPhotos);
                      }}
                    >
                      <IconX size={18} />
                    </ActionIcon>
                  </Group>
                </Group>
              </Box>
            ))}
          </Stack>
        )}

        <Box
          onClick={() => {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*,.pdf';
            input.multiple = true;
            input.onchange = (e: any) => {
              const files = Array.from(e.target.files || []);
              const newPhotos = files.map((file: any) => ({
                file,
                preview: URL.createObjectURL(file),
                caption: '',
              }));
              setTempPhotos(newPhotos);
              setCurrentPhotoIndex(0);
              setPhotoModalOpened(true);
            };
            input.click();
          }}
          style={{
            width: 100,
            height: 100,
            border: '2px dashed #dee2e6',
            borderRadius: 8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            backgroundColor: '#f8f9fa',
            transition: 'all 0.2s',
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
          <IconPlus size={32} color="#02626b" />
        </Box>
        <Text size="xs" c="dimmed" mt="xs">
          Unggah lampiran Foto/Dokumen(Rekomendasi ukuran file &lt;10 Mb)
        </Text>
      </div>

      {/* Modal Upload Foto dengan Caption */}
      <Modal
        opened={photoModalOpened}
        onClose={() => {
          setPhotoModalOpened(false);
          setTempPhotos([]);
          setCurrentPhotoIndex(0);
        }}
        centered
        size="lg"
        padding="xl"
        radius="lg"
        title={<Title order={4} c="#02626b">Tambah Foto Catatan / Kondisi Pasien</Title>}
      >
        <Stack gap="lg">
          {tempPhotos.length > 0 && (
            <>
              {/* Preview Foto */}
              <Box
                style={{
                  width: '100%',
                  height: 300,
                  borderRadius: 8,
                  overflow: 'hidden',
                  backgroundColor: '#000',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  src={tempPhotos[currentPhotoIndex]?.preview}
                  alt="Preview"
                  style={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'contain',
                  }}
                />
              </Box>

              {/* Caption Input */}
              <div>
                <Text size="sm" fw={600} mb="xs">
                  Keterangan Foto *
                </Text>
                <Textarea
                  placeholder="Masukan keterangan..."
                  value={tempPhotos[currentPhotoIndex]?.caption || ''}
                  onChange={(e) => {
                    const newPhotos = [...tempPhotos];
                    newPhotos[currentPhotoIndex].caption = e.target.value;
                    setTempPhotos(newPhotos);
                  }}
                  minRows={3}
                  autosize
                />
                <Text size="xs" c="dimmed" ta="right" mt={4}>
                  {(tempPhotos[currentPhotoIndex]?.caption || '').length}/500
                </Text>
              </div>

              {/* Navigation */}
              <Group justify="center" gap="md">
                <ActionIcon
                  variant="subtle"
                  size="lg"
                  onClick={() => setCurrentPhotoIndex(Math.max(0, currentPhotoIndex - 1))}
                  disabled={currentPhotoIndex === 0}
                >
                  <Text size="lg">‹</Text>
                </ActionIcon>

                <Text size="sm" fw={500}>
                  Foto {currentPhotoIndex + 1} dari {tempPhotos.length}
                </Text>

                <ActionIcon
                  variant="subtle"
                  size="lg"
                  onClick={() =>
                    setCurrentPhotoIndex(Math.min(tempPhotos.length - 1, currentPhotoIndex + 1))
                  }
                  disabled={currentPhotoIndex === tempPhotos.length - 1}
                >
                  <Text size="lg">›</Text>
                </ActionIcon>
              </Group>

              {/* Action Buttons */}
              <Group grow gap="md">
                <Button
                  variant="outline"
                  color="#02626b"
                  size="md"
                  onClick={() => {
                    setPhotoModalOpened(false);
                    setTempPhotos([]);
                    setCurrentPhotoIndex(0);
                  }}
                >
                  Batal
                </Button>
                <Button
                  variant="filled"
                  color="#02626b"
                  size="md"
                  onClick={() => {
                    setUploadedPhotos([...uploadedPhotos, ...tempPhotos]);
                    setPhotoModalOpened(false);
                    setTempPhotos([]);
                    setCurrentPhotoIndex(0);
                  }}
                >
                  Simpan
                </Button>
              </Group>
            </>
          )}
        </Stack>
      </Modal>
    </Stack>
  );
}