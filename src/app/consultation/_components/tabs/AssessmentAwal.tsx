'use client';

import { useState } from 'react';
import {
  Box,
  Card,
  Group,
  Select,
  Stack,
  Text,
  Textarea,
  TextInput,
  Title,
  MultiSelect,
  Radio,
} from '@mantine/core';
import { IconX } from '@tabler/icons-react';

interface AssessmentAwalProps {
  consultationId: string;
}

export default function AssessmentAwal({ consultationId: _consultationId }: AssessmentAwalProps) {
  // State untuk selected items dari MultiSelect
  const [selectedAlergi, setSelectedAlergi] = useState<string[]>([]);
  const [selectedPenyakitPribadi, setSelectedPenyakitPribadi] = useState<string[]>([]);
  const [selectedPenyakitKeluarga, setSelectedPenyakitKeluarga] = useState<string[]>([]);
  const [selectedPengobatan, setSelectedPengobatan] = useState<string[]>([]);

  // State untuk radio buttons
  const [alkohol, setAlkohol] = useState('tidak');
  const [operasi, setOperasi] = useState('tidak');
  const [batuk, setBatuk] = useState('tidak');
  const [pilek, setPilek] = useState('tidak');
  const [muntah, setMuntah] = useState('tidak');
  const [butaWarna, setButaWarna] = useState('tidak');
  const [rabun, setRabun] = useState('tidak');

  // Dummy data untuk dropdown options
  const alergiOptions = [
    '16 alpha-hydroxydehydroepiandrosterone sulfate',
    '2,5-diaminotoluene sulfate',
    '2-dechloroethylifosfamide',
    '2-sulfanylidene-1,3-thiazolidine-4-carboxylic acid',
    'Penicillin',
    'Aspirin',
    'Seafood',
  ];

  const penyakitPribadiOptions = [
    'X42.7 - Accidental poisoning',
    'Diabetes Mellitus Type 2',
    'Hypertension',
    'Asthma',
    'Gastritis',
  ];

  const penyakitKeluargaOptions = [
    'Brother deceased',
    'Child of patient deceased',
    'Family history of achondroplasia',
    'Mother - Diabetes',
    'Father - Hypertension',
    'Sibling - Cancer',
  ];

  const pengobatanOptions = [
    'Curcuma longa Rhizome 12 mg',
    'Metformin 500mg',
    'Amlodipine 10mg',
    'Omeprazole 20mg',
    'Paracetamol 500mg',
  ];

  // Function to remove selected item
  const removeItem = (value: string, type: 'alergi' | 'penyakit-pribadi' | 'penyakit-keluarga' | 'pengobatan') => {
    switch (type) {
      case 'alergi':
        setSelectedAlergi(prev => prev.filter(item => item !== value));
        break;
      case 'penyakit-pribadi':
        setSelectedPenyakitPribadi(prev => prev.filter(item => item !== value));
        break;
      case 'penyakit-keluarga':
        setSelectedPenyakitKeluarga(prev => prev.filter(item => item !== value));
        break;
      case 'pengobatan':
        setSelectedPengobatan(prev => prev.filter(item => item !== value));
        break;
    }
  };

  // Render selected tags
  const renderSelectedTags = (items: string[], type: 'alergi' | 'penyakit-pribadi' | 'penyakit-keluarga' | 'pengobatan') => {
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
              onClick={() => removeItem(item, type)}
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

  return (
    <Stack gap="xl">
      {/* Anamnesis Section */}
      <div>
        <Title order={5} mb="lg" fw={700}>
          Anamnesis
        </Title>
        <Stack gap="md">
          {/* Alergi Pasien */}
          <Box
            style={{
              border: '1px solid #dee2e6',
              borderRadius: '8px',
              padding: '16px',
              backgroundColor: 'white',
            }}
          >
            <Text fw={600} size="sm" mb="md">
              Alergi Pasien
            </Text>
            <MultiSelect
              placeholder="Pilih alergi pasien"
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
          <Box
            style={{
              border: '1px solid #dee2e6',
              borderRadius: '8px',
              padding: '16px',
              backgroundColor: 'white',
            }}
          >
            <Text fw={600} size="sm" mb="md">
              Riwayat Penyakit Pribadi
            </Text>
            <MultiSelect
              placeholder="Pilih riwayat penyakit pribadi"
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
          <Box
            style={{
              border: '1px solid #dee2e6',
              borderRadius: '8px',
              padding: '16px',
              backgroundColor: 'white',
            }}
          >
            <Text fw={600} size="sm" mb="md">
              Riwayat Penyakit Keluarga
            </Text>
            <MultiSelect
              placeholder="Pilih riwayat penyakit keluarga"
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
          <Box
            style={{
              border: '1px solid #dee2e6',
              borderRadius: '8px',
              padding: '16px',
              backgroundColor: 'white',
            }}
          >
            <Text fw={600} size="sm" mb="md">
              Riwayat Pengobatan
            </Text>
            <MultiSelect
              placeholder="Pilih riwayat pengobatan"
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

          {/* Questions in 4 columns Grid */}
          <Box mt="lg">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '24px',
                marginBottom: '24px',
              }}
            >
              {/* Column 1 */}
              <Stack gap="lg">
                <div>
                  <Text size="sm" c="dimmed" mb="xs">
                    Pasien pernah mengonsumsi alkohol 1 minggu terakhir
                  </Text>
                  <Radio.Group value={alkohol} onChange={setAlkohol}>
                    <Group gap="md">
                      <Radio value="ya" label="Ya" />
                      <Radio value="tidak" label="Tidak" />
                    </Group>
                  </Radio.Group>
                </div>

                <div>
                  <Text size="sm" c="dimmed" mb="xs">
                    Pasien pernah dioperasi dalam 6 bulan terakhir
                  </Text>
                  <Radio.Group value={operasi} onChange={setOperasi}>
                    <Group gap="md">
                      <Radio value="ya" label="Ya" />
                      <Radio value="tidak" label="Tidak" />
                    </Group>
                  </Radio.Group>
                </div>
              </Stack>

              {/* Column 2 */}
              <Stack gap="lg">
                <div>
                  <Text size="sm" c="dimmed" mb="xs">
                    Pasien sedang batuk
                  </Text>
                  <Radio.Group value={batuk} onChange={setBatuk}>
                    <Group gap="md">
                      <Radio value="ya" label="Ya" />
                      <Radio value="tidak" label="Tidak" />
                    </Group>
                  </Radio.Group>
                </div>

                <div>
                  <Text size="sm" c="dimmed" mb="xs">
                    Pasien sedang pilek
                  </Text>
                  <Radio.Group value={pilek} onChange={setPilek}>
                    <Group gap="md">
                      <Radio value="ya" label="Ya" />
                      <Radio value="tidak" label="Tidak" />
                    </Group>
                  </Radio.Group>
                </div>
              </Stack>

              {/* Column 3 */}
              <Stack gap="lg">
                <div>
                  <Text size="sm" c="dimmed" mb="xs">
                    Pasien muntah-muntah
                  </Text>
                  <Radio.Group value={muntah} onChange={setMuntah}>
                    <Group gap="md">
                      <Radio value="ya" label="Ya" />
                      <Radio value="tidak" label="Tidak" />
                    </Group>
                  </Radio.Group>
                </div>

                <div>
                  <Text size="sm" c="dimmed" mb="xs">
                    Pasien buta warna
                  </Text>
                  <Radio.Group value={butaWarna} onChange={setButaWarna}>
                    <Group gap="md">
                      <Radio value="ya" label="Ya" />
                      <Radio value="tidak" label="Tidak" />
                    </Group>
                  </Radio.Group>
                </div>
              </Stack>

              {/* Column 4 */}
              <Stack gap="lg">
                <div>
                  <Text size="sm" c="dimmed" mb="xs">
                    Pasien menderita rabun
                  </Text>
                  <Radio.Group value={rabun} onChange={setRabun}>
                    <Group gap="md">
                      <Radio value="ya" label="Ya" />
                      <Radio value="tidak" label="Tidak" />
                    </Group>
                  </Radio.Group>
                </div>
              </Stack>
            </div>
          </Box>
        </Stack>
      </div>

      {/* Cek Vital Section */}
      <div>
        <Title order={5} mb="lg" fw={700}>
          Cek Vital
        </Title>

        {/* Grid 4 columns untuk form inputs */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '20px',
            marginBottom: '24px',
          }}
        >
          {/* Kesadaran */}
          <Card withBorder radius="md" p="md">
            <Stack gap="sm">
              <Text fw={600} size="sm">
                Kesadaran
              </Text>
              <Select
                placeholder="Tingkat Kesadaran Pasien"
                data={['Composmentis', 'Apatis', 'Somnolen', 'Sopor', 'Koma']}
                size="sm"
              />
            </Stack>
          </Card>

          {/* Indeks Massa Tubuh (IMT) */}
          <Card withBorder radius="md" p="md">
            <Stack gap="sm">
              <Text fw={600} size="sm">
                Indeks Massa Tubuh (IMT)
              </Text>
              <TextInput placeholder="Height (cm)" size="sm" />
              <TextInput placeholder="Weight (kg)" size="sm" />
            </Stack>
          </Card>

          {/* Suhu Tubuh */}
          <Card withBorder radius="md" p="md">
            <Stack gap="sm">
              <Text fw={600} size="sm">
                Suhu Tubuh
              </Text>
              <Select
                placeholder="Jenis"
                data={['Suhu Oral', 'Suhu Rektal', 'Suhu Axilla', 'Suhu Timpani']}
                size="sm"
              />
              <Group gap="xs" grow>
                <TextInput placeholder="Satuan" defaultValue="°C" size="sm" />
              </Group>
            </Stack>
          </Card>

          {/* Tekanan Darah Systolic */}
          <Card withBorder radius="md" p="md">
            <Stack gap="sm">
              <Text fw={600} size="sm">
                Tekanan Darah Systolic
              </Text>
              <TextInput placeholder="Nilai Uji" size="sm" />
              <Text size="xs" c="dimmed">
                Satuan
                <br />
                millimeter of mercury
              </Text>
            </Stack>
          </Card>

          {/* Tekanan Darah Diastolic */}
          <Card withBorder radius="md" p="md">
            <Stack gap="sm">
              <Text fw={600} size="sm">
                Tekanan Darah Diastolic
              </Text>
              <TextInput placeholder="Nilai Uji" size="sm" />
              <Text size="xs" c="dimmed">
                Satuan
                <br />
                millimeter of mercury
              </Text>
            </Stack>
          </Card>

          {/* SpO2 */}
          <Card withBorder radius="md" p="md">
            <Stack gap="sm">
              <Text fw={600} size="sm">
                SpO2
              </Text>
              <TextInput placeholder="Nilai Uji" size="sm" />
              <Text size="xs" c="dimmed">
                Satuan
                <br />
                percent
              </Text>
            </Stack>
          </Card>

          {/* Laju Pernapasan */}
          <Card withBorder radius="md" p="md">
            <Stack gap="sm">
              <Text fw={600} size="sm">
                Laju Pernapasan
              </Text>
              <TextInput placeholder="Nilai Uji" size="sm" />
              <Text size="xs" c="dimmed">
                Satuan
                <br />
                breaths per minute
              </Text>
            </Stack>
          </Card>

          {/* Denyut Nadi */}
          <Card withBorder radius="md" p="md">
            <Stack gap="sm">
              <Text fw={600} size="sm">
                Denyut Nadi
              </Text>
              <TextInput placeholder="Nilai Uji" size="sm" />
              <Text size="xs" c="dimmed">
                Satuan
                <br />
                heart beats per minute
              </Text>
            </Stack>
          </Card>
        </div>

        {/* Lingkar Perut */}
        <Card withBorder radius="md" p="md" mb="md" style={{ maxWidth: '25%' }}>
          <Stack gap="sm">
            <Text fw={600} size="sm">
              Lingkar Perut
            </Text>
            <TextInput placeholder="Nilai Uji" size="sm" />
            <Text size="xs" c="dimmed">
              Satuan
              <br />
              centimeter
            </Text>
          </Stack>
        </Card>

        {/* Catatan Keluhan dan Observasi */}
        <Textarea
          label="Catatan Keluhan dan Observasi"
          placeholder=""
          minRows={4}
          autosize
          styles={{
            input: { fontSize: '14px' },
          }}
        />
        <Text size="xs" c="dimmed" ta="right" mt={4}>
          0/150
        </Text>
      </div>

      {/* Lainnya Section */}
      <div>
        <Title order={5} mb="lg" fw={700}>
          Lainnya
        </Title>
        <Stack gap="md">
          <Select
            placeholder="Status Psikologi"
            data={['Normal', 'Cemas', 'Depresi', 'Stress']}
            size="sm"
          />

          <Textarea
            placeholder="Status Ekonomi"
            minRows={2}
            autosize
            styles={{
              input: { fontSize: '14px' },
            }}
          />
          <Text size="xs" c="dimmed" ta="right" mt={-8}>
            0/150
          </Text>

          <Textarea
            placeholder="Status Spiritual"
            minRows={2}
            autosize
            styles={{
              input: { fontSize: '14px' },
            }}
          />
          <Text size="xs" c="dimmed" ta="right" mt={-8}>
            0/150
          </Text>
        </Stack>
      </div>
    </Stack>
  );
}