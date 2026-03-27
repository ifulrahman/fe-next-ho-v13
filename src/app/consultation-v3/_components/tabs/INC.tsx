'use client';

import { useState } from 'react';
import {
  Alert,
  Box,
  Card,
  Group,
  Radio,
  Select,
  Stack,
  Text,
  TextInput,
} from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import {
  IconChevronDown,
  IconChevronUp,
  IconCalendar,
  IconAlertCircle,
} from '@tabler/icons-react';

interface INCProps {
  queueNumber: string;
}

// ── Helper: Collapsible Section ─────────────────────────────────────────────
function Section({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <Box>
      <Box
        onClick={() => setOpen((v) => !v)}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer',
          padding: '12px 0',
          borderBottom: open ? '1px solid #e9ecef' : 'none',
          userSelect: 'none',
        }}
      >
        <Text fw={600} size="sm">{title}</Text>
        {open ? <IconChevronUp size={16} /> : <IconChevronDown size={16} />}
      </Box>
      {open && <Box pt="md">{children}</Box>}
    </Box>
  );
}

// ── Helper: Counter Input ────────────────────────────────────────────────────
function CounterInput({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <Box>
      <Text size="sm" c="dimmed" mb={6}>{label}</Text>
      <Box
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          border: '1px solid #dee2e6',
          borderRadius: 8,
          overflow: 'hidden',
          backgroundColor: 'white',
        }}
      >
        <Box
          onClick={() => onChange(Math.max(0, value - 1))}
          style={{
            padding: '6px 12px',
            cursor: 'pointer',
            color: '#495057',
            fontSize: 16,
            lineHeight: 1,
            userSelect: 'none',
            borderRight: '1px solid #dee2e6',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f1f3f5'; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
        >
          −
        </Box>
        <Text
          size="sm"
          fw={600}
          c="#02626b"
          style={{ minWidth: 40, textAlign: 'center', padding: '6px 4px' }}
        >
          {String(value).padStart(2, '0')}
        </Text>
        <Box
          onClick={() => onChange(value + 1)}
          style={{
            padding: '6px 12px',
            cursor: 'pointer',
            color: '#495057',
            fontSize: 16,
            lineHeight: 1,
            userSelect: 'none',
            borderLeft: '1px solid #dee2e6',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f1f3f5'; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
        >
          +
        </Box>
      </Box>
    </Box>
  );
}

// ── Helper: APGAR Section ────────────────────────────────────────────────────
function ApgarSection({ title }: { title: string; prefix: string }) {
  const [warnaKulit, setWarnaKulit] = useState<string | null>(null);
  const [denyutJantung, setDenyutJantung] = useState<string | null>(null);
  const [refleks, setRefleks] = useState<string | null>(null);
  const [tonusOtot, setTonusOtot] = useState<string | null>(null);
  const [pernapasan, setPernapasan] = useState<string | null>(null);
  const [totalSkor, setTotalSkor] = useState<string | null>(null);

  return (
    <Card withBorder radius="md" p="md">
      <Text fw={600} size="sm" mb="md">{title}</Text>
      <Stack gap="sm">
        <Group grow>
          <Select label="Appearance / Warna Kulit" placeholder="Pilih Warna Kulit"
            data={['Seluruh tubuh biru/pucat (0)', 'Tubuh merah, ekstremitas biru (1)', 'Seluruh tubuh merah muda (2)']}
            value={warnaKulit} onChange={setWarnaKulit} size="sm" />
          <Select label="Pulse / Denyut Jantung" placeholder="Pilih Denyut Jantung"
            data={['Tidak ada (0)', '< 100x/menit (1)', '≥ 100x/menit (2)']}
            value={denyutJantung} onChange={setDenyutJantung} size="sm" />
        </Group>
        <Group grow>
          <Select label="Grimace / Refleks Terhadap Stimulus Taktil" placeholder="Pilih Refleks"
            data={['Tidak ada respon (0)', 'Meringis (1)', 'Bersin/Batuk/Menangis (2)']}
            value={refleks} onChange={setRefleks} size="sm" />
          <Select label="Activity / Tonus Otot" placeholder="Pilih Tonus Otot"
            data={['Lemas/tidak ada (0)', 'Fleksi lemah (1)', 'Gerakan aktif (2)']}
            value={tonusOtot} onChange={setTonusOtot} size="sm" />
        </Group>
        <Group grow>
          <Select label="Respiration / Pernapasan" placeholder="Pilih Kondisi Pernapasan"
            data={['Tidak ada (0)', 'Lambat/tidak teratur (1)', 'Baik/menangis kuat (2)']}
            value={pernapasan} onChange={setPernapasan} size="sm" />
          <Select label={`Total Skor APGAR ${title}`} placeholder="Pilih Total Skor"
            data={['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10']}
            value={totalSkor} onChange={setTotalSkor} size="sm" />
        </Group>
      </Stack>
    </Card>
  );
}

// ── Main Component ───────────────────────────────────────────────────────────
export default function INC({ queueNumber: _queueNumber }: INCProps) {
  // Data Persalinan
  const [usiaKehamilan, setUsiaKehamilan] = useState('');
  const [tglPersalinan, setTglPersalinan] = useState<string | null>(null);
  const [jamPersalinan, setJamPersalinan] = useState('');
  const [gravida, setGravida] = useState(0);
  const [partus, setPartus] = useState(0);
  const [abortus, setAbortus] = useState(0);
  const [keadaanIbu, setKeadaanIbu] = useState<string | null>(null);
  const [penolongPersalinan, setPenolongPersalinan] = useState<string | null>(null);
  const [caraPersalinan, setCaraPersalinan] = useState<string | null>(null);

  // Kala I-IV
  const [kala, setKala] = useState<Record<string, { tgl: string | null; waktu: string }>>({
    I: { tgl: null, waktu: '' },
    II: { tgl: null, waktu: '' },
    III: { tgl: null, waktu: '' },
    IV: { tgl: null, waktu: '' },
  });

  // Data Bayi
  const [beratBadan, setBeratBadan] = useState('');
  const [panjangBadan, setPanjangBadan] = useState('');
  const [lokasiKelahiran, setLokasiKelahiran] = useState<string | null>(null);
  const [imd, setImd] = useState('');
  const [waktuImd, setWaktuImd] = useState<string | null>(null);

  // Alergi Obat
  const [alergiObat, setAlergiObat] = useState('');
  const [jenisObat, setJenisObat] = useState('');

  const updateKala = (k: string, field: 'tgl' | 'waktu', value: string | null) => {
    setKala((prev) => ({ ...prev, [k]: { ...prev[k], [field]: value } }));
  };

  return (
    <Box>
      <Stack gap="xl">

        {/* ── DATA PERSALINAN ──────────────────────────────── */}
        <Section title="Data Persalinan">
          <Stack gap="md">
            <Group grow align="flex-end">
              <TextInput
                label="Usia Kehamilan"
                placeholder="0,0 Minggu"
                size="sm"
                value={usiaKehamilan}
                onChange={(e) => setUsiaKehamilan(e.target.value)}
              />
              <DatePickerInput
                label="Tanggal Persalinan"
                placeholder="DD/MM/YYYY"
                size="sm"
                value={tglPersalinan}
                onChange={(v) => setTglPersalinan(v)}
                valueFormat="DD/MM/YYYY"
                leftSection={<IconCalendar size={16} />}
                clearable
                popoverProps={{ position: 'bottom' }}
              />
            </Group>

            <Group grow align="flex-end">
              <TextInput
                label="Jam Persalinan"
                placeholder="00:00:00"
                size="sm"
                type="time"
                value={jamPersalinan}
                onChange={(e) => setJamPersalinan(e.target.value)}
              />
              <Group gap="xl" align="flex-end">
                <CounterInput label="Gravida" value={gravida} onChange={setGravida} />
                <CounterInput label="Partus" value={partus} onChange={setPartus} />
                <CounterInput label="Abortus" value={abortus} onChange={setAbortus} />
              </Group>
            </Group>
          </Stack>
        </Section>

        {/* ── PELAYANAN PERSALINAN ─────────────────────────── */}
        <Section title="Pelayanan Persalinan">
          <Stack gap="md">
            {/* Data Ibu */}
            <Card withBorder radius="md" p="md">
              <Text fw={600} size="sm" mb="md">Data Ibu</Text>
              <Stack gap="md">
                <Select
                  label="Keadaan Ibu"
                  placeholder="Pilih Keadaan Ibu"
                  data={['Baik', 'Sedang', 'Kritis', 'Meninggal']}
                  value={keadaanIbu}
                  onChange={setKeadaanIbu}
                  size="sm"
                />
                <Group grow>
                  <Select
                    label="Penolong Persalinan"
                    placeholder="Pilih Penolong Persalinan"
                    data={['Dokter Spesialis', 'Dokter Umum', 'Bidan', 'Perawat', 'Dukun', 'Lainnya']}
                    value={penolongPersalinan}
                    onChange={setPenolongPersalinan}
                    size="sm"
                  />
                  <Select
                    label="Cara Persalinan"
                    placeholder="Pilih Cara Persalinan"
                    data={['Normal/Spontan', 'Sectio Caesarea', 'Vacuum', 'Forceps', 'Lainnya']}
                    value={caraPersalinan}
                    onChange={setCaraPersalinan}
                    size="sm"
                  />
                </Group>
              </Stack>
            </Card>

            {/* Kala I - IV */}
            {(['I', 'II', 'III', 'IV'] as const).map((k) => (
              <Card key={k} withBorder radius="md" p="md">
                <Text fw={600} size="sm" mb="md">Kala {k}</Text>
                <Group grow>
                  <Box>
                    <Text size="sm" mb="xs">Tanggal</Text>
                    <DatePickerInput
                      placeholder="DD/MM/YYYY"
                      size="sm"
                      value={kala[k].tgl}
                      onChange={(v) => updateKala(k, 'tgl', v)}
                      valueFormat="DD/MM/YYYY"
                      leftSection={<IconCalendar size={16} />}
                      clearable
                      popoverProps={{ position: 'bottom' }}
                    />
                  </Box>
                  <Box>
                    <Text size="sm" mb="xs">Waktu</Text>
                    <TextInput
                      placeholder="00:00:00"
                      size="sm"
                      type="time"
                      value={kala[k].waktu}
                      onChange={(e) => updateKala(k, 'waktu', e.target.value)}
                    />
                  </Box>
                </Group>
              </Card>
            ))}
          </Stack>
        </Section>

        {/* ── DATA BAYI ────────────────────────────────────── */}
        <Section title="Data Bayi">
          <Stack gap="md">
            <Text size="sm" c="dimmed">Keadaan Bayi</Text>

            {/* APGAR Menit ke-1, ke-5, ke-10 */}
            <ApgarSection title="APGAR Menit ke-1" prefix="1" />
            <ApgarSection title="APGAR Menit ke-5" prefix="5" />
            <ApgarSection title="APGAR Menit ke-10" prefix="10" />

            {/* Berat & Panjang */}
            <Group grow>
              <TextInput
                label="Berat Badan"
                placeholder="0,0 gr"
                size="sm"
                value={beratBadan}
                onChange={(e) => setBeratBadan(e.target.value)}
              />
              <TextInput
                label="Kategori Berat Badan Bayi"
                placeholder="Bayi Berat Lahir Cukup (BBLC)"
                size="sm"
                readOnly
                styles={{ input: { backgroundColor: '#f8f9fa' } }}
              />
            </Group>

            <Group grow>
              <TextInput
                label="Panjang Badan"
                placeholder="0,0 cm"
                size="sm"
                value={panjangBadan}
                onChange={(e) => setPanjangBadan(e.target.value)}
              />
              <Select
                label="Lokasi Kelahiran"
                placeholder="Pilih Lokasi"
                data={['RS', 'Puskesmas', 'Klinik', 'Rumah', 'Lainnya']}
                value={lokasiKelahiran}
                onChange={setLokasiKelahiran}
                size="sm"
              />
            </Group>

            {/* IMD */}
            <div>
              <Text size="sm" mb="xs">Inisiasi Menyusui Dini</Text>
              <Radio.Group value={imd} onChange={setImd}>
                <Group gap="xl">
                  <Radio value="ya" label="Ya" color="#02626b" />
                  <Radio value="tidak" label="Tidak" color="#02626b" />
                </Group>
              </Radio.Group>
            </div>

            {imd === 'ya' && (
              <Select
                label="Jika ya, waktu menyusui dini"
                placeholder="Pilih Waktu"
                data={['< 1 jam', '1-2 jam', '> 2 jam']}
                value={waktuImd}
                onChange={setWaktuImd}
                size="sm"
              />
            )}
          </Stack>
        </Section>

        {/* ── ALERGI OBAT ──────────────────────────────────── */}
        <Section title="Alergi Obat">
          <Stack gap="md">
            <Alert
              color="orange"
              icon={<IconAlertCircle size={16} />}
              radius="md"
              styles={{
                root: { backgroundColor: '#fff7ed', borderColor: '#fb923c' },
                message: { color: '#9a3412' },
              }}
            >
              Data yang di-isi di kolom berikut akan <strong>otomatis terhubung</strong> dengan data yang ada di tab <strong>"Hasil"</strong>
            </Alert>

            <div>
              <Text size="sm" mb="xs">Apakah Ada Alergi Obat?</Text>
              <Radio.Group value={alergiObat} onChange={setAlergiObat}>
                <Group gap="xl">
                  <Radio value="ya" label="Ya" color="#02626b" />
                  <Radio value="tidak" label="Tidak" color="#02626b" />
                </Group>
              </Radio.Group>
            </div>

            {alergiObat === 'ya' && (
              <TextInput
                label="Jika ya, apa jenis obatnya?"
                placeholder="Masukkan Jenis Obat"
                size="sm"
                value={jenisObat}
                onChange={(e) => setJenisObat(e.target.value)}
              />
            )}
          </Stack>
        </Section>

      </Stack>
    </Box>
  );
}