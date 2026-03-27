'use client';

import { useState } from 'react';
import {
  Alert,
  Badge,
  Box,
  Button,
  Card,
  Collapse,
  Group,
  Modal,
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
  IconPlus,
  IconAlertCircle,
} from '@tabler/icons-react';

interface PNCProps {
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
function CounterInput({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <Box>
      <Text size="sm" c="dimmed" mb={6}>{label}</Text>
      <Box style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid #dee2e6', borderRadius: 8, overflow: 'hidden', backgroundColor: 'white' }}>
        <Box
          onClick={() => onChange(Math.max(0, value - 1))}
          style={{ padding: '6px 12px', cursor: 'pointer', color: '#495057', fontSize: 16, lineHeight: 1, userSelect: 'none', borderRight: '1px solid #dee2e6' }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f1f3f5'; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
        >−</Box>
        <Text size="sm" fw={600} c="#02626b" style={{ minWidth: 40, textAlign: 'center', padding: '6px 4px' }}>
          {String(value).padStart(2, '0')}
        </Text>
        <Box
          onClick={() => onChange(value + 1)}
          style={{ padding: '6px 12px', cursor: 'pointer', color: '#495057', fontSize: 16, lineHeight: 1, userSelect: 'none', borderLeft: '1px solid #dee2e6' }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f1f3f5'; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
        >+</Box>
      </Box>
    </Box>
  );
}

// ── Dummy Episode ────────────────────────────────────────────────────────────
const DUMMY_EPISODE = {
  status: 'Aktif', statusColor: 'orange',
  title: 'Episode 4', date: '25 September 2025',
  jenis: 'PNC', tempat: 'Klinik Cempaka',
  mulai: '09:00 WIB', selesai: '-',
};

// ── Lab Modal ───────────────────────────────────────────────────────────────
function LabModal({ opened, onClose, type }: { opened: boolean; onClose: () => void; type: 'lihat' | 'unggah' | 'hubungkan' }) {
  const messages: Record<string, string> = {
    lihat: 'Button Lihat Hasil Lab berhasil diklik',
    unggah: 'Button Unggah Hasil Lab berhasil diklik',
    hubungkan: 'Button Hubungkan Hasil Lab berhasil diklik',
  };
  return (
    <Modal opened={opened} onClose={onClose} centered size="sm" radius="lg" withCloseButton={false}>
      <Stack align="center" gap="lg" py="md">
        <Text size="md" fw={500} ta="center">{messages[type]}</Text>
        <Button variant="filled" color="#02626b" onClick={onClose}>OK</Button>
      </Stack>
    </Modal>
  );
}

// ── Diagnosis Item ───────────────────────────────────────────────────────────
function DiagnosisItem({ index }: { index: number }) {
  const [jenisPenyakit, setJenisPenyakit] = useState<string | null>(null);
  const [primer, setPrimer] = useState<string | null>(null);
  const [sekunder, setSekunder] = useState<string | null>(null);
  const [keterangan, setKeterangan] = useState('');

  return (
    <Card withBorder radius="md" p="md">
      <Text fw={600} size="sm" mb="md">Diagnosa {index}</Text>
      <Stack gap="sm">
        <Group grow>
          <Select label="Jenis Penyakit" placeholder="Pilih Jenis Penyakit"
            data={['Penyakit Infeksi', 'Penyakit Non-Infeksi', 'Komplikasi', 'Lainnya']}
            value={jenisPenyakit} onChange={setJenisPenyakit} size="sm" />
          <Select label="Diagnosa Primer" placeholder="Pilih Diagnosa"
            data={['O80 Persalinan Normal', 'O85 Sepsis Puerperal', 'O86 Infeksi Nifas']}
            value={primer} onChange={setPrimer} size="sm" />
        </Group>
        <Group grow>
          <Select label="Diagnosa Sekunder" placeholder="Pilih Diagnosa"
            data={['O80 Persalinan Normal', 'O85 Sepsis Puerperal', 'O86 Infeksi Nifas']}
            value={sekunder} onChange={setSekunder} size="sm" />
          <Textarea label="Keterangan Diagnosa" placeholder="Masukkan Keterangan"
            minRows={3} size="sm" value={keterangan} onChange={(e) => setKeterangan(e.target.value)} />
        </Group>
      </Stack>
    </Card>
  );
}

// ── Main Component ───────────────────────────────────────────────────────────
export default function PNC({ queueNumber: _queueNumber }: PNCProps) {
  // Pendaftaran
  const [tglPersalinan, setTglPersalinan] = useState<string | null>(null);
  const [jamPersalinan, setJamPersalinan] = useState('');
  const [tglKunjungan, setTglKunjungan] = useState<string | null>(null);
  const [gravida, setGravida] = useState(0);
  const [partus, setPartus] = useState(0);
  const [abortus, setAbortus] = useState(0);

  // Pelayanan Nifas
  const [sistole, setSistole] = useState('');
  const [diastole, setDiastole] = useState('');
  const [nadi, setNadi] = useState('');
  const [suhu, setSuhu] = useState('');
  const [rr, setRr] = useState('');
  const [pendarahan, setPendarahan] = useState('');
  const [jumlahPendarahan, setJumlahPendarahan] = useState('');
  const [kondisiPerineum, setKondisiPerineum] = useState('');
  const [tandaInfeksiPerineum, setTandaInfeksiPerineum] = useState('');
  const [tandaInfeksiSC, setTandaInfeksiSC] = useState('');

  // Kondisi Ibu lanjutan
  const [kondisiPayudara, setKondisiPayudara] = useState<string | null>(null);
  const [kontraksiUteri, setKontraksiUteri] = useState('');
  const [warnaLokhia, setWarnaLokhia] = useState<string | null>(null);
  const [bauLokhia, setBauLokhia] = useState('');
  const [produksiAsi, setProduksiAsi] = useState<string | null>(null);
  const [bak, setBak] = useState('');
  const [bab, setBab] = useState('');
  const [konseling, setKonseling] = useState<string | null>(null);

  // Lab Modal
  const [labModal, setLabModal] = useState<{ opened: boolean; type: 'lihat' | 'unggah' | 'hubungkan'; card: number }>({ opened: false, type: 'lihat', card: 1 });
  const openLabModal = (type: 'lihat' | 'unggah' | 'hubungkan', card: number) => setLabModal({ opened: true, type, card });
  const closeLabModal = () => setLabModal((prev) => ({ ...prev, opened: false }));

  // Diagnosis
  const [diagnosisCount, setDiagnosisCount] = useState(1);

  // Tindakan
  const [tindakan, setTindakan] = useState<string | null>(null);

  // Prognosis
  const [prognosis, setPrognosis] = useState<string | null>(null);

  // Kondisi keluar
  const [kondisiKeluar, setKondisiKeluar] = useState<string | null>(null);
  const [caraKeluar, setCaraKeluar] = useState('');
  const [keteranganTambahan, setKeteranganTambahan] = useState('');

  const linkedAlert = (
    <Alert
      color="orange"
      icon={<IconAlertCircle size={16} />}
      radius="md"
      mb="md"
      styles={{ root: { backgroundColor: '#fff7ed', borderColor: '#fb923c' }, message: { color: '#9a3412' } }}
    >
      Data yang di-isi di kolom berikut akan <strong>otomatis terhubung</strong> dengan data yang ada di tab <strong>"Hasil"</strong>
    </Alert>
  );

  return (
    <Box>
      <Stack gap="xl">

        {/* ── PENDAFTARAN KUNJUNGAN ─────────────────────── */}
        <Section title="Pendaftaran Kunjungan">
          <Stack gap="md">
            <Group grow>
              <TextInput
                label="Kunjungan PNC"
                placeholder="Episode 5"
                size="sm"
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
            <Group grow>
              <TextInput
                label="Jam Persalinan"
                placeholder="00:00:00"
                size="sm"
                type="time"
                value={jamPersalinan}
                onChange={(e) => setJamPersalinan(e.target.value)}
              />
              <DatePickerInput
                label="Tanggal Kunjungan"
                placeholder="DD/MM/YYYY"
                size="sm"
                value={tglKunjungan}
                onChange={(v) => setTglKunjungan(v)}
                valueFormat="DD/MM/YYYY"
                leftSection={<IconCalendar size={16} />}
                clearable
                popoverProps={{ position: 'bottom' }}
              />
            </Group>
            <Group gap="xl">
              <CounterInput label="Gravida" value={gravida} onChange={setGravida} />
              <CounterInput label="Partus" value={partus} onChange={setPartus} />
              <CounterInput label="Abortus" value={abortus} onChange={setAbortus} />
            </Group>
          </Stack>
        </Section>

        {/* ── EPISODE KEHAMILAN ─────────────────────────── */}
        <Section title="Episode Kehamilan">
          <Card withBorder radius="md" p="md">
            <Group justify="space-between" mb="xs">
              <Badge color={DUMMY_EPISODE.statusColor} variant="filled" size="sm" tt="none" radius="sm">
                {DUMMY_EPISODE.status}
              </Badge>
              <Text size="xs" c="dimmed">{DUMMY_EPISODE.date}</Text>
            </Group>
            <Text fw={700} size="sm" c="#02626b" mb="xs">{DUMMY_EPISODE.title}</Text>
            <Text size="xs" c="dimmed">Jenis Episode Perawatan</Text>
            <Text size="sm" fw={600} mb="xs">{DUMMY_EPISODE.jenis}</Text>
            <Text size="xs" c="dimmed">Tempat Perawatan</Text>
            <Text size="sm" mb="xs">{DUMMY_EPISODE.tempat}</Text>
            <Group gap="xl">
              <div>
                <Text size="xs" c="dimmed">Waktu Mulai</Text>
                <Text size="sm">{DUMMY_EPISODE.mulai}</Text>
              </div>
              <div>
                <Text size="xs" c="dimmed">Waktu Selesai</Text>
                <Text size="sm">{DUMMY_EPISODE.selesai}</Text>
              </div>
            </Group>
          </Card>
        </Section>

        {/* ── PELAYANAN NIFAS ───────────────────────────── */}
        <Section title="Pelayanan Nifas">
          <Stack gap="md">
            <Group grow>
              <TextInput label="Tekanan Darah Sistolik (mm[Hg])" placeholder="0,0 mm[Hg]" size="sm" value={sistole} onChange={(e) => setSistole(e.target.value)} />
              <TextInput label="Tekanan Darah Diastolik (mm[Hg])" placeholder="0,0 mm[Hg]" size="sm" value={diastole} onChange={(e) => setDiastole(e.target.value)} />
            </Group>
            <Group grow>
              <TextInput label="Nadi (bpm)" placeholder="0,0 bpm" size="sm" value={nadi} onChange={(e) => setNadi(e.target.value)} />
              <TextInput label="Suhu (°C)" placeholder="0,0 °C" size="sm" value={suhu} onChange={(e) => setSuhu(e.target.value)} />
            </Group>
            <Group grow>
              <TextInput label="Pernapasan / Respiratory Rate (RR)" placeholder="0,0 RR" size="sm" value={rr} onChange={(e) => setRr(e.target.value)} />
              <TextInput label="Pendarahan Pervaginam" placeholder="Vaginal Bleeding" size="sm" value={pendarahan} onChange={(e) => setPendarahan(e.target.value)} />
            </Group>
            <Group grow>
              <TextInput label="Jumlah Pendarahan (mL)" placeholder="0,0 mL" size="sm" value={jumlahPendarahan} onChange={(e) => setJumlahPendarahan(e.target.value)} />
              <TextInput label="Kondisi Perineum" placeholder="Masukkan Kondisi" size="sm" value={kondisiPerineum} onChange={(e) => setKondisiPerineum(e.target.value)} />
            </Group>

            <div>
              <Text size="sm" mb="xs">Tanda Infeksi Perineum</Text>
              <Radio.Group value={tandaInfeksiPerineum} onChange={setTandaInfeksiPerineum}>
                <Group gap="xl">
                  <Radio value="ya" label="Ya" color="#02626b" />
                  <Radio value="tidak" label="Tidak" color="#02626b" />
                </Group>
              </Radio.Group>
            </div>

            <div>
              <Text size="sm" mb="xs">Tanda Infeksi Luka Jahitan Sectio Caesaria</Text>
              <Radio.Group value={tandaInfeksiSC} onChange={setTandaInfeksiSC}>
                <Group gap="xl">
                  <Radio value="ya" label="Ya" color="#02626b" />
                  <Radio value="tidak" label="Tidak" color="#02626b" />
                </Group>
              </Radio.Group>
            </div>

            <Select
              label="Kondisi Payudara"
              placeholder="Pilih Kondisi"
              data={['Normal', 'Bengkak', 'Mastitis', 'Puting Lecet', 'Lainnya']}
              value={kondisiPayudara}
              onChange={setKondisiPayudara}
              size="sm"
            />

            <div>
              <Text size="sm" mb="xs">Kontraksi Uteri</Text>
              <Radio.Group value={kontraksiUteri} onChange={setKontraksiUteri}>
                <Group gap="xl">
                  <Radio value="ya" label="Ya" color="#02626b" />
                  <Radio value="tidak" label="Tidak" color="#02626b" />
                </Group>
              </Radio.Group>
            </div>

            <Select
              label="Warna Lokhia"
              placeholder="Pilih Warna"
              data={['Merah (Rubra)', 'Merah Kecoklatan (Sanguinolenta)', 'Kuning Kecoklatan (Serosa)', 'Putih (Alba)']}
              value={warnaLokhia}
              onChange={setWarnaLokhia}
              size="sm"
            />

            <div>
              <Text size="sm" mb="xs">Bau Lokhia</Text>
              <Radio.Group value={bauLokhia} onChange={setBauLokhia}>
                <Group gap="xl">
                  <Radio value="ya" label="Ya" color="#02626b" />
                  <Radio value="tidak" label="Tidak" color="#02626b" />
                </Group>
              </Radio.Group>
            </div>

            <Select
              label="Produksi ASI"
              placeholder="Pilih Kondisi"
              data={['Lancar', 'Kurang Lancar', 'Tidak Keluar', 'Lainnya']}
              value={produksiAsi}
              onChange={setProduksiAsi}
              size="sm"
            />

            <div>
              <Text size="sm" mb="xs">Buang Air Kecil</Text>
              <Radio.Group value={bak} onChange={setBak}>
                <Group gap="xl">
                  <Radio value="ya" label="Ya" color="#02626b" />
                  <Radio value="tidak" label="Tidak" color="#02626b" />
                </Group>
              </Radio.Group>
            </div>

            <div>
              <Text size="sm" mb="xs">Buang Air Besar</Text>
              <Radio.Group value={bab} onChange={setBab}>
                <Group gap="xl">
                  <Radio value="ya" label="Ya" color="#02626b" />
                  <Radio value="tidak" label="Tidak" color="#02626b" />
                </Group>
              </Radio.Group>
            </div>

            <Select
              label="Konseling"
              placeholder="Pilih Status Konseling"
              data={['Konseling KB', 'Konseling ASI', 'Konseling Perawatan Bayi', 'Konseling Nutrisi', 'Lainnya']}
              value={konseling}
              onChange={setKonseling}
              size="sm"
            />
          </Stack>
        </Section>

        {/* ── LABORATORIUM ──────────────────────────────── */}
        <Section title="Laboratorium">
          <Stack gap="md">
            <Alert
              color="orange"
              icon={<IconAlertCircle size={16} />}
              radius="md"
              styles={{ root: { backgroundColor: '#fff7ed', borderColor: '#fb923c' }, message: { color: '#9a3412' } }}
            >
              Apabila Anda ingin menambahkan hasil lab baru, silahkan <strong>"Hubungkan Hasil Lab"</strong> untuk menghubungkan data dengan hasil layanan lab di <strong>klinik Anda</strong>. Apabila hasil <strong>bukan</strong> dari klinik Anda, maka silahkan <strong>"Unggah Hasil Lab"</strong>.
            </Alert>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {[1, 2].map((i) => (
                <Card key={i} withBorder radius="md" p="md">
                  <Text fw={600} size="sm">Tes Darah Lengkap</Text>
                  <Text size="xs" c="dimmed" mb="md">25 September 2024</Text>
                  <Stack gap="xs">
                    <Button variant="outline" color="#02626b" size="sm" fullWidth onClick={() => openLabModal('lihat', i)}>Lihat Hasil Lab</Button>
                    <Button variant="outline" color="#02626b" size="sm" fullWidth onClick={() => openLabModal(i === 1 ? 'unggah' : 'hubungkan', i)}>
                      {i === 1 ? 'Unggah Hasil Lab' : 'Hubungkan Hasil Lab'}
                    </Button>
                  </Stack>
                </Card>
              ))}
            </div>
          </Stack>
        </Section>

        {/* ── DIAGNOSIS ─────────────────────────────────── */}
        <Section title="Diagnosis">
          <Stack gap="md">
            {linkedAlert}
            {Array.from({ length: diagnosisCount }, (_, i) => (
              <DiagnosisItem key={i} index={i + 1} />
            ))}
            <Button
              variant="outline"
              color="#02626b"
              size="sm"
              radius="md"
              fullWidth
              leftSection={<IconPlus size={16} />}
              onClick={() => setDiagnosisCount((c) => c + 1)}
            >
              Tambah Diagnosa
            </Button>
          </Stack>
        </Section>

        {/* ── TINDAKAN ──────────────────────────────────── */}
        <Section title="Tindakan">
          <Stack gap="md">
            {linkedAlert}
            <Select
              label="Tindakan / Prosedur"
              placeholder="Pilih Tindakan / Prosedur"
              data={['Pemeriksaan Nifas', 'Perawatan Luka', 'Konseling KB', 'Imunisasi Bayi', 'Lainnya']}
              value={tindakan}
              onChange={setTindakan}
              size="sm"
            />
          </Stack>
        </Section>

        {/* ── PROGNOSIS ─────────────────────────────────── */}
        <Section title="Prognosis">
          <Stack gap="md">
            {linkedAlert}
            <Select
              label="Prognosis"
              placeholder="Pilih Prognosis"
              data={['Baik', 'Sedang', 'Buruk', 'Tidak Dapat Ditentukan']}
              value={prognosis}
              onChange={setPrognosis}
              size="sm"
            />
          </Stack>
        </Section>

        {/* ── KONDISI SAAT MENINGGALKAN RS ──────────────── */}
        <Section title="Kondisi Saat Meninggalkan RS">
          <Select
            label="Kondisi Saat Meninggalkan RS"
            placeholder="Pilih Kondisi"
            data={['Pulang Sembuh', 'Pulang Paksa', 'Dirujuk', 'Meninggal']}
            value={kondisiKeluar}
            onChange={setKondisiKeluar}
            size="sm"
          />
        </Section>

        {/* ── CARA KELUAR DARI RS ───────────────────────── */}
        <Section title="Cara Keluar dari RS">
          <Stack gap="md">
            <Radio.Group value={caraKeluar} onChange={setCaraKeluar}>
              <Stack gap="sm">
                <Radio value="persetujuan-dokter" label="Pulang atas persetujuan dokter" color="#02626b" />
                <Radio value="permintaan-sendiri" label="Pulang atas permintaan sendiri" color="#02626b" />
                <Radio value="lain-lain" label="Lain-lain" color="#02626b" />
              </Stack>
            </Radio.Group>
            <Textarea
              label="Keterangan Tambahan"
              placeholder="Masukkan Tambahan"
              minRows={4}
              size="sm"
              value={keteranganTambahan}
              onChange={(e) => setKeteranganTambahan(e.target.value)}
            />
          </Stack>
        </Section>

      </Stack>

      {/* ── LAB MODAL ── */}
      <LabModal opened={labModal.opened} onClose={closeLabModal} type={labModal.type} />
    </Box>
  );
}