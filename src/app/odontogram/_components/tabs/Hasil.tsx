'use client';

import { useRef, useState } from 'react';
import {
  ActionIcon,
  Box,
  Button,
  Group,
  Radio,
  Select,
  Stack,
  Table,
  Text,
  Textarea,
  TextInput,
  Title,
  Modal,
  MultiSelect,
} from '@mantine/core';
import {
  IconChevronDown,
  IconChevronUp,
  IconPlus,
  IconX,
  IconCheck,
  IconArrowLeft,
} from '@tabler/icons-react';
import OdontogramCanvas, { type OdontogramCanvasRef } from '@/app/odontogram/_components/odontogram/OdontogramCanvas';
import ModeSelector from '@/app/odontogram/_components/odontogram/ModeSelector';
import { ODONTOGRAM_MODE_DEFAULT } from '@/app/odontogram/_components/odontogram/constants';

interface HasilProps {
  consultationId: string;
}

export default function Hasil({ consultationId: _consultationId }: HasilProps) {
  const odontogramRef = useRef<OdontogramCanvasRef>(null);

  const [activeMode, setActiveMode] = useState(ODONTOGRAM_MODE_DEFAULT);

  const handleModeChange = (mode: number) => {
    setActiveMode(mode);
    odontogramRef.current?.setMode(mode);
  };

  const [splitScreenOpened, setSplitScreenOpened] = useState(false);
  const [activeTab, setActiveTab] = useState('singkatan');

  // Anamnesa collapse
  const [keluhanOpened, setKeluhanOpened] = useState(true);

  // Photo upload states
  const [uploadedPhotos, setUploadedPhotos] = useState<any[]>([]);
  const [photoModalOpened, setPhotoModalOpened] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [tempPhotos, setTempPhotos] = useState<any[]>([]);

  // Diastema & Gigi Anomali
  const [diastema, setDiastema] = useState('tidak');
  const [gigiAnomali, setGigiAnomali] = useState('tidak');

  // Plan tindakan
  const [planList, setPlanList] = useState<any[]>([]);
  const [planInputRows, setPlanInputRows] = useState<any[]>([
    { id: 1, nomorGigi: '', bagianGigi: '', tindakan: '', bahanRestorasi: '' }
  ]);

  // Error modal state
  const [errorModalOpened, setErrorModalOpened] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Assessment inputs (gigi)
  const [assessmentInputs, setAssessmentInputs] = useState<{ [key: string]: string }>({});

  // MultiSelect states untuk Anamnesa
  const [selectedAlergi, setSelectedAlergi] = useState<string[]>([]);
  const [selectedPenyakitPribadi, setSelectedPenyakitPribadi] = useState<string[]>([]);
  const [selectedPenyakitKeluarga, setSelectedPenyakitKeluarga] = useState<string[]>([]);
  const [selectedPengobatan, setSelectedPengobatan] = useState<string[]>([]);

  // Status Kehamilan
  const [statusKehamilan, setStatusKehamilan] = useState('tidak-hamil');

  // Dummy data untuk MultiSelect options
  const alergiOptions = [
    'Tidak ada alergi',
    'Penisilin',
    'Sulfa',
    'Aspirin',
    'Seafood',
    'Peanuts',
  ];

  const penyakitPribadiOptions = [
    'Tidak ada',
    'Diabetes',
    'Hipertensi',
    'Asma',
    'J45.909: Asma tidak spesifik',
    'Gastritis',
  ];

  const penyakitKeluargaOptions = [
    'Tidak ada',
    'Diabetes',
    'Hipertensi',
    'Kanker',
    'Jantung',
    'Stroke',
  ];

  const pengobatanOptions = [
    'Tidak ada',
    'Paracetamol',
    'Amoxicillin',
    'Ibuprofen',
    'Metformin',
    'Amlodipine',
  ];

  // Function to remove selected item
  const removeItem = (
    value: string,
    type: 'alergi' | 'penyakit-pribadi' | 'penyakit-keluarga' | 'pengobatan'
  ) => {
    switch (type) {
      case 'alergi':
        setSelectedAlergi((prev) => prev.filter((item) => item !== value));
        break;
      case 'penyakit-pribadi':
        setSelectedPenyakitPribadi((prev) => prev.filter((item) => item !== value));
        break;
      case 'penyakit-keluarga':
        setSelectedPenyakitKeluarga((prev) => prev.filter((item) => item !== value));
        break;
      case 'pengobatan':
        setSelectedPengobatan((prev) => prev.filter((item) => item !== value));
        break;
    }
  };

  // Render selected tags
  const renderSelectedTags = (
    items: string[],
    type: 'alergi' | 'penyakit-pribadi' | 'penyakit-keluarga' | 'pengobatan'
  ) => {
    if (items.length === 0) {
      return null;
    }

    return (
      <Group gap="xs" mt="md">
        {items.map((item) => (
          <Box
            key={item}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              backgroundColor: '#02626b',
              color: 'white',
              borderRadius: '20px',
              fontSize: '14px',
              fontWeight: 500,
            }}
          >
            <Text size="sm" style={{ color: 'white' }}>
              {item}
            </Text>
            <Box
              onClick={() => {
                removeItem(item, type);
              }}
              style={{
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.3)',
              }}
            >
              <IconX size={14} color="white" />
            </Box>
          </Box>
        ))}
      </Group>
    );
  };

  // Plan functions
  const addPlanRow = () => {
    const newRow = {
      id: Date.now(),
      nomorGigi: '',
      bagianGigi: '',
      tindakan: '',
      bahanRestorasi: ''
    };
    setPlanInputRows([...planInputRows, newRow]);
  };

  const removePlanRow = (id: number) => {
    if (planInputRows.length > 1) {
      setPlanInputRows(planInputRows.filter(row => row.id !== id));
    }
  };

  const updatePlanRow = (id: number, field: string, value: string) => {
    setPlanInputRows(planInputRows.map(row =>
      row.id === id ? { ...row, [field]: value } : row
    ));
  };

  const savePlanRows = () => {
    // Validasi: pastikan semua field terisi
    const invalidRows = planInputRows.filter(row =>
      !row.nomorGigi || !row.bagianGigi || !row.tindakan || !row.bahanRestorasi
    );

    if (invalidRows.length > 0) {
      setErrorMessage('Mohon lengkapi semua field sebelum menyimpan!');
      setErrorModalOpened(true);
      return;
    }

    // Simpan ke planList
    const newPlans = planInputRows.map(row => ({
      nomorGigi: row.nomorGigi,
      bagianGigi: row.bagianGigi,
      tindakan: row.tindakan,
      bahanRestorasi: row.bahanRestorasi
    }));

    setPlanList([...planList, ...newPlans]);

    // Reset input rows
    setPlanInputRows([
      { id: Date.now(), nomorGigi: '', bagianGigi: '', tindakan: '', bahanRestorasi: '' }
    ]);
  };

  // Permukaan Gigi
  const permukaanGigi = [
    { singkatan: 'M', arti: 'MESIAL' },
    { singkatan: 'O', arti: 'OCCLUSAL' },
    { singkatan: 'D', arti: 'DISTAL' },
    { singkatan: 'V', arti: 'VESTIBULAR/BUKAL/LABIAL' },
    { singkatan: 'L', arti: 'LINGUAL/PALATAL' },
  ];

  // Keadaan Gigi
  const keadaanGigi = [
    { singkatan: 'sou', arti: 'Gigi sehat, normal, tanpa kelainan', keterangan: '' },
    { singkatan: 'non', arti: 'Gigi tidak ada/tidak diketahui', keterangan: '' },
    { singkatan: 'une', arti: 'Un-erupted', keterangan: 'Perlu dukungan Ro photo (usia dewasa)' },
    { singkatan: 'pre', arti: 'Partial erupted', keterangan: '' },
    { singkatan: 'imv', arti: 'Impacted visible', keterangan: 'impaksi' },
    { singkatan: 'ano', arti: 'Anomali', keterangan: 'Peg shape, rudimeter, supernumerary DLL' },
    { singkatan: 'dia', arti: 'Diastema', keterangan: 'Ada jarak antar gigi' },
    { singkatan: 'att', arti: 'Atrisi', keterangan: '' },
    { singkatan: 'abr', arti: 'Abrasi', keterangan: '' },
    { singkatan: 'car', arti: 'Caries / karies', keterangan: 'Harus diikuti pemukaan giginya (MODIVL), misal: O Car, OM car' },
    { singkatan: 'cfr', arti: 'Crown Fracture/ Fraktur Mahkota', keterangan: "Bisa di tambahkan informasi frakturnya, misal: cfr '1/2 insisal'" },
    { singkatan: 'nvt', arti: 'Gigi Non Vital', keterangan: 'Biasanya diikuti kondisi karies/ tumpatan, misal: O Car-nvt' },
    { singkatan: 'rrx', arti: 'Sisa Akar', keterangan: '' },
    { singkatan: 'mis', arti: 'Gigi Hilang', keterangan: '' },
  ];

  // Bahan Restorasi
  const bahanRestorasi = [
    { singkatan: 'amf', arti: 'Amalgam Filling', keterangan: 'Harus di ikuti permukaan gigi (MODVL) misal O amf' },
    { singkatan: 'gif', arti: 'GIC/Silika', keterangan: 'Misal : O gif' },
    { singkatan: 'cof', arti: 'Composite filling', keterangan: 'Misal: MO cof' },
    { singkatan: 'fis', arti: 'Fissure Sealant', keterangan: 'Misal : O fis' },
    { singkatan: 'inl', arti: 'Inlay', keterangan: '' },
    { singkatan: 'onl', arti: 'Onlay', keterangan: '' },
  ];

  // Restorasi
  const restorasi = [
    { singkatan: 'fmc', arti: 'Full Metal Crown', keterangan: 'Mahkota Logam' },
    { singkatan: 'poc', arti: 'Porcelain Crown', keterangan: 'Mahkota Porcelain' },
    { singkatan: 'mpc', arti: 'Metal Porcelain Crown', keterangan: '' },
    { singkatan: 'gmc', arti: 'Gold Metal Crown', keterangan: '' },
    { singkatan: 'rct', arti: 'Root Canal Treatment/Perawatan Saluran Akar', keterangan: 'Biasanya diikuti kondisi tumpatan/restorasi, misal: O amf-rct; poc-rct' },
    { singkatan: 'ipx', arti: 'Implan', keterangan: '' },
    { singkatan: 'meb', arti: 'Metal Bridge', keterangan: 'Jembatan Logam' },
    { singkatan: 'pob', arti: 'Porcelain Bridge', keterangan: 'Jembatan Porcelain' },
    { singkatan: 'pon', arti: 'Pontic', keterangan: 'Bisa di tambah kondisi missing Misal: mis-pon' },
    { singkatan: 'abu', arti: 'Gigi abutment', keterangan: 'Gigi Penyangga' },
  ];

  // Protesa
  const protesa = [
    { singkatan: 'prd', arti: 'Partial Denture', keterangan: 'Gigi Tiruan Sebagian' },
    { singkatan: 'fld', arti: 'Full Denture', keterangan: 'Gigi Tiruan Lengkap' },
    { singkatan: 'acr', arti: 'Acrilic', keterangan: 'Misal: prd-acr (Gigi tiruan sebagian akrilik)' },
  ];

  // Daftar Simbol dengan REAL IMAGES
  const daftarSimbol = [
    {
      image: '/images/odontogram/symbols/Geraham_Amf_1.png',
      text: 'amf',
      keterangan: 'Tambalan Amalgam = amf'
    },
    {
      image: '/images/odontogram/symbols/Geraham_cof_1.png',
      text: 'cof',
      keterangan: 'Tambalan Composite (di arsir) (cof)\n⬚ = di arsir'
    },
    {
      image: '/images/odontogram/symbols/Geraham_fis_1.png',
      text: 'fis',
      keterangan: 'pit dan fissure sealant = (fis)'
    },
    {
      image: '/images/odontogram/symbols/nvt.png',
      text: 'nvt',
      keterangan: 'gigi non-vital (nvt)'
    },
    {
      image: '/images/odontogram/symbols/rct.png',
      text: 'rct',
      keterangan: 'Perawatan Saluran Akar (rct)'
    },
    {
      image: '/images/odontogram/symbols/non.png',
      text: 'non',
      keterangan: 'gigi tidak ada, tidak diketahui ada atau tidak ada. (non)'
    },
    {
      image: '/images/odontogram/symbols/une.png',
      text: 'une',
      keterangan: 'Un-Erupted (une)'
    },
    {
      image: '/images/odontogram/symbols/pre.png',
      text: 'pre',
      keterangan: 'Partial Erupt (pre)'
    },
    {
      image: '/images/odontogram/symbols/Geraham_sou.png',
      text: 'sou',
      keterangan: 'Normal/ baik (sou)'
    },
    {
      image: '/images/odontogram/symbols/ano.png',
      text: 'ano',
      keterangan: 'Anomali (ano)\nPegshaped, micro, fusi, etc'
    },
    {
      image: '/images/odontogram/symbols/Geraham_car_1.png',
      text: 'car',
      keterangan: 'Caries = Tambalan sementara (car)\n(garis batas caries dibuat sesuai posisi caries, dan di posisi caries ditulis di tabel, misal O-car)'
    },
    {
      image: '/images/odontogram/symbols/cfr.png',
      text: 'cfr',
      keterangan: 'fracture (cfr)'
    },
    {
      image: '/images/odontogram/symbols/Geraham_Amf_1.png',
      text: 'amf-rct',
      keterangan: 'Tambalan Amalgam pada gigi non vital = Root Canal Filling ( ..... amf - rct)'
    },
    {
      image: '/images/odontogram/symbols/Seri_Cof_4.png',
      text: 'cof-rct',
      keterangan: 'Tambalan Composite pada gigi non-vital = Root Canal Filling ( ..... cof - rct)'
    },
    {
      image: '/images/odontogram/symbols/Geraham_sou.png',
      text: 'fmc',
      keterangan: 'Full metal crown pada gigi vital (fmc)'
    },
    {
      image: '/images/odontogram/symbols/Geraham_sou.png',
      text: 'fmc-rct',
      keterangan: 'Full metal crown pada gigi non-vital (fmc-rct)'
    },
    {
      image: '/images/odontogram/symbols/poc.png',
      text: 'poc',
      keterangan: 'Porcelain crown pada gigi vital (poc)'
    },
    {
      image: '/images/odontogram/symbols/poc.png',
      text: 'poc-rct',
      keterangan: 'Porcelain crown pada gigi non vital (poc-rct)'
    },
    {
      image: '/images/odontogram/symbols/rrx.png',
      text: 'rrx',
      keterangan: 'Sisa Akar (rrx)'
    },
    {
      image: '/images/odontogram/symbols/mis.png',
      text: 'mis',
      keterangan: 'Gigi hilang (mis)'
    },
    {
      image: '/images/odontogram/symbols/ipx.png',
      text: 'ipx-poc',
      keterangan: 'Implant + Porcelain crown (ipx - poc)'
    },
    {
      image: '/images/odontogram/symbols/meb_PON.png',
      text: 'meb',
      keterangan: 'Full metal bridge 3 units. (meb) (masing-masing gigi dijelaskan, Pontic =PON)'
    },
    {
      image: '/images/odontogram/symbols/pob.png',
      text: 'pob',
      keterangan: 'Porcelain bridge 4 units (pob)'
    },
    {
      image: '/images/odontogram/symbols/meb.png',
      text: 'meb-cantilever',
      keterangan: 'full metal cantilever bridge (meb)'
    },
    {
      image: '/images/odontogram/symbols/rotasi.png',
      text: 'frm/acr',
      keterangan: 'Partial Denture/ Full Denture (frm =Frame; acr = Acrylic)'
    },
    {
      image: '/images/odontogram/symbols/rotasi.png',
      text: 'Missing Movement',
      keterangan: 'Missing Movement (Rotasi dll, arah gerakan diikuti kondisi penyebab gerakan, misal : diastema, erupsi dll)'
    },
  ];

  // OHI-S Index data
  const ohisData = [
    { gigi: '11', permukaan: 'Fasial' },
    { gigi: '16', permukaan: 'Bukal' },
    { gigi: '26', permukaan: 'Bukal' },
    { gigi: '31', permukaan: 'Lingual' },
    { gigi: '36', permukaan: 'Lingual' },
    { gigi: '41', permukaan: 'Fasial' },
  ];

  // Render Reference Panel (Daftar Singkatan)
  const renderReferencePanel = () => {
    return (
      <Box
        style={{
          height: '100vh',
          overflowY: 'auto',
          backgroundColor: 'white',
          borderLeft: '1px solid #dee2e6',
          padding: '24px',
        }}
      >
        {/* Header */}
        <Group justify="space-between" mb="xl">
          <Group gap="sm">
            <ActionIcon
              variant="subtle"
              size="lg"
              onClick={() => {
                setSplitScreenOpened(false);
              }}
            >
              <IconArrowLeft size={20} />
            </ActionIcon>
            <Title order={4} c="#02626b" fw={700}>
              Daftar Singkatan dan Simbol
            </Title>
          </Group>
        </Group>

        {/* Toggle Buttons */}
        <Group gap="md" grow mb="xl">
          <Button
            variant={activeTab === 'singkatan' ? 'filled' : 'outline'}
            color="#02626b"
            size="sm"
            onClick={() => {
              setActiveTab('singkatan');
            }}
          >
            Daftar Singkatan
          </Button>
          <Button
            variant={activeTab === 'simbol' ? 'filled' : 'outline'}
            color="#02626b"
            size="sm"
            onClick={() => {
              setActiveTab('simbol');
            }}
          >
            Simbol
          </Button>
        </Group>

        {/* Content */}
        {activeTab === 'singkatan' ? (
          <Stack gap="xl">
            {/* PERMUKAAN GIGI */}
            <Box>
              <Title order={5} mb="md" fw={700} c="#02626b">
                PERMUKAAN GIGI
              </Title>
              <Table striped highlightOnHover withTableBorder withColumnBorders>
                <Table.Thead style={{ backgroundColor: '#d6eef0' }}>
                  <Table.Tr>
                    <Table.Th>SINGKATAN</Table.Th>
                    <Table.Th>ARTI</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {permukaanGigi.map((item, i) => (
                    <Table.Tr key={i}>
                      <Table.Td>
                        <Text fw={600}>{item.singkatan}</Text>
                      </Table.Td>
                      <Table.Td>{item.arti}</Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Box>

            {/* KEADAAN GIGI */}
            <Box>
              <Title order={5} mb="md" fw={700} c="#02626b">
                KEADAAN GIGI
              </Title>
              <Table striped highlightOnHover withTableBorder withColumnBorders>
                <Table.Thead style={{ backgroundColor: '#d6eef0' }}>
                  <Table.Tr>
                    <Table.Th style={{ width: '15%' }}>SINGKATAN</Table.Th>
                    <Table.Th style={{ width: '35%' }}>ARTI</Table.Th>
                    <Table.Th>KETERANGAN</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {keadaanGigi.map((item, i) => (
                    <Table.Tr key={i}>
                      <Table.Td>
                        <Text fw={600}>{item.singkatan}</Text>
                      </Table.Td>
                      <Table.Td>
                        <Text fs="italic">{item.arti}</Text>
                      </Table.Td>
                      <Table.Td>{item.keterangan || '-'}</Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Box>

            {/* BAHAN RESTORASI */}
            <Box>
              <Title order={5} mb="md" fw={700} c="#02626b">
                BAHAN RESTORASI
              </Title>
              <Table striped highlightOnHover withTableBorder withColumnBorders>
                <Table.Thead style={{ backgroundColor: '#d6eef0' }}>
                  <Table.Tr>
                    <Table.Th style={{ width: '15%' }}>SINGKATAN</Table.Th>
                    <Table.Th style={{ width: '35%' }}>ARTI</Table.Th>
                    <Table.Th>KETERANGAN</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {bahanRestorasi.map((item, i) => (
                    <Table.Tr key={i}>
                      <Table.Td>
                        <Text fw={600}>{item.singkatan}</Text>
                      </Table.Td>
                      <Table.Td>{item.arti}</Table.Td>
                      <Table.Td>{item.keterangan || '-'}</Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Box>

            {/* RESTORASI */}
            <Box>
              <Title order={5} mb="md" fw={700} c="#02626b">
                RESTORASI
              </Title>
              <Table striped highlightOnHover withTableBorder withColumnBorders>
                <Table.Thead style={{ backgroundColor: '#d6eef0' }}>
                  <Table.Tr>
                    <Table.Th style={{ width: '15%' }}>SINGKATAN</Table.Th>
                    <Table.Th style={{ width: '35%' }}>ARTI</Table.Th>
                    <Table.Th>KETERANGAN</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {restorasi.map((item, i) => (
                    <Table.Tr key={i}>
                      <Table.Td>
                        <Text fw={600}>{item.singkatan}</Text>
                      </Table.Td>
                      <Table.Td>{item.arti}</Table.Td>
                      <Table.Td>{item.keterangan || '-'}</Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Box>

            {/* PROTESA */}
            <Box>
              <Title order={5} mb="md" fw={700} c="#02626b">
                PROTESA
              </Title>
              <Table striped highlightOnHover withTableBorder withColumnBorders>
                <Table.Thead style={{ backgroundColor: '#d6eef0' }}>
                  <Table.Tr>
                    <Table.Th style={{ width: '15%' }}>SINGKATAN</Table.Th>
                    <Table.Th style={{ width: '35%' }}>ARTI</Table.Th>
                    <Table.Th>KETERANGAN</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {protesa.map((item, i) => (
                    <Table.Tr key={i}>
                      <Table.Td>
                        <Text fw={600}>{item.singkatan}</Text>
                      </Table.Td>
                      <Table.Td>{item.arti}</Table.Td>
                      <Table.Td>{item.keterangan || '-'}</Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Box>
          </Stack>
        ) : (
          /* SIMBOL TAB */
          <Stack gap="md">
            {daftarSimbol.map((item, i) => (
              <Box
                key={i}
                p="md"
                style={{
                  backgroundColor: i % 2 === 0 ? '#f8f9fa' : 'white',
                  borderRadius: 8,
                  border: '1px solid #dee2e6',
                }}
              >
                <Group gap="lg" align="flex-start" wrap="nowrap">
                  <Box
                    style={{
                      minWidth: 100,
                      minHeight: 100,
                      padding: 12,
                      border: '2px solid #dee2e6',
                      borderRadius: 8,
                      backgroundColor: 'white',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.text}
                      style={{
                        width: '80px',
                        height: '80px',
                        objectFit: 'contain',
                      }}
                    />
                    <Text size="xs" c="dimmed" mt={8} fw={600}>
                      {item.text}
                    </Text>
                  </Box>
                  <Box style={{ flex: 1 }}>
                    <Text size="sm" style={{ whiteSpace: 'pre-line' }}>
                      {item.keterangan}
                    </Text>
                  </Box>
                </Group>
              </Box>
            ))}
          </Stack>
        )}
      </Box>
    );
  };

  return (
    <Box style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      {/* Main Content */}
      <Box
        style={{
          flex: splitScreenOpened ? '0 0 50%' : '1',
          overflowY: 'auto',
          padding: '24px',
          transition: 'all 0.3s ease',
        }}
      >
        <Stack gap="xl">
          {/* ANAMNESA */}
          <div>
            <Title order={5} mb="md" fw={700}>
              Anamnesa
            </Title>

            {/* Keluhan Pasien - Collapsible */}
            <Box
              mb="md"
              style={{
                border: '1px solid #dee2e6',
                borderRadius: 8,
                overflow: 'hidden',
              }}
            >
              <Group
                justify="space-between"
                p="md"
                style={{
                  cursor: 'pointer',
                  backgroundColor: '#f8f9fa',
                  borderBottom: keluhanOpened ? '1px solid #dee2e6' : 'none',
                }}
                onClick={() => {
                  setKeluhanOpened(!keluhanOpened);
                }}
              >
                <Text fw={600}>Keluhan Pasien</Text>
                <ActionIcon variant="subtle" size="sm">
                  {keluhanOpened ? <IconChevronUp size={18} /> : <IconChevronDown size={18} />}
                </ActionIcon>
              </Group>

              {keluhanOpened && (
                <Box p="md">
                  <Title order={6} size="sm" mb="sm">
                    Mata merah
                  </Title>

                  {/* Photo preview if exists */}
                  <Group gap="md" mb="md" align="flex-start">
                    <Box
                      style={{
                        width: 200,
                        height: 150,
                        backgroundColor: '#f1f3f5',
                        borderRadius: 8,
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <img
                        src="/images/odontogram/mata.png"
                        alt="Mata merah"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                      />
                    </Box>

                    <Box style={{ flex: 1 }}>
                      <Title order={6} size="sm" mb="xs">
                        Catatan
                      </Title>
                      <Stack gap={4}>
                        <Group gap="xs">
                          <Text size="sm" fw={600}>
                            Rasa
                          </Text>
                          <Text size="sm">• Gatal</Text>
                          <Text size="sm">• Panas</Text>
                          <Text size="sm">• Perih</Text>
                        </Group>
                        <Group gap="xs">
                          <Text size="sm" fw={600}>
                            Warna
                          </Text>
                          <Text size="sm">• Merah</Text>
                        </Group>
                      </Stack>
                    </Box>
                  </Group>
                </Box>
              )}
            </Box>

            {/* Alergi Pasien */}
            <Box mb="md">
              <Text size="sm" fw={500} mb="xs">
                Alergi Pasien
              </Text>
              <MultiSelect
                placeholder="Pilih Alergi"
                data={alergiOptions}
                value={selectedAlergi}
                onChange={setSelectedAlergi}
                searchable
                clearable
                hidePickedOptions
                size="sm"
              />
              {renderSelectedTags(selectedAlergi, 'alergi')}
            </Box>

            {/* Riwayat Penyakit Pribadi */}
            <Box mb="md">
              <Text size="sm" fw={500} mb="xs">
                Riwayat Penyakit Pribadi
              </Text>
              <MultiSelect
                placeholder="Pilih Penyakit"
                data={penyakitPribadiOptions}
                value={selectedPenyakitPribadi}
                onChange={setSelectedPenyakitPribadi}
                searchable
                clearable
                hidePickedOptions
                size="sm"
              />
              {renderSelectedTags(selectedPenyakitPribadi, 'penyakit-pribadi')}
            </Box>

            {/* Riwayat Penyakit Keluarga */}
            <Box mb="md">
              <Text size="sm" fw={500} mb="xs">
                Riwayat Penyakit Keluarga
              </Text>
              <MultiSelect
                placeholder="Pilih Penyakit"
                data={penyakitKeluargaOptions}
                value={selectedPenyakitKeluarga}
                onChange={setSelectedPenyakitKeluarga}
                searchable
                clearable
                hidePickedOptions
                size="sm"
              />
              {renderSelectedTags(selectedPenyakitKeluarga, 'penyakit-keluarga')}
            </Box>

            {/* Riwayat Pengobatan */}
            <Box mb="md">
              <Text size="sm" fw={500} mb="xs">
                Riwayat Pengobatan
              </Text>
              <MultiSelect
                placeholder="Pilih Produk"
                data={pengobatanOptions}
                value={selectedPengobatan}
                onChange={setSelectedPengobatan}
                searchable
                clearable
                hidePickedOptions
                size="sm"
              />
              {renderSelectedTags(selectedPengobatan, 'pengobatan')}
            </Box>

            {/* Status Kehamilan */}
            <Box>
              <Text size="sm" fw={500} mb="xs">
                Status Kehamilan
              </Text>
              <Radio.Group value={statusKehamilan} onChange={setStatusKehamilan}>
                <Group gap="xl">
                  <Radio value="sedang-hamil" label="Sedang Hamil" />
                  <Radio value="tidak-hamil" label="Tidak Hamil" />
                </Group>
              </Radio.Group>
            </Box>
          </div>

          {/* ASSESSMENT (KESIMPULAN) */}
          <div>
            <Title order={5} mb="md" fw={700}>
              Assessment (Kesimpulan)
            </Title>

            {/* Button */}
            <Button
              variant="outline"
              color="#02626b"
              size="sm"
              fullWidth
              onClick={() => {
                setSplitScreenOpened(!splitScreenOpened);
              }}
              styles={{
                root: {
                  borderWidth: 2,
                  fontWeight: 500,
                  '&:hover': {
                    backgroundColor: '#e6f7f5',
                  },
                },
              }}
              mb="xl"
            >
              {splitScreenOpened ? 'Tutup' : 'Buka'} Daftar Singkatan dan Simbol
            </Button>

            {/* Input Fields - QUADRANT 1 & 2 (Atas) */}
            <Stack gap="md" mb="lg">
              {[
                { left: '11', right: '21', leftChild: '[51]', rightChild: '[61]' },
                { left: '12', right: '22', leftChild: '[52]', rightChild: '[62]' },
                { left: '13', right: '23', leftChild: '[53]', rightChild: '[63]' },
                { left: '14', right: '24', leftChild: '[54]', rightChild: '[64]' },
                { left: '15', right: '25', leftChild: '[55]', rightChild: '[65]' },
                { left: '16', right: '26', leftChild: null, rightChild: null },
                { left: '17', right: '27', leftChild: null, rightChild: null },
                { left: '18', right: '28', leftChild: null, rightChild: null },
              ].map((row, index) => (
                <Group key={index} gap="md" align="center" wrap="nowrap">
                  <Box style={{ minWidth: 80, textAlign: 'left' }}>
                    <Text size="sm" fw={500}>
                      {row.left} {row.leftChild && <Text component="span" c="dimmed">{row.leftChild}</Text>}
                    </Text>
                  </Box>
                  <TextInput
                    placeholder=""
                    size="sm"
                    readOnly
                    styles={{ root: { flex: 1 } }}
                    value={assessmentInputs[row.left] || ''}
                  />
                  <TextInput
                    placeholder=""
                    size="sm"
                    readOnly
                    styles={{ root: { flex: 1 } }}
                    value={assessmentInputs[row.right] || ''}
                  />
                  <Box style={{ minWidth: 80, textAlign: 'right' }}>
                    <Text size="sm" fw={500}>
                      {row.rightChild && <Text component="span" c="dimmed">{row.rightChild}</Text>} {row.right}
                    </Text>
                  </Box>
                </Group>
              ))}
            </Stack>

            {/* INTERACTIVE ODONTOGRAM - CANVAS VERSION WITH MODE SELECTOR */}
            <Group align="flex-start" gap="lg" mb="xl">
              {/* Mode Selector - Left Side */}
              <Box style={{ flex: '0 0 250px' }}>
                <ModeSelector
                  activeMode={activeMode}
                  onModeChange={handleModeChange}
                />
              </Box>

              {/* Canvas - Right Side */}
              <Box style={{ flex: 1, overflowX: 'auto', minWidth: 0 }}>
                <OdontogramCanvas
                  ref={odontogramRef}
                  width={1200}
                  height={600}
                  onChange={(_geometry) => {

                    // AUTO-FILL LOGIC - FIXED VERSION
                    const jsonData = odontogramRef.current?.getGeometry();
                    if (jsonData && typeof jsonData === 'object' && 'odontogram' in jsonData) {
                      const fdiData = jsonData as any;
                      const teeth = fdiData.odontogram?.teeth || [];

                      const newInputs: { [key: string]: string } = {};

                      teeth.forEach((tooth: any) => {
                        const toothNum = tooth.tooth;
                        const status = tooth.status || 'normal';
                        const conditions = tooth.conditions || [];

                        const notes: string[] = [];

                        // HANDLE TOOTH STATUS (bukan 'normal')
                        if (status !== 'normal') {
                          const statusMap: { [key: string]: string } = {
                            'NON': 'Non-existent',
                            'UNE': 'Un-erupted',
                            'PRE': 'Partial erupted',
                            'ANO': 'Anomaly',
                            'RRX': 'Residual Root',
                            'MIS': 'Missing',
                          };

                          const statusText = statusMap[status] || status;
                          notes.push(statusText);
                        }

                        // HANDLE CONDITIONS
                        conditions.forEach((condition: any) => {
                          const type = condition.type;

                          // SKIP EXTRACTION (sudah ada di status MIS)
                          if (type === 'EXTRACTION') { return; }

                          // HANDLE ARROWS - dengan direction
                          if (type === 'ARROW') {
                            const direction = condition.direction || '';
                            const arrowMap: { [key: string]: string } = {
                              'Top_Left': 'Movement ↖',
                              'Top_Right': 'Movement ↗',
                              'Left': 'Movement ←',
                              'Right': 'Movement →',
                              'Top_Turn_L': 'Movement ↰',
                              'Top_Turn_R': 'Movement ↱',
                              'Bot_Turn_L': 'Movement ↲',
                              'Bot_Turn_R': 'Movement ↳',
                            };

                            const arrowText = arrowMap[direction] || 'Movement';
                            notes.push(arrowText);
                            return;
                          }

                          // HANDLE BRIDGE
                          if (type === 'BRIDGE') {
                            const role = condition.role || '';
                            if (role === 'abutment') {
                              notes.push('Bridge (Abutment)');
                            } else if (role === 'pontic') {
                              notes.push('Bridge (Pontic)');
                            } else {
                              notes.push('Bridge');
                            }
                            return;
                          }

                          // HANDLE REGULAR CONDITIONS (AMF, COF, FIS, dll)
                          const conditionMap: { [key: string]: string } = {
                            'AMF': 'Amalgam Filling',
                            'COF': 'Composite Filling',
                            'FIS': 'Fissure Sealant',
                            'CARIES': 'Caries',
                            'NVT': 'Non-Vital Tooth',
                            'RCT': 'Root Canal Treatment',
                            'FMC': 'Full Metal Crown',
                            'POC': 'Porcelain Crown',
                            'IPX': 'Implant',
                            'FRM_ACR': 'Denture',
                            'CFR': 'Fractured',
                          };

                          const text = conditionMap[type] || type;

                          // ADD SURFACE INFO (jika ada)
                          if (condition.surfaces) {
                            const surfaces = condition.surfaces;
                            const surfaceList: string[] = [];
                            if (surfaces.M) { surfaceList.push('M'); }
                            if (surfaces.O) { surfaceList.push('O'); }
                            if (surfaces.D) { surfaceList.push('D'); }
                            if (surfaces.V) { surfaceList.push('V'); }
                            if (surfaces.L) { surfaceList.push('L'); }

                            if (surfaceList.length > 0) {
                              notes.push(`${surfaceList.join('')} ${text}`);
                            } else {
                              notes.push(text);
                            }
                          } else {
                            notes.push(text);
                          }
                        });

                        // SET TO INPUT (hanya jika ada notes)
                        // Mapping gigi susu → gigi permanen
                        const toothCorrespondence: Record<number, number> = {
                          51: 11, 52: 12, 53: 13, 54: 14, 55: 15,
                          61: 21, 62: 22, 63: 23, 64: 24, 65: 25,
                          71: 31, 72: 32, 73: 33, 74: 34, 75: 35,
                          81: 41, 82: 42, 83: 43, 84: 44, 85: 45,
                        };

                        const targetKey = toothCorrespondence[toothNum] ?? toothNum;

                        if (notes.length > 0) {
                          newInputs[targetKey] = notes.join(' | ');
                        }
                      });

                      setAssessmentInputs(newInputs);
                    }
                  }}
                  initialMode={activeMode}
                />
              </Box>
            </Group>

            {/* Input Fields - QUADRANT 3 & 4 (Bawah) */}
            <Stack gap="md">
              {[
                { left: '48', right: '38', leftChild: null, rightChild: null },
                { left: '47', right: '37', leftChild: null, rightChild: null },
                { left: '46', right: '36', leftChild: null, rightChild: null },
                { left: '45', right: '35', leftChild: '[85]', rightChild: '[75]' },
                { left: '44', right: '34', leftChild: '[84]', rightChild: '[74]' },
                { left: '43', right: '33', leftChild: '[83]', rightChild: '[73]' },
                { left: '42', right: '32', leftChild: '[82]', rightChild: '[72]' },
                { left: '41', right: '31', leftChild: '[81]', rightChild: '[71]' },
              ].map((row, index) => (
                <Group key={index} gap="md" align="center" wrap="nowrap">
                  <Box style={{ minWidth: 80, textAlign: 'left' }}>
                    <Text size="sm" fw={500}>
                      {row.left} {row.leftChild && <Text component="span" c="dimmed">{row.leftChild}</Text>}
                    </Text>
                  </Box>
                  <TextInput
                    placeholder=""
                    size="sm"
                    readOnly
                    styles={{ root: { flex: 1 } }}
                    value={assessmentInputs[row.left] || ''}
                  />
                  <TextInput
                    placeholder=""
                    size="sm"
                    readOnly
                    styles={{ root: { flex: 1 } }}
                    value={assessmentInputs[row.right] || ''}
                  />
                  <Box style={{ minWidth: 80, textAlign: 'right' }}>
                    <Text size="sm" fw={500}>
                      {row.rightChild && <Text component="span" c="dimmed">{row.rightChild}</Text>} {row.right}
                    </Text>
                  </Box>
                </Group>
              ))}
            </Stack>
          </div>

          {/* OCCLUSI */}
          <div>
            <Text size="sm" fw={500} mb="xs">
              Occlusi
            </Text>
            <Select
              placeholder="Pilih Occlusi"
              data={['Normal bite', 'Overbite', 'Underbite', 'Crossbite', 'Open bite']}
              size="sm"
            />
          </div>

          {/* TORUS PALATINUS */}
          <div>
            <Text size="sm" fw={500} mb="xs">
              Torus Palatinus
            </Text>
            <Select
              placeholder="Pilih Torus Palatinus"
              data={['Tidak ada', 'Kecil', 'Sedang', 'Besar']}
              size="sm"
            />
          </div>

          {/* TORUS MANDIBULARIS */}
          <div>
            <Text size="sm" fw={500} mb="xs">
              Torus Mandibularis
            </Text>
            <Select
              placeholder="Pilih Torus Mandibularis"
              data={['Tidak ada', 'Unilateral', 'Bilateral']}
              size="sm"
            />
          </div>

          {/* PALATUM */}
          <div>
            <Text size="sm" fw={500} mb="xs">
              Palatum
            </Text>
            <Select
              placeholder="Pilih Palatum"
              data={['Normal', 'Tinggi', 'Rendah', 'V-shaped']}
              size="sm"
            />
          </div>

          {/* DIASTEMA */}
          <div>
            <Text size="sm" fw={500} mb="xs">
              Diastema
            </Text>
            <Radio.Group value={diastema} onChange={setDiastema}>
              <Group gap="xl">
                <Radio value="tidak" label="Tidak Ada" />
                <Radio value="ada" label="Ada" />
              </Group>
            </Radio.Group>
            <Text size="xs" c="dimmed" mt={4}>
              Jelaskan di mana dan ukuran lebarnya
            </Text>
            {diastema === 'ada' && (
              <Textarea
                placeholder="Masukan Penjelasan Diastema"
                mt="sm"
                size="sm"
                minRows={2}
                autosize
              />
            )}
          </div>

          {/* GIGI ANOMALI */}
          <div>
            <Text size="sm" fw={500} mb="xs">
              Gigi Anomali
            </Text>
            <Radio.Group value={gigiAnomali} onChange={setGigiAnomali}>
              <Group gap="xl">
                <Radio value="tidak" label="Tidak Ada" />
                <Radio value="ada" label="Ada" />
              </Group>
            </Radio.Group>
            <Text size="xs" c="dimmed" mt={4}>
              Jelaskan gigi apa dan bentuknya
            </Text>
            {gigiAnomali === 'ada' && (
              <Textarea
                placeholder="Masukan Penjelasan Gigi Anomali"
                mt="sm"
                size="sm"
                minRows={2}
                autosize
              />
            )}
          </div>
          {/* OHI-S INDEX */}
          <div>
            <Title order={5} mb="md" fw={700}>
              Oral Hygiene Index-Simplified (OHI-S Index)
            </Title>

            <Box style={{ overflowX: 'auto' }}>
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  border: '1px solid #dee2e6',
                }}
              >
                <thead>
                  <tr style={{ backgroundColor: '#e7f5ff' }}>
                    <th
                      style={{
                        padding: '12px',
                        border: '1px solid #dee2e6',
                        textAlign: 'center',
                        color: '#495057',
                        fontWeight: 600,
                      }}
                    >
                      Gigi Indeks
                    </th>
                    <th
                      style={{
                        padding: '12px',
                        border: '1px solid #dee2e6',
                        textAlign: 'center',
                        color: '#495057',
                        fontWeight: 600,
                      }}
                    >
                      Permukaan
                    </th>
                    <th
                      style={{
                        padding: '12px',
                        border: '1px solid #dee2e6',
                        textAlign: 'center',
                        color: '#495057',
                        fontWeight: 600,
                      }}
                    >
                      Skor Debris (DI-S)
                    </th>
                    <th
                      style={{
                        padding: '12px',
                        border: '1px solid #dee2e6',
                        textAlign: 'center',
                        color: '#495057',
                        fontWeight: 600,
                      }}
                    >
                      Skor Calculus (CI-S)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {ohisData.map((item, index) => (
                    <tr key={index}>
                      <td
                        style={{
                          padding: '12px',
                          border: '1px solid #dee2e6',
                          textAlign: 'center',
                        }}
                      >
                        {item.gigi}
                      </td>
                      <td
                        style={{
                          padding: '12px',
                          border: '1px solid #dee2e6',
                          textAlign: 'center',
                        }}
                      >
                        {item.permukaan}
                      </td>
                      <td
                        style={{
                          padding: '8px',
                          border: '1px solid #dee2e6',
                        }}
                      >
                        <Select
                          placeholder="0 - 3"
                          data={['0 - 3', '1', '2', '3']}
                          size="sm"
                          styles={{ root: { minWidth: 150 } }}
                        />
                      </td>
                      <td
                        style={{
                          padding: '8px',
                          border: '1px solid #dee2e6',
                        }}
                      >
                        <Select
                          placeholder="0 - 3"
                          data={['0 - 3', '1', '2', '3']}
                          size="sm"
                          styles={{ root: { minWidth: 150 } }}
                        />
                      </td>
                    </tr>
                  ))}

                  {/* Total Skor */}
                  <tr style={{ backgroundColor: '#f8f9fa' }}>
                    <td
                      colSpan={2}
                      style={{
                        padding: '12px',
                        border: '1px solid #dee2e6',
                        textAlign: 'center',
                        fontWeight: 600,
                      }}
                    >
                      Total Skor
                    </td>
                    <td
                      style={{
                        padding: '12px',
                        border: '1px solid #dee2e6',
                        textAlign: 'center',
                        fontWeight: 600,
                      }}
                    >
                      [Jumlahkan]
                    </td>
                    <td
                      style={{
                        padding: '12px',
                        border: '1px solid #dee2e6',
                        textAlign: 'center',
                        fontWeight: 600,
                      }}
                    >
                      [Jumlahkan]
                    </td>
                  </tr>

                  {/* Jumlah Permukaan */}
                  <tr style={{ backgroundColor: '#f8f9fa' }}>
                    <td
                      colSpan={2}
                      style={{
                        padding: '12px',
                        border: '1px solid #dee2e6',
                        textAlign: 'center',
                        fontWeight: 600,
                      }}
                    >
                      Jumlah Permukaan
                    </td>
                    <td
                      style={{
                        padding: '12px',
                        border: '1px solid #dee2e6',
                        textAlign: 'center',
                        fontWeight: 600,
                      }}
                    >
                      [Count yang Filled]
                    </td>
                    <td
                      style={{
                        padding: '12px',
                        border: '1px solid #dee2e6',
                        textAlign: 'center',
                        fontWeight: 600,
                      }}
                    >
                      [Count yang Filled]
                    </td>
                  </tr>

                  {/* Rata-Rata */}
                  <tr style={{ backgroundColor: '#f8f9fa' }}>
                    <td
                      colSpan={2}
                      style={{
                        padding: '12px',
                        border: '1px solid #dee2e6',
                        textAlign: 'center',
                        fontWeight: 600,
                      }}
                    >
                      Rata-Rata
                    </td>
                    <td
                      style={{
                        padding: '12px',
                        border: '1px solid #dee2e6',
                        textAlign: 'center',
                        fontWeight: 600,
                      }}
                    >
                      [Total Skor / Jumlah Permukaan]
                    </td>
                    <td
                      style={{
                        padding: '12px',
                        border: '1px solid #dee2e6',
                        textAlign: 'center',
                        fontWeight: 600,
                      }}
                    >
                      [Total Skor / Jumlah Permukaan]
                    </td>
                  </tr>

                  {/* Indeks OHI-S */}
                  <tr style={{ backgroundColor: '#e7f5ff' }}>
                    <td
                      colSpan={4}
                      style={{
                        padding: '12px',
                        border: '1px solid #dee2e6',
                        textAlign: 'left',
                        fontWeight: 600,
                      }}
                    >
                      Indeks OHI-S
                    </td>
                  </tr>
                </tbody>
              </table>
            </Box>
          </div>

          {/* PLAN (PENATALAKSANAAN) */}
          <div>
            <Title order={5} mb="md" fw={700}>
              Plan (Penatalaksanaan)
            </Title>

            <Box
              p="md"
              mb="md"
              style={{
                border: '1px solid #dee2e6',
                borderRadius: 8,
                backgroundColor: '#f8f9fa',
              }}
            >
              <Stack gap="md">
                {planInputRows.map((row) => (
                  <Box key={row.id}>
                    <Group gap="md" align="flex-end" wrap="nowrap">
                      <Box style={{ flex: 1 }}>
                        <Text size="xs" fw={500} mb={4}>
                          Nomor Gigi
                        </Text>
                        <Select
                          placeholder="Pilih Nomor"
                          data={[
                            '11', '12', '13', '14', '15', '16', '17', '18',
                            '21', '22', '23', '24', '25', '26', '27', '28',
                            '31', '32', '33', '34', '35', '36', '37', '38',
                            '41', '42', '43', '44', '45', '46', '47', '48',
                            '51', '52', '53', '54', '55',
                            '61', '62', '63', '64', '65',
                            '71', '72', '73', '74', '75',
                            '81', '82', '83', '84', '85',
                          ]}
                          size="sm"
                          value={row.nomorGigi}
                          onChange={(value) => {
                            updatePlanRow(row.id, 'nomorGigi', value || '');
                          }}
                          searchable
                        />
                      </Box>

                      <Box style={{ flex: 1 }}>
                        <Text size="xs" fw={500} mb={4}>
                          Bagian Gigi
                        </Text>
                        <Select
                          placeholder="Pilih Bagian"
                          data={['M', 'O', 'D', 'V', 'L', 'MO', 'OD', 'MOD', 'MODVL']}
                          size="sm"
                          value={row.bagianGigi}
                          onChange={(value) => {
                            updatePlanRow(row.id, 'bagianGigi', value || '');
                          }}
                          searchable
                        />
                      </Box>

                      <Box style={{ flex: 1 }}>
                        <Text size="xs" fw={500} mb={4}>
                          Tindakan
                        </Text>
                        <Select
                          placeholder="Pilih Tindakan"
                          data={['Scaling', 'Filling', 'Ekstraksi', 'Root Canal', 'Crown', 'Bridge', 'Denture']}
                          size="sm"
                          value={row.tindakan}
                          onChange={(value) => {
                            updatePlanRow(row.id, 'tindakan', value || '');
                          }}
                          searchable
                        />
                      </Box>

                      <Box style={{ flex: 1 }}>
                        <Text size="xs" fw={500} mb={4}>
                          Bahan Restorasi
                        </Text>
                        <Select
                          placeholder="Pilih Bahan"
                          data={['Amalgam', 'Composite', 'GIC', 'Temporary', 'Porcelain', 'Metal', 'Acrylic']}
                          size="sm"
                          value={row.bahanRestorasi}
                          onChange={(value) => {
                            updatePlanRow(row.id, 'bahanRestorasi', value || '');
                          }}
                          searchable
                        />
                      </Box>

                      {planInputRows.length > 1 && (
                        <ActionIcon
                          color="red"
                          variant="light"
                          size="lg"
                          onClick={() => {
                            removePlanRow(row.id);
                          }}
                          style={{ marginBottom: 4 }}
                        >
                          <IconX size={18} />
                        </ActionIcon>
                      )}
                    </Group>
                  </Box>
                ))}
              </Stack>

              <Group gap="md" mt="md">
                <Button
                  variant="outline"
                  color="#02626b"
                  size="sm"
                  flex={1}
                  leftSection={<IconPlus size={16} />}
                  onClick={addPlanRow}
                >
                  Tambah Row
                </Button>
                <Button
                  variant="filled"
                  color="#02626b"
                  size="sm"
                  flex={1}
                  onClick={savePlanRows}
                >
                  Simpan Semua Tindakan
                </Button>
              </Group>
            </Box>

            {planList.length > 0 && (
              <Box>
                <Text size="sm" fw={600} mb="sm" c="#02626b">
                  Daftar Tindakan Tersimpan:
                </Text>
                <Stack gap="xs">
                  {planList.map((plan, index) => (
                    <Group
                      key={index}
                      p="sm"
                      style={{
                        border: '1px solid #dee2e6',
                        borderRadius: 6,
                        backgroundColor: 'white',
                      }}
                      justify="space-between"
                    >
                      <Text size="sm">
                        <Text component="span" fw={600}>#{index + 1}</Text> - Gigi {plan.nomorGigi} ({plan.bagianGigi}) - {plan.tindakan} - {plan.bahanRestorasi}
                      </Text>
                      <ActionIcon
                        color="red"
                        variant="subtle"
                        onClick={() => {
                          const newList = planList.filter((_, i) => i !== index);
                          setPlanList(newList);
                        }}
                      >
                        <IconX size={16} />
                      </ActionIcon>
                    </Group>
                  ))}
                </Stack>
              </Box>
            )}
          </div>

          {/* CATATAN */}
          <div>
            <Title order={5} mb="sm">
              Catatan
            </Title>
            <Textarea
              placeholder="Diharapkan pasien jangan melakukan kegiatan yang berat spt berlari"
              minRows={4}
              autosize
            />
          </div>

          {/* FOTO CATATAN/KONDISI */}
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
                          error={photo.caption.trim() === '' ? 'Keterangan Tidak Boleh Kosong!' : ''}
                        />
                        <Text size="xs" c="dimmed">
                          {photo.caption.length}/500
                        </Text>
                      </Stack>
                      <Group gap="xs">
                        <ActionIcon
                          color="blue"
                          variant="light"
                          size="lg"
                          onClick={() => {
                            if (photo.caption.trim() === '') {
                              // Force re-render to show error
                              const newPhotos = [...uploadedPhotos];
                              setUploadedPhotos(newPhotos);
                            }
                          }}
                        >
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
        </Stack>
      </Box>

      {/* Reference Panel (Right Side) */}
      {splitScreenOpened && (
        <Box style={{ flex: '0 0 50%' }}>
          {renderReferencePanel()}
        </Box>
      )}

      {/* MODAL - Upload Foto dengan Caption */}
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
        title={
          <Title order={4} c="#02626b">
            Tambah Foto Catatan / Kondisi Pasien
          </Title>
        }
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
                  error={
                    tempPhotos[currentPhotoIndex]?.caption.trim() === ''
                      ? 'Keterangan Tidak Boleh Kosong!'
                      : ''
                  }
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
                  onClick={() => {
                    // Validasi caption sebelum pindah
                    if (tempPhotos[currentPhotoIndex]?.caption.trim() === '') {
                      // Force re-render untuk menampilkan error
                      const newPhotos = [...tempPhotos];
                      setTempPhotos(newPhotos);
                      return;
                    }
                    setCurrentPhotoIndex(Math.max(0, currentPhotoIndex - 1));
                  }}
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
                  onClick={() => {
                    // Validasi caption sebelum pindah
                    if (tempPhotos[currentPhotoIndex]?.caption.trim() === '') {
                      // Force re-render untuk menampilkan error
                      const newPhotos = [...tempPhotos];
                      setTempPhotos(newPhotos);
                      return;
                    }
                    setCurrentPhotoIndex(Math.min(tempPhotos.length - 1, currentPhotoIndex + 1));
                  }}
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
                    // Validasi semua caption harus terisi
                    const hasEmptyCaption = tempPhotos.some(photo => photo.caption.trim() === '');

                    if (hasEmptyCaption) {
                      // Tampilkan error pada foto yang sedang aktif
                      const newPhotos = [...tempPhotos];
                      setTempPhotos(newPhotos);

                      // Cari index foto pertama yang caption-nya kosong
                      const firstEmptyIndex = tempPhotos.findIndex(photo => photo.caption.trim() === '');
                      if (firstEmptyIndex !== -1) {
                        setCurrentPhotoIndex(firstEmptyIndex);
                      }
                      return;
                    }

                    // Semua caption terisi, simpan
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

      {/* MODAL - Error Notification */}
      <Modal
        opened={errorModalOpened}
        onClose={() => {
          setErrorModalOpened(false);
        }}
        centered
        size="sm"
        padding="xl"
        radius="lg"
        withCloseButton={false}
      >
        <Stack gap="lg" align="center">
          <Box
            style={{
              width: 60,
              height: 60,
              borderRadius: '50%',
              backgroundColor: '#ffe0e0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <IconX size={32} color="#d32f2f" />
          </Box>

          <Stack gap="xs" align="center">
            <Title order={4} c="#d32f2f">
              Validasi Gagal
            </Title>
            <Text size="sm" ta="center" c="dimmed">
              {errorMessage}
            </Text>
          </Stack>

          <Button
            variant="filled"
            color="red"
            size="md"
            fullWidth
            onClick={() => {
              setErrorModalOpened(false);
            }}
          >
            Tutup
          </Button>
        </Stack>
      </Modal>
    </Box>
  );
}