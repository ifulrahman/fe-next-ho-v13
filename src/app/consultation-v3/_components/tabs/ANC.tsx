'use client';

import { useState } from 'react';
import {
  Alert,
  Badge,
  Box,
  Card,
  Collapse,
  Group,
  Radio,
  Select,
  Stack,
  Text,
  Textarea,
  TextInput,
} from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import {
  IconChevronDown,
  IconChevronUp,
  IconCalendar,
  IconClock,
  IconAlertCircle,
} from '@tabler/icons-react';

interface ANCProps {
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
      <Collapse in={open}>
        <Box pt="md">{children}</Box>
      </Collapse>
    </Box>
  );
}

// ── Helper: Counter Input (teal style) ──────────────────────────────────────
function CounterInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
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

// ── Dummy episode data ───────────────────────────────────────────────────────
const DUMMY_EPISODES = [
  { id: 1, status: 'ANC', statusColor: 'orange', title: 'Episode 3', date: '25 September 2024', jenis: 'ANC', tempat: 'Klinik Cempaka', mulai: '09:00 WIB', selesai: '-' },
  { id: 2, status: 'Selesai', statusColor: 'teal', title: 'Episode 2', date: '05 September 2024', jenis: 'ANC', tempat: 'Klinik Cinta Kasih', mulai: '09:00 WIB', selesai: '09:30 WIB' },
  { id: 3, status: 'Dibatalkan', statusColor: 'red', title: 'Episode 1', date: '15 Oktober 2024', jenis: 'ANC', tempat: 'Klinik Cempaka', mulai: '09:00 WIB', selesai: '09:30 WIB' },
];

export default function ANC({ queueNumber: _queueNumber }: ANCProps) {
  // Kondisi Pasien
  const [gravida, setGravida] = useState(0);
  const [partus, setPartus] = useState(0);
  const [abortus, setAbortus] = useState(0);
  const [hpht, setHpht] = useState<string | null>(null);
  const [bbSebelumHamil, setBbSebelumHamil] = useState('');
  const [tinggiBadan, setTinggiBadan] = useState('');
  const [jarak, setJarak] = useState('');

  // Imunisasi
  const [imunisasi, setImunisasi] = useState<Record<string, string>>({});

  // Kunjungan ANC
  const [usiaKehamilan, setUsiaKehamilan] = useState('');
  const [trimester, setTrimester] = useState(1);

  // Pemeriksaan Ibu
  const [beratBadan, setBeratBadan] = useState('');
  const [lila, setLila] = useState('');
  const [tinggiFundus, setTinggiFundus] = useState('');
  const [sistole, setSistole] = useState('');
  const [diastole, setDiastole] = useState('');
  const [nadi, setNadi] = useState('');
  const [suhu, setSuhu] = useState('');
  const [rr, setRr] = useState('');
  const [goldar, setGoldar] = useState<string | null>(null);
  const [rhesus, setRhesus] = useState<string | null>(null);

  // Makanan Tambahan
  const [makananTambahan, setMakananTambahan] = useState('');
  const [jenisMakanan, setJenisMakanan] = useState<string | null>(null);

  // Pemeriksaan Fisik Ibu
  const [fisikIbu, setFisikIbu] = useState<Record<string, string | null>>({});

  // Pemeriksaan Janin
  const [djj, setDjj] = useState('');
  const [posisiKepala, setPosisiKepala] = useState<string | null>(null);
  const [tbj, setTbj] = useState('');
  const [presentasi, setPresentasi] = useState<string | null>(null);
  const [jumlahJanin, setJumlahJanin] = useState(0);

  // Pemantauan
  const [pemantauan, setPemantauan] = useState<Record<string, string>>({});

  // Riwayat Penyakit
  const [komplikasi, setKomplikasi] = useState<string | null>(null);
  const [riwayatMenular, setRiwayatMenular] = useState<string | null>(null);
  const [riwayatKeluarga, setRiwayatKeluarga] = useState<string | null>(null);
  const [merokok, setMerokok] = useState<string | null>(null);
  const [alkohol, setAlkohol] = useState<string | null>(null);

  // IOT
  const [hb, setHb] = useState('');
  const [hiv, setHiv] = useState<string | null>(null);
  const [sifilis, setSifilis] = useState<string | null>(null);
  const [sifilisVdrl, setSifilisVdrl] = useState<string | null>(null);
  const [hepatitisB, setHepatitisB] = useState<string | null>(null);
  const [gulaDarah, setGulaDarah] = useState('');
  const [proteinUrin, setProteinUrin] = useState('');

  // Kondisi Lainnya
  const [disabilitas, setDisabilitas] = useState('');
  const [kelasIbuHamil, setKelasIbuHamil] = useState('');

  // USG
  const [gs, setGs] = useState('');
  const [crl, setCrl] = useState('');
  const [djjUsg, setDjjUsg] = useState('');
  const [usiaKehamilanUsg, setUsiaKehamilanUsg] = useState('');
  const [hplUsg, setHplUsg] = useState<string | null>(null);
  const [letakJanin, setLetakJanin] = useState<string | null>(null);
  const [bpd, setBpd] = useState('');
  const [hc, setHc] = useState('');
  const [ac, setAc] = useState('');
  const [fl, setFl] = useState('');
  const [beratJaninUsg, setBeratJaninUsg] = useState('');

  // Edukasi
  const [edukasi, setEdukasi] = useState<string | null>(null);

  // Pemeriksaan Penunjang
  const [tglPenunjang, setTglPenunjang] = useState<string | null>(null);
  const [jamPenunjang, setJamPenunjang] = useState('');
  const [statusPuasa, setStatusPuasa] = useState<string | null>(null);
  const [labRadio, setLabRadio] = useState('');
  const [labHasil, setLabHasil] = useState('');
  const [radioRadio, setRadioRadio] = useState('');
  const [radioHasil, setRadioHasil] = useState('');
  const [lainnyaRadio, setLainnyaRadio] = useState('');
  const [lainnyaHasil, setLainnyaHasil] = useState('');

  // Diagnosis
  const [diagnosaMasuk, setDiagnosaMasuk] = useState<string | null>(null);
  const [diagnosaPrimer, setDiagnosaPrimer] = useState<string | null>(null);
  const [diagnosaSekunder, setDiagnosaSekunder] = useState<string | null>(null);

  // Tindakan
  const [tindakan, setTindakan] = useState<string | null>(null);
  const [kondisiKeluar, setKondisiKeluar] = useState<string | null>(null);

  // Menutup Episode
  const [persalinan, setPersalinan] = useState('');
  const [tglPersalinan, setTglPersalinan] = useState<string | null>(null);
  const [waktuPersalinan, setWaktuPersalinan] = useState('');
  const [keguguran, setKeguguran] = useState('');
  const [tglKeguguran, setTglKeguguran] = useState<string | null>(null);
  const [waktuKeguguran, setWaktuKeguguran] = useState('');
  const [kehilanganKontak, setKehilanganKontak] = useState('');

  const linkedAlert = (source: string) => (
    <Alert
      color="orange"
      icon={<IconAlertCircle size={16} />}
      radius="md"
      mb="md"
      styles={{ root: { backgroundColor: '#fff7ed', borderColor: '#fb923c' }, message: { color: '#9a3412' } }}
    >
      Data yang di-isi di kolom berikut akan <strong>otomatis terhubung</strong> dengan data yang ada di tab <strong>"{source}"</strong>
    </Alert>
  );

  return (
    <Box>
      <Stack gap="xl">

        {/* ── EPISODE KEHAMILAN ──────────────────────────────── */}
        <Section title="Episode Kehamilan">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            {DUMMY_EPISODES.map((ep) => (
              <Card key={ep.id} withBorder radius="md" p="md">
                <Group justify="space-between" mb="xs">
                  <Badge color={ep.statusColor} variant="filled" size="sm" tt="none" radius="sm">
                    {ep.status}
                  </Badge>
                  <Text size="xs" c="dimmed">{ep.date}</Text>
                </Group>
                <Text fw={700} size="sm" c="#02626b" mb="xs">{ep.title}</Text>
                <Text size="xs" c="dimmed">Jenis Episode Perawatan</Text>
                <Text size="sm" mb="xs">{ep.jenis}</Text>
                <Text size="xs" c="dimmed">Tempat Perawatan</Text>
                <Text size="sm" mb="xs">{ep.tempat}</Text>
                <Group gap="xl">
                  <div>
                    <Text size="xs" c="dimmed">Waktu Mulai</Text>
                    <Text size="sm">{ep.mulai}</Text>
                  </div>
                  <div>
                    <Text size="xs" c="dimmed">Waktu Selesai</Text>
                    <Text size="sm">{ep.selesai}</Text>
                  </div>
                </Group>
              </Card>
            ))}
          </div>
        </Section>

        {/* ── KONDISI PASIEN, STATUS OBSTETRI, FAKTOR RISIKO ── */}
        <Section title="Kondisi Pasien, Status Obstetri, Faktor Risiko">
          <Stack gap="md">
            <Group gap="xl">
              <CounterInput label="Gravida" value={gravida} onChange={setGravida} />
              <CounterInput label="Partus" value={partus} onChange={setPartus} />
              <CounterInput label="Abortus" value={abortus} onChange={setAbortus} />
            </Group>

            <Group grow>
              <DatePickerInput
                label="Tanggal HPHT"
                placeholder="DD/MM/YYYY"
                size="sm"
                value={hpht}
                onChange={(v) => setHpht(v)}
                valueFormat="DD/MM/YYYY"
                leftSection={<IconCalendar size={16} />}
                clearable
                popoverProps={{ position: 'bottom' }}
              />
              <TextInput
                label="Hari Perkiraan Lahir"
                placeholder="HPHT + 40 Minggu"
                size="sm"
                readOnly
                value={hpht ? (() => { const d = new Date(hpht); d.setDate(d.getDate() + 280); return d.toLocaleDateString('id-ID'); })() : ''}
                styles={{ input: { backgroundColor: '#f8f9fa' } }}
                leftSection={<IconCalendar size={16} />}
              />
            </Group>

            <Group grow>
              <TextInput label="Berat Badan Sebelum Hamil" placeholder="0.0 Kg" size="sm" value={bbSebelumHamil} onChange={(e) => setBbSebelumHamil(e.target.value)} />
              <TextInput label="Tinggi Badan" placeholder="0.0 Kg" size="sm" value={tinggiBadan} onChange={(e) => setTinggiBadan(e.target.value)} />
            </Group>

            <Group grow>
              <TextInput label="IMT Sebelum Hamil" placeholder="0.0 (Dihitung)" size="sm" readOnly styles={{ input: { backgroundColor: '#f8f9fa' } }} />
              <TextInput label="Target Kenaikan BB" placeholder="1 - 0.0 Kg" size="sm" readOnly styles={{ input: { backgroundColor: '#f8f9fa' } }} />
            </Group>

            <TextInput
              label="Jarak kehamilan saat ini dengan kehamilan sebelumnya (Bulan)"
              placeholder="0.0"
              size="sm"
              value={jarak}
              onChange={(e) => setJarak(e.target.value)}
              style={{ maxWidth: '50%' }}
            />
          </Stack>
        </Section>

        {/* ── STATUS IMUNISASI TT ────────────────────────────── */}
        <Section title="Status Imunisasi TT">
          <Stack gap="md">
            {['T0', 'T1', 'T2', 'T3', 'T4'].map((tt) => (
              <div key={tt}>
                <Text size="sm" mb="xs">Status Imunisasi TT ({tt})</Text>
                <Radio.Group
                  value={imunisasi[tt] || ''}
                  onChange={(v) => setImunisasi((prev) => ({ ...prev, [tt]: v }))}
                >
                  <Group gap="xl">
                    <Radio value="sudah" label="Sudah" color="#02626b" />
                    <Radio value="belum" label="Belum" color="#02626b" />
                  </Group>
                </Radio.Group>
              </div>
            ))}
          </Stack>
        </Section>

        {/* ── DATA KUNJUNGAN ANC ─────────────────────────────── */}
        <Section title="Data Kunjungan ANC">
          <Group grow>
            <TextInput
              label="Usia Kehamilan (Minggu)"
              placeholder="42 Minggu"
              size="sm"
              value={usiaKehamilan}
              onChange={(e) => setUsiaKehamilan(e.target.value)}
            />
            <Box>
              <Text size="sm" mb={6}>Trimester Ke-</Text>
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
                  onClick={() => setTrimester(Math.max(1, trimester - 1))}
                  style={{ padding: '6px 12px', cursor: 'pointer', color: '#495057', fontSize: 16, lineHeight: 1, userSelect: 'none', borderRight: '1px solid #dee2e6' }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f1f3f5'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
                >−</Box>
                <Text size="sm" fw={600} c="#02626b" style={{ minWidth: 40, textAlign: 'center', padding: '6px 4px' }}>
                  {trimester}
                </Text>
                <Box
                  onClick={() => setTrimester(Math.min(3, trimester + 1))}
                  style={{ padding: '6px 12px', cursor: 'pointer', color: '#495057', fontSize: 16, lineHeight: 1, userSelect: 'none', borderLeft: '1px solid #dee2e6' }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f1f3f5'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
                >+</Box>
              </Box>
            </Box>
          </Group>
        </Section>

        {/* ── HASIL PEMERIKSAAN IBU ──────────────────────────── */}
        <Section title="Hasil Pemeriksaan Ibu">
          <Stack gap="md">
            {linkedAlert('Cek Vital')}
            <Group grow>
              <TextInput label="Berat Badan (kg)" placeholder="0.0 kg" size="sm" value={beratBadan} onChange={(e) => setBeratBadan(e.target.value)} />
              <TextInput label="Lingkar Lengan Atas (cm)" placeholder="0.0 cm" size="sm" value={lila} onChange={(e) => setLila(e.target.value)} />
            </Group>
            <Group grow>
              <TextInput label="Tinggi Fundus" placeholder="0.0 cm" size="sm" value={tinggiFundus} onChange={(e) => setTinggiFundus(e.target.value)} />
              <TextInput label="Tekanan Darah Sistolik (mmHg)" placeholder="0.0 mmHg" size="sm" value={sistole} onChange={(e) => setSistole(e.target.value)} />
            </Group>
            <Group grow>
              <TextInput label="Tekanan Darah Diastolik (mmHg)" placeholder="0.0 mmHg" size="sm" value={diastole} onChange={(e) => setDiastole(e.target.value)} />
              <TextInput label="Nadi (bpm)" placeholder="0.0 bpm" size="sm" value={nadi} onChange={(e) => setNadi(e.target.value)} />
            </Group>
            <Group grow>
              <TextInput label="Suhu (°C)" placeholder="0.0 °C" size="sm" value={suhu} onChange={(e) => setSuhu(e.target.value)} />
              <TextInput label="Pernapasan / Respiratory Rate (RR)" placeholder="0.0 RR" size="sm" value={rr} onChange={(e) => setRr(e.target.value)} />
            </Group>
            <Group grow>
              <Select label="Golongan Darah" placeholder="Pilih Golongan Darah" data={['A', 'B', 'AB', 'O']} value={goldar} onChange={setGoldar} size="sm" />
              <Select label="Rhesus" placeholder="Pilih Rhesus" data={['Positif (+)', 'Negatif (-)']} value={rhesus} onChange={setRhesus} size="sm" />
            </Group>
          </Stack>
        </Section>

        {/* ── MAKANAN TAMBAHAN IBU HAMIL ─────────────────────── */}
        <Section title="Makanan Tambahan Ibu Hamil">
          <Stack gap="md">
            <div>
              <Text size="sm" mb="xs">Jika LILA &lt;23.5, Apakah mendapatkan makanan tambahan?</Text>
              <Radio.Group value={makananTambahan} onChange={setMakananTambahan}>
                <Group gap="xl">
                  <Radio value="ya" label="Ya" color="#02626b" />
                  <Radio value="tidak" label="Tidak" color="#02626b" />
                </Group>
              </Radio.Group>
            </div>
            <Select
              label="Jenis Makanan Tambahan"
              placeholder="Pilih Jenis Makanan"
              data={['Biskuit PMT', 'Makanan Lokal', 'Suplementasi']}
              value={jenisMakanan}
              onChange={setJenisMakanan}
              size="sm"
            />
          </Stack>
        </Section>

        {/* ── HASIL PEMERIKSAAN FISIK IBU ───────────────────── */}
        <Section title="Hasil Pemeriksaan Fisik Ibu">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {['Konjungtiva', 'Sklera', 'Leher', 'Gigi', 'Tilit', 'Dada (Jantung)', 'Dada (Paru)', 'Perut', 'Tungkai'].map((organ) => (
              <Select
                key={organ}
                label={organ}
                placeholder="Pilih Kondisi"
                data={['Normal', 'Abnormal', 'Tidak Diperiksa']}
                value={(fisikIbu[organ] as string) || null}
                onChange={(v) => setFisikIbu((prev) => ({ ...prev, [organ]: v || '' }))}
                size="sm"
              />
            ))}
          </div>
        </Section>

        {/* ── HASIL PEMERIKSAAN JANIN ───────────────────────── */}
        <Section title="Hasil Pemeriksaan Janin">
          <Stack gap="md">
            <Group grow>
              <TextInput label="Denyut Jantung Janin (bpm)" placeholder="0.0 bpm" size="sm" value={djj} onChange={(e) => setDjj(e.target.value)} />
              <Select label="Posisi Kepala Janin Terhadap PAP" placeholder="Pilih Posisi" data={['Konvergen', 'Divergen', 'Sejajar']} value={posisiKepala} onChange={setPosisiKepala} size="sm" />
            </Group>
            <Group grow>
              <TextInput label="Taksiran Berat Janin (TBJ) (g)" placeholder="0.0 g" size="sm" value={tbj} onChange={(e) => setTbj(e.target.value)} />
              <Select label="Presentasi" placeholder="Pilih Presentasi" data={['Kepala', 'Bokong', 'Lintang', 'Oblique']} value={presentasi} onChange={setPresentasi} size="sm" />
            </Group>
            <Box>
              <Text size="sm" mb={6}>Jumlah Janin</Text>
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
                  onClick={() => setJumlahJanin(Math.max(0, jumlahJanin - 1))}
                  style={{ padding: '6px 12px', cursor: 'pointer', color: '#495057', fontSize: 16, lineHeight: 1, userSelect: 'none', borderRight: '1px solid #dee2e6' }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f1f3f5'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
                >−</Box>
                <Text size="sm" fw={600} c="#02626b" style={{ minWidth: 40, textAlign: 'center', padding: '6px 4px' }}>
                  {String(jumlahJanin).padStart(2, '0')}
                </Text>
                <Box
                  onClick={() => setJumlahJanin(jumlahJanin + 1)}
                  style={{ padding: '6px 12px', cursor: 'pointer', color: '#495057', fontSize: 16, lineHeight: 1, userSelect: 'none', borderLeft: '1px solid #dee2e6' }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f1f3f5'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
                >+</Box>
              </Box>
            </Box>
          </Stack>
        </Section>

        {/* ── PEMANTAUAN DAN PENDAMPINGAN LAINNYA ───────────── */}
        <Section title="Pemantauan dan Pendampingan Lainnya">
          <Stack gap="md">
            {[
              'Terlalu muda / Usia melahirkan di bawah 21 Tahun',
              'Terlalu rapat jarak kelahiran (< 2 Tahun)',
              'Terlalu tua (Kehamilan di atas 35 tahun)',
              'Terlalu sering melahirkan (Anak > 3)',
            ].map((item) => (
              <div key={item}>
                <Text size="sm" mb="xs">{item}</Text>
                <Radio.Group
                  value={pemantauan[item] || ''}
                  onChange={(v) => setPemantauan((prev) => ({ ...prev, [item]: v }))}
                >
                  <Group gap="xl">
                    <Radio value="ya" label="Ya" color="#02626b" />
                    <Radio value="tidak" label="Tidak" color="#02626b" />
                  </Group>
                </Radio.Group>
              </div>
            ))}
          </Stack>
        </Section>

        {/* ── RIWAYAT PENYAKIT DAN RISIKO ───────────────────── */}
        <Section title="Riwayat Penyakit dan Risiko">
          <Stack gap="md">
            <Select label="Komplikasi atau Penyulit Kehamilan" placeholder="Pilih Komplikasi" data={['Preeklampsia', 'Anemia', 'DM Gestasional', 'Plasenta Previa']} value={komplikasi} onChange={setKomplikasi} size="sm" />
            <Select label="Riwayat Penyakit Menular" placeholder="Pilih Penyakit Menular" data={['HIV', 'Hepatitis B', 'Sifilis', 'TBC']} value={riwayatMenular} onChange={setRiwayatMenular} size="sm" />
            {linkedAlert('Hasil" dan "Assessment Awal')}
            <Select label="Riwayat Penyakit Keluarga" placeholder="Pilih Penyakit Keluarga" data={['Diabetes', 'Hipertensi', 'Kanker', 'Jantung']} value={riwayatKeluarga} onChange={setRiwayatKeluarga} size="sm" />
            <Select label="Merokok" placeholder="Pilih Situasi" data={['Ya', 'Tidak', 'Berhenti']} value={merokok} onChange={setMerokok} size="sm" />
            <Select label="Konsumsi Alkohol" placeholder="Pilih Situasi" data={['Ya', 'Tidak']} value={alkohol} onChange={setAlkohol} size="sm" />
          </Stack>
        </Section>

        {/* ── PEMERIKSAAN IOT ────────────────────────────────── */}
        <Section title="Pemeriksaan IOT">
          <Stack gap="md">
            <Card withBorder radius="md" p="md">
              <Text fw={600} size="sm" mb="md">Tes Dasar</Text>
              <Stack gap="md">
                <Group grow>
                  <TextInput label="Pemeriksaan Hemoglobin (g/dL)" placeholder="0.0 g/dL" size="sm" value={hb} onChange={(e) => setHb(e.target.value)} />
                  <Select label="Skrining PPIA HIV" placeholder="Pilih Hasil" data={['Reaktif', 'Non Reaktif', 'Indeterminate']} value={hiv} onChange={setHiv} size="sm" />
                </Group>
                <Group grow>
                  <Select label="Skrining PPIA Sifilis (RPR)" placeholder="Pilih Hasil" data={['Reaktif', 'Non Reaktif']} value={sifilis} onChange={setSifilis} size="sm" />
                  <Select label="Skrining PPIA Sifilis (VDRL)" placeholder="Pilih Hasil" data={['Reaktif', 'Non Reaktif']} value={sifilisVdrl} onChange={setSifilisVdrl} size="sm" />
                </Group>
                <Select label="Skrining PPIA Hepatitis B" placeholder="Pilih Hasil" data={['Reaktif', 'Non Reaktif']} value={hepatitisB} onChange={setHepatitisB} size="sm" style={{ maxWidth: '50%' }} />
              </Stack>
            </Card>
            <Card withBorder radius="md" p="md">
              <Text fw={600} size="sm" mb="md">Tes Lain</Text>
              <Group grow>
                <TextInput label="Gula Darah Sewaktu (mg/dL)" placeholder="0.0 mg/dL" size="sm" value={gulaDarah} onChange={(e) => setGulaDarah(e.target.value)} />
                <TextInput label="Protein Urin (mg/dL)" placeholder="0.0 mg/dL" size="sm" value={proteinUrin} onChange={(e) => setProteinUrin(e.target.value)} />
              </Group>
            </Card>
          </Stack>
        </Section>

        {/* ── KONDISI LAINNYA ────────────────────────────────── */}
        <Section title="Kondisi Lainnya">
          <Stack gap="md">
            <div>
              <Text size="sm" mb="xs">Apakah Disabilitas?</Text>
              <Radio.Group value={disabilitas} onChange={setDisabilitas}>
                <Group gap="xl">
                  <Radio value="ya" label="Ya" color="#02626b" />
                  <Radio value="tidak" label="Tidak" color="#02626b" />
                </Group>
              </Radio.Group>
            </div>
            <div>
              <Text size="sm" mb="xs">Apakah Mengikuti Kelas Ibu Hamil?</Text>
              <Radio.Group value={kelasIbuHamil} onChange={setKelasIbuHamil}>
                <Group gap="xl">
                  <Radio value="ya" label="Ya" color="#02626b" />
                  <Radio value="tidak" label="Tidak" color="#02626b" />
                </Group>
              </Radio.Group>
            </div>
          </Stack>
        </Section>

        {/* ── TINDAKAN USG KEHAMILAN ─────────────────────────── */}
        <Section title="Tindakan USG Kehamilan">
          <Stack gap="md">
            <Group grow>
              <TextInput label="Gestational Sac (GS)" placeholder="0.0 cm" size="sm" value={gs} onChange={(e) => setGs(e.target.value)} />
              <TextInput label="Crown Rump Length (CRL)" placeholder="0.0 cm" size="sm" value={crl} onChange={(e) => setCrl(e.target.value)} />
            </Group>
            <Group grow>
              <TextInput label="Denyut Jantung Janin (DJJ)" placeholder="0.0 bpm" size="sm" value={djjUsg} onChange={(e) => setDjjUsg(e.target.value)} />
              <TextInput label="Usia Kehamilan (USG)" placeholder="0.0 minggu" size="sm" value={usiaKehamilanUsg} onChange={(e) => setUsiaKehamilanUsg(e.target.value)} />
            </Group>
            <Group grow>
              <DatePickerInput
                label="Hari Perkiraan Lahir (USG)"
                placeholder="DD/MM/YYYY"
                size="sm"
                value={hplUsg}
                onChange={(v) => setHplUsg(v)}
                valueFormat="DD/MM/YYYY"
                leftSection={<IconCalendar size={16} />}
                clearable
                popoverProps={{ position: 'bottom' }}
              />
              <Select label="Letak Janin" placeholder="Pilih Letak Janin" data={['Kepala', 'Bokong', 'Lintang']} value={letakJanin} onChange={setLetakJanin} size="sm" />
            </Group>
            <Group grow>
              <TextInput label="Biparietal Diameter (BPD)" placeholder="0.0 cm" size="sm" value={bpd} onChange={(e) => setBpd(e.target.value)} />
              <TextInput label="Head Circumference (HC)" placeholder="0.0 cm" size="sm" value={hc} onChange={(e) => setHc(e.target.value)} />
            </Group>
            <Group grow>
              <TextInput label="Abdominal Circumference (AC)" placeholder="0.0 cm" size="sm" value={ac} onChange={(e) => setAc(e.target.value)} />
              <TextInput label="Femur Length (FL)" placeholder="0.0 cm" size="sm" value={fl} onChange={(e) => setFl(e.target.value)} />
            </Group>
            <TextInput label="Berat Janin (USG)" placeholder="0.0 g" size="sm" value={beratJaninUsg} onChange={(e) => setBeratJaninUsg(e.target.value)} style={{ maxWidth: '50%' }} />
          </Stack>
        </Section>

        {/* ── EDUKASI ────────────────────────────────────────── */}
        <Section title="Edukasi">
          <Select
            label="Edukasi"
            placeholder="Pilih Edukasi"
            data={['Gizi Ibu Hamil', 'Tanda Bahaya Kehamilan', 'Persiapan Persalinan', 'ASI Eksklusif', 'KB Pasca Salin']}
            value={edukasi}
            onChange={setEdukasi}
            size="sm"
          />
        </Section>

        {/* ── PEMERIKSAAN PENUNJANG ──────────────────────────── */}
        <Section title="Pemeriksaan Penunjang">
          <Stack gap="md">
            <Group grow>
              <DatePickerInput
                label="Tanggal Pemeriksaan"
                placeholder="DD/MM/YYYY"
                size="sm"
                value={tglPenunjang}
                onChange={(v) => setTglPenunjang(v)}
                valueFormat="DD/MM/YYYY"
                leftSection={<IconCalendar size={16} />}
                clearable
                popoverProps={{ position: 'bottom' }}
              />
              <TextInput
                label="Jam Pemeriksaan"
                placeholder="HH:MM"
                size="sm"
                type="time"
                value={jamPenunjang}
                onChange={(e) => setJamPenunjang(e.target.value)}
                leftSection={<IconClock size={16} />}
              />
            </Group>
            <Select label="Status Puasa Pasien" placeholder="Pilih Status" data={['Puasa', 'Tidak Puasa']} value={statusPuasa} onChange={setStatusPuasa} size="sm" />
            {[
              { label: 'Laboratorium', radio: labRadio, setRadio: setLabRadio, hasil: labHasil, setHasil: setLabHasil },
              { label: 'Radiologi', radio: radioRadio, setRadio: setRadioRadio, hasil: radioHasil, setHasil: setRadioHasil },
              { label: 'Lainnya', radio: lainnyaRadio, setRadio: setLainnyaRadio, hasil: lainnyaHasil, setHasil: setLainnyaHasil },
            ].map((item) => (
              <Card key={item.label} withBorder radius="md" p="md">
                <Text fw={600} size="sm" mb="sm">{item.label}</Text>
                <Radio.Group value={item.radio} onChange={item.setRadio}>
                  <Group gap="xl" mb="sm">
                    <Radio value="ya" label="Ya" color="#02626b" />
                    <Radio value="tidak" label="Tidak" color="#02626b" />
                  </Group>
                </Radio.Group>
                <Textarea placeholder="Masukkan Hasil" minRows={3} size="sm" value={item.hasil} onChange={(e) => item.setHasil(e.target.value)} />
              </Card>
            ))}
          </Stack>
        </Section>

        {/* ── DIAGNOSIS ─────────────────────────────────────── */}
        <Section title="Diagnosis">
          <Stack gap="md">
            {linkedAlert('Hasil')}
            <Select label="Diagnosa Awal / Masuk" placeholder="Pilih Diagnosa" data={['O00-O99 Komplikasi Kehamilan', 'Z34 Pengawasan Kehamilan Normal']} value={diagnosaMasuk} onChange={setDiagnosaMasuk} size="sm" />
            <Select label="Diagnosa Akhir / Keluar Primer" placeholder="Pilih Diagnosa" data={['O00-O99 Komplikasi Kehamilan', 'Z34 Pengawasan Kehamilan Normal']} value={diagnosaPrimer} onChange={setDiagnosaPrimer} size="sm" />
            <Select label="Diagnosa Akhir / Keluar Sekunder" placeholder="Pilih Diagnosa" data={['O00-O99 Komplikasi Kehamilan', 'Z34 Pengawasan Kehamilan Normal']} value={diagnosaSekunder} onChange={setDiagnosaSekunder} size="sm" />
          </Stack>
        </Section>

        {/* ── TINDAKAN / PROSEDUR MEDIS ─────────────────────── */}
        <Section title="Tindakan / Prosedur Medis">
          <Select
            label="Tindakan / Prosedur"
            placeholder="Pilih Tindakan / Prosedur"
            data={['USG Obstetri', 'CTG', 'Amniosentesis', 'Episiotomi']}
            value={tindakan}
            onChange={setTindakan}
            size="sm"
          />
        </Section>

        {/* ── KONDISI SAAT MENINGGALKAN RS ──────────────────── */}
        <Section title="Kondisi saat Meninggalkan RS">
          <Select
            label="Kondisi Saat Meninggalkan RS"
            placeholder="Pilih Kondisi"
            data={['Pulang Sembuh', 'Pulang Paksa', 'Dirujuk', 'Meninggal']}
            value={kondisiKeluar}
            onChange={setKondisiKeluar}
            size="sm"
          />
        </Section>

        {/* ── MENUTUP EPISODE KEHAMILAN ─────────────────────── */}
        <Section title="Menutup Episode Kehamilan">
          <Stack gap="lg">
            <Card withBorder radius="md" p="md">
              <Text fw={600} size="sm" mb="sm">Persalinan</Text>
              <Radio.Group value={persalinan} onChange={setPersalinan} mb="sm">
                <Group gap="xl">
                  <Radio value="ya" label="Ya" color="#02626b" />
                  <Radio value="tidak" label="Tidak" color="#02626b" />
                </Group>
              </Radio.Group>
              <Group grow>
                <DatePickerInput
                  label="Tanggal Terjadinya Persalinan"
                  placeholder="DD/MM/YYYY"
                  size="sm"
                  value={tglPersalinan}
                  onChange={(v) => setTglPersalinan(v)}
                  valueFormat="DD/MM/YYYY"
                  leftSection={<IconCalendar size={16} />}
                  clearable
                  popoverProps={{ position: 'bottom' }}
                />
                <TextInput
                  label="Waktu Terjadinya Persalinan"
                  placeholder="HH:MM"
                  size="sm"
                  type="time"
                  value={waktuPersalinan}
                  onChange={(e) => setWaktuPersalinan(e.target.value)}
                  leftSection={<IconClock size={16} />}
                />
              </Group>
            </Card>

            <Card withBorder radius="md" p="md">
              <Text fw={600} size="sm" mb="sm">Keguguran</Text>
              <Radio.Group value={keguguran} onChange={setKeguguran} mb="sm">
                <Group gap="xl">
                  <Radio value="ya" label="Ya" color="#02626b" />
                  <Radio value="tidak" label="Tidak" color="#02626b" />
                </Group>
              </Radio.Group>
              <Group grow>
                <DatePickerInput
                  label="Tanggal Terjadinya Keguguran atau Proses Kuret"
                  placeholder="DD/MM/YYYY"
                  size="sm"
                  value={tglKeguguran}
                  onChange={(v) => setTglKeguguran(v)}
                  valueFormat="DD/MM/YYYY"
                  leftSection={<IconCalendar size={16} />}
                  clearable
                  popoverProps={{ position: 'bottom' }}
                />
                <TextInput
                  label="Waktu Terjadinya Keguguran atau Proses Kuret"
                  placeholder="HH:MM"
                  size="sm"
                  type="time"
                  value={waktuKeguguran}
                  onChange={(e) => setWaktuKeguguran(e.target.value)}
                  leftSection={<IconClock size={16} />}
                />
              </Group>
            </Card>

            <Card withBorder radius="md" p="md">
              <Text fw={600} size="sm" mb="sm">Kehilangan Kontak dan Follow-Up</Text>
              <Radio.Group value={kehilanganKontak} onChange={setKehilanganKontak}>
                <Group gap="xl">
                  <Radio value="ya" label="Ya" color="#02626b" />
                  <Radio value="tidak" label="Tidak" color="#02626b" />
                </Group>
              </Radio.Group>
            </Card>
          </Stack>
        </Section>

      </Stack>
    </Box>
  );
}