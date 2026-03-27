'use client';

import { useState } from 'react';
import {
    ActionIcon,
    Alert,
    Box,
    Button,
    Card,
    Group,
    Select,
    Stack,
    Text,
    Textarea,
    TextInput,
    Title,
} from '@mantine/core';
import {
    IconInfoCircle,
    IconChevronDown,
} from '@tabler/icons-react';

interface ResepDokterProps {
    consultationId: string;
}

// Dummy data untuk obat
const dummyObatList = [
    { value: 'Paracetamol 500mg', label: 'Paracetamol 500mg', stok: '500 tablet', produkFaskes: 'Ya', manufacture: 'Kimia Farma' },
    { value: 'Amoxicillin 500mg', label: 'Amoxicillin 500mg', stok: '300 kapsul', produkFaskes: 'Ya', manufacture: 'Indofarma' },
    { value: 'Omeprazole 20mg', label: 'Omeprazole 20mg', stok: '200 kapsul', produkFaskes: 'Tidak', manufacture: 'Kalbe Farma' },
    { value: 'Cetirizine 10mg', label: 'Cetirizine 10mg', stok: '150 tablet', produkFaskes: 'Ya', manufacture: 'Dexa Medica' },
    { value: 'Metformin 500mg', label: 'Metformin 500mg', stok: '400 tablet', produkFaskes: 'Ya', manufacture: 'Sanbe Farma' },
    { value: 'Captopril 25mg', label: 'Captopril 25mg', stok: '350 tablet', produkFaskes: 'Ya', manufacture: 'Kimia Farma' },
    { value: 'Simvastatin 20mg', label: 'Simvastatin 20mg', stok: '250 tablet', produkFaskes: 'Tidak', manufacture: 'Kalbe Farma' },
    { value: 'Amlodipine 5mg', label: 'Amlodipine 5mg', stok: '300 tablet', produkFaskes: 'Ya', manufacture: 'Dexa Medica' },
];

const dummySediaanList = [
    { value: 'Tablet', label: 'Tablet' },
    { value: 'Kapsul', label: 'Kapsul' },
    { value: 'Sirup', label: 'Sirup' },
    { value: 'Salep', label: 'Salep' },
    { value: 'Injeksi', label: 'Injeksi' },
    { value: 'Drops', label: 'Drops' },
];

const dummyFrekuensiWaktuList = [
    { value: 'Sebelum Makan', label: 'Sebelum Makan' },
    { value: 'Sesudah Makan', label: 'Sesudah Makan' },
    { value: 'Saat Makan', label: 'Saat Makan' },
    { value: 'Pagi Hari', label: 'Pagi Hari' },
    { value: 'Malam Hari', label: 'Malam Hari' },
    { value: 'Setiap 8 Jam', label: 'Setiap 8 Jam' },
    { value: 'Setiap 12 Jam', label: 'Setiap 12 Jam' },
];

// NEW: Dummy data Produk Lainnya
const dummyProdukLainnyaList = [
    { value: 'Masker Medis 3 Ply', label: 'Masker Medis 3 Ply', stok: '1000 box', harga: 50000 },
    { value: 'Hand Sanitizer 500ml', label: 'Hand Sanitizer 500ml', stok: '200 botol', harga: 35000 },
    { value: 'Alkohol 70% 1L', label: 'Alkohol 70% 1L', stok: '150 botol', harga: 25000 },
];

// NEW: Dummy data Paket
const dummyPaketList = [
    { value: 'Paket Medical Check Up Basic', label: 'Paket Medical Check Up Basic', harga: 500000 },
    { value: 'Paket Perawatan Gigi Lengkap', label: 'Paket Perawatan Gigi Lengkap', harga: 750000 },
    { value: 'Paket Scaling + Polishing', label: 'Paket Scaling + Polishing', harga: 300000 },
];

// NEW: Dummy data BMHP
const dummyBMHPList = [
    { value: 'Jarum Suntik 3ml', label: 'Jarum Suntik 3ml', stok: '500 pcs', harga: 2000 },
    { value: 'Kasa Steril 10x10', label: 'Kasa Steril 10x10', stok: '300 pack', harga: 5000 },
    { value: 'Sarung Tangan Latex', label: 'Sarung Tangan Latex', stok: '1000 pasang', harga: 3000 },
];

export default function ResepDokter({ consultationId: _consultationId }: ResepDokterProps) {
    // Expansion states
    const [obatNonRacikExpanded, setObatNonRacikExpanded] = useState(false);
    const [produkLainnyaExpanded, setProdukLainnyaExpanded] = useState(false);
    const [obatRacikExpanded, setObatRacikExpanded] = useState(false);
    const [paketExpanded, setPaketExpanded] = useState(false);
    const [bmhpExpanded, setBmhpExpanded] = useState(false);

    // List states dengan DUMMY DATA AWAL
    const [obatNonRacikList, setObatNonRacikList] = useState<any[]>([
        { namaObat: 'Paracetamol 500mg', stok: '500 tablet', produkFaskes: 'Ya', manufacture: 'Kimia Farma', jumlah: 10, sediaan: 'Tablet', frekuensi: 3, frekuensiWaktu: 'Sesudah Makan', sekaliMinum: 1 },
        { namaObat: 'Amoxicillin 500mg', stok: '300 kapsul', produkFaskes: 'Ya', manufacture: 'Indofarma', jumlah: 15, sediaan: 'Kapsul', frekuensi: 3, frekuensiWaktu: 'Sebelum Makan', sekaliMinum: 1 },
    ]);

    const [produkLainnyaList, setProdukLainnyaList] = useState<any[]>([
        { namaProduk: 'Masker Medis 3 Ply', stok: '1000 box', jumlah: 5, harga: 50000, total: 250000 },
        { namaProduk: 'Hand Sanitizer 500ml', stok: '200 botol', jumlah: 3, harga: 35000, total: 105000 },
    ]);

    const [obatRacikList, setObatRacikList] = useState<any[]>([
        { namaRacikan: 'Racikan Flu & Batuk', jumlah: 10, sediaan: 'Kapsul', frekuensi: 3, frekuensiWaktu: 'Sesudah Makan' },
        { namaRacikan: 'Racikan Sakit Kepala', jumlah: 8, sediaan: 'Tablet', frekuensi: 2, frekuensiWaktu: 'Pagi Hari' },
    ]);

    const [paketList, setPaketList] = useState<any[]>([
        { namaPaket: 'Paket Medical Check Up Basic', jumlah: 1, harga: 500000, total: 500000 },
        { namaPaket: 'Paket Scaling + Polishing', jumlah: 2, harga: 300000, total: 600000 },
    ]);

    const [bmhpList, setBmhpList] = useState<any[]>([
        { namaBMHP: 'Jarum Suntik 3ml', stok: '500 pcs', jumlah: 20, harga: 2000, total: 40000 },
        { namaBMHP: 'Kasa Steril 10x10', stok: '300 pack', jumlah: 10, harga: 5000, total: 50000 },
    ]);

    // NEW: Font size states - INDEPENDENT per section
    const [obatNonRacikFontSize, setObatNonRacikFontSize] = useState(14);
    const [produkLainnyaFontSize, setProdukLainnyaFontSize] = useState(14);
    const [obatRacikFontSize, setObatRacikFontSize] = useState(14);
    const [paketFontSize, setPaketFontSize] = useState(14);
    const [bmhpFontSize, setBmhpFontSize] = useState(14);

    // View mode states
    const [obatNonRacikViewMode, setObatNonRacikViewMode] = useState('Table View');
    const [produkLainnyaViewMode, setProdukLainnyaViewMode] = useState('Table View');
    const [obatRacikViewMode, setObatRacikViewMode] = useState('Table View');
    const [paketViewMode, setPaketViewMode] = useState('Table View');
    const [bmhpViewMode, setBmhpViewMode] = useState('Table View');

    return (
        <Stack gap="md">
            {/* Alert Info */}
            <Alert
                color="cyan"
                icon={<IconInfoCircle size={18} />}
                radius="md"
                styles={{
                    root: {
                        backgroundColor: '#e0f2fe',
                        borderColor: '#0ea5e9',
                    },
                }}
            >
                Tidak terdapat rekomendasi obat berdasarkan diagnosis dokter
            </Alert>

            {/* Obat Non-Racik */}
            <Box>
                <Box
                    onClick={() => setObatNonRacikExpanded(!obatNonRacikExpanded)}
                    style={{
                        border: '1px solid #dee2e6',
                        borderRadius: '8px',
                        padding: '16px',
                        cursor: 'pointer',
                        backgroundColor: 'white',
                        transition: 'all 0.2s',
                    }}
                >
                    <Group justify="space-between" align="center">
                        <Text fw={600} size="sm">
                            Obat Non-Racik
                        </Text>
                        <IconChevronDown
                            size={16}
                            style={{
                                transform: obatNonRacikExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                                transition: 'transform 0.2s',
                            }}
                        />
                    </Group>
                </Box>

                {obatNonRacikExpanded && (
                    <Box mt="md">
                        <Group justify="flex-end" mb="md" gap="xs">
                            {/* CONDITIONAL: A+/A- hanya tampil di Table View */}
                            {obatNonRacikViewMode === 'Table View' && (
                                <>
                                    <ActionIcon
                                        variant="subtle"
                                        size="lg"
                                        onClick={() => setObatNonRacikFontSize(Math.max(10, obatNonRacikFontSize - 2))}
                                    >
                                        <Text size="sm" fw={500}>A-</Text>
                                    </ActionIcon>
                                    <ActionIcon
                                        variant="subtle"
                                        size="lg"
                                        onClick={() => setObatNonRacikFontSize(Math.min(20, obatNonRacikFontSize + 2))}
                                    >
                                        <Text size="sm" fw={500}>A+</Text>
                                    </ActionIcon>
                                </>
                            )}
                            <Select
                                value={obatNonRacikViewMode}
                                onChange={(value) => setObatNonRacikViewMode(value || 'Table View')}
                                data={['Table View', 'Card View']}
                                size="sm"
                                rightSection={<IconChevronDown size={14} />}
                                style={{ minWidth: 150 }}
                            />
                        </Group>

                        {obatNonRacikViewMode === 'Table View' ? (
                            <Box style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: `${obatNonRacikFontSize}px` }}>
                                    <thead>
                                        <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Nama Obat *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Stok</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Produk Faskes</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Manufacture</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Jumlah *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Sediaan *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Frekuensi *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Frekuensi Waktu *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Sekali Minum *</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {obatNonRacikList.map((item, index) => (
                                            <tr key={index} style={{ borderBottom: '1px solid #e9ecef', backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa' }}>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Select
                                                        placeholder="-"
                                                        value={item.namaObat || null}
                                                        onChange={(value) => {
                                                            const newList = [...obatNonRacikList];
                                                            const selectedObat = dummyObatList.find(obat => obat.value === value);
                                                            if (selectedObat) {
                                                                newList[index] = {
                                                                    ...newList[index],
                                                                    namaObat: selectedObat.value,
                                                                    stok: selectedObat.stok,
                                                                    produkFaskes: selectedObat.produkFaskes,
                                                                    manufacture: selectedObat.manufacture,
                                                                };
                                                                setObatNonRacikList(newList);
                                                            }
                                                        }}
                                                        data={dummyObatList}
                                                        size="xs"
                                                        style={{ minWidth: 200 }}
                                                        searchable
                                                    />
                                                </td>
                                                <td style={{ padding: '12px 16px', color: '#495057' }}>{item.stok || '-'}</td>
                                                <td style={{ padding: '12px 16px', color: '#495057' }}>{item.produkFaskes || '-'}</td>
                                                <td style={{ padding: '12px 16px', color: '#495057' }}>{item.manufacture || '-'}</td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Group gap="xs" wrap="nowrap">
                                                        <ActionIcon
                                                            size="sm"
                                                            variant="default"
                                                            onClick={() => {
                                                                const newList = [...obatNonRacikList];
                                                                newList[index].jumlah = Math.max(1, (newList[index].jumlah || 1) - 1);
                                                                setObatNonRacikList(newList);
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
                                                                const newList = [...obatNonRacikList];
                                                                newList[index].jumlah = (newList[index].jumlah || 1) + 1;
                                                                setObatNonRacikList(newList);
                                                            }}
                                                        >
                                                            +
                                                        </ActionIcon>
                                                    </Group>
                                                </td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Select
                                                        placeholder=""
                                                        value={item.sediaan || null}
                                                        onChange={(value) => {
                                                            const newList = [...obatNonRacikList];
                                                            newList[index].sediaan = value;
                                                            setObatNonRacikList(newList);
                                                        }}
                                                        data={dummySediaanList}
                                                        size="xs"
                                                        style={{ minWidth: 120 }}
                                                    />
                                                </td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Group gap="xs" wrap="nowrap">
                                                        <ActionIcon
                                                            size="sm"
                                                            variant="default"
                                                            onClick={() => {
                                                                const newList = [...obatNonRacikList];
                                                                newList[index].frekuensi = Math.max(1, (newList[index].frekuensi || 1) - 1);
                                                                setObatNonRacikList(newList);
                                                            }}
                                                        >
                                                            −
                                                        </ActionIcon>
                                                        <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>
                                                            {item.frekuensi || 1}
                                                        </Text>
                                                        <ActionIcon
                                                            size="sm"
                                                            variant="default"
                                                            onClick={() => {
                                                                const newList = [...obatNonRacikList];
                                                                newList[index].frekuensi = (newList[index].frekuensi || 1) + 1;
                                                                setObatNonRacikList(newList);
                                                            }}
                                                        >
                                                            +
                                                        </ActionIcon>
                                                    </Group>
                                                </td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Select
                                                        placeholder=""
                                                        value={item.frekuensiWaktu || null}
                                                        onChange={(value) => {
                                                            const newList = [...obatNonRacikList];
                                                            newList[index].frekuensiWaktu = value;
                                                            setObatNonRacikList(newList);
                                                        }}
                                                        data={dummyFrekuensiWaktuList}
                                                        size="xs"
                                                        style={{ minWidth: 120 }}
                                                    />
                                                </td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Group gap="xs" wrap="nowrap">
                                                        <ActionIcon
                                                            size="sm"
                                                            variant="default"
                                                            onClick={() => {
                                                                const newList = [...obatNonRacikList];
                                                                newList[index].sekaliMinum = Math.max(1, (newList[index].sekaliMinum || 1) - 1);
                                                                setObatNonRacikList(newList);
                                                            }}
                                                        >
                                                            −
                                                        </ActionIcon>
                                                        <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>
                                                            {item.sekaliMinum || 1}
                                                        </Text>
                                                        <ActionIcon
                                                            size="sm"
                                                            variant="default"
                                                            onClick={() => {
                                                                const newList = [...obatNonRacikList];
                                                                newList[index].sekaliMinum = (newList[index].sekaliMinum || 1) + 1;
                                                                setObatNonRacikList(newList);
                                                            }}
                                                        >
                                                            +
                                                        </ActionIcon>
                                                    </Group>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </Box>
                        ) : (
                            /* Card View */
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '16px' }}>
                                {obatNonRacikList.map((item, index) => (
                                    <Card key={index} withBorder radius="md" p="md">
                                        <Stack gap="xs">
                                            <div>
                                                <Text size="xs" c="dimmed">Nama Obat</Text>
                                                <Text size="sm" fw={600}>{item.namaObat || '-'}</Text>
                                            </div>
                                            <Group grow>
                                                <div><Text size="xs" c="dimmed">Stok</Text><Text size="sm">{item.stok || '-'}</Text></div>
                                                <div><Text size="xs" c="dimmed">Produk Faskes</Text><Text size="sm">{item.produkFaskes || '-'}</Text></div>
                                            </Group>
                                            <div><Text size="xs" c="dimmed">Manufacture</Text><Text size="sm">{item.manufacture || '-'}</Text></div>
                                            <Group grow>
                                                <div>
                                                    <Text size="xs" c="dimmed">Jumlah</Text>
                                                    <Text size="sm" fw={500}>{item.jumlah || 1}</Text>
                                                </div>
                                                <div><Text size="xs" c="dimmed">Sediaan</Text><Text size="sm">{item.sediaan || '-'}</Text></div>
                                            </Group>
                                            <Group grow>
                                                <div>
                                                    <Text size="xs" c="dimmed">Frekuensi</Text>
                                                    <Text size="sm" fw={500}>{item.frekuensi || 1}x</Text>
                                                </div>
                                                <div><Text size="xs" c="dimmed">Frekuensi Waktu</Text><Text size="sm">{item.frekuensiWaktu || '-'}</Text></div>
                                            </Group>
                                            <div>
                                                <Text size="xs" c="dimmed">Sekali Minum</Text>
                                                <Text size="sm" fw={500}>{item.sekaliMinum || 1}</Text>
                                            </div>
                                        </Stack>
                                    </Card>
                                ))}
                            </div>
                        )}

                        <Group gap="md" mt="md">
                            <Button
                                variant="filled"
                                color="#02626b"
                                size="sm"
                                onClick={() => setObatNonRacikList([...obatNonRacikList, {
                                    jumlah: 1,
                                    frekuensi: 1,
                                    sekaliMinum: 1
                                }])}
                            >
                                Tambah
                            </Button>
                            <Button variant="filled" color="red" size="sm" onClick={() => setObatNonRacikList([])}>
                                Batal
                            </Button>
                        </Group>
                    </Box>
                )}
            </Box>

            {/* Produk Lainnya */}
            <Box>
                <Box
                    onClick={() => setProdukLainnyaExpanded(!produkLainnyaExpanded)}
                    style={{
                        border: '1px solid #dee2e6',
                        borderRadius: '8px',
                        padding: '16px',
                        cursor: 'pointer',
                        backgroundColor: 'white',
                        transition: 'all 0.2s',
                    }}
                >
                    <Group justify="space-between" align="center">
                        <Text fw={600} size="sm">Produk Lainnya</Text>
                        <IconChevronDown size={16} style={{ transform: produkLainnyaExpanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
                    </Group>
                </Box>

                {produkLainnyaExpanded && (
                    <Box mt="md">
                        <Group justify="flex-end" mb="md" gap="xs">
                            {produkLainnyaViewMode === 'Table View' && (
                                <>
                                    <ActionIcon variant="subtle" size="lg" onClick={() => setProdukLainnyaFontSize(Math.max(10, produkLainnyaFontSize - 2))}>
                                        <Text size="sm" fw={500}>A-</Text>
                                    </ActionIcon>
                                    <ActionIcon variant="subtle" size="lg" onClick={() => setProdukLainnyaFontSize(Math.min(20, produkLainnyaFontSize + 2))}>
                                        <Text size="sm" fw={500}>A+</Text>
                                    </ActionIcon>
                                </>
                            )}
                            <Select value={produkLainnyaViewMode} onChange={(value) => setProdukLainnyaViewMode(value || 'Table View')} data={['Table View', 'Card View']} size="sm" rightSection={<IconChevronDown size={14} />} style={{ minWidth: 150 }} />
                        </Group>

                        {produkLainnyaViewMode === 'Table View' ? (
                            <Box style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: `${produkLainnyaFontSize}px` }}>
                                    <thead>
                                        <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Nama Produk *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Stok</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Jumlah *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Harga</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {produkLainnyaList.map((item, index) => (
                                            <tr key={index} style={{ borderBottom: '1px solid #e9ecef', backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa' }}>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Select
                                                        placeholder="-"
                                                        value={item.namaProduk || null}
                                                        onChange={(value) => {
                                                            const newList = [...produkLainnyaList];
                                                            const selectedProduk = dummyProdukLainnyaList.find(p => p.value === value);
                                                            if (selectedProduk) {
                                                                newList[index] = {
                                                                    ...newList[index],
                                                                    namaProduk: selectedProduk.value,
                                                                    stok: selectedProduk.stok,
                                                                    harga: selectedProduk.harga,
                                                                    total: (newList[index].jumlah || 1) * selectedProduk.harga,
                                                                };
                                                                setProdukLainnyaList(newList);
                                                            }
                                                        }}
                                                        data={dummyProdukLainnyaList}
                                                        size="xs"
                                                        style={{ minWidth: 200 }}
                                                        searchable
                                                    />
                                                </td>
                                                <td style={{ padding: '12px 16px', color: '#495057' }}>{item.stok || '-'}</td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Group gap="xs" wrap="nowrap">
                                                        <ActionIcon
                                                            size="sm"
                                                            variant="default"
                                                            onClick={() => {
                                                                const newList = [...produkLainnyaList];
                                                                newList[index].jumlah = Math.max(1, (newList[index].jumlah || 1) - 1);
                                                                newList[index].total = newList[index].jumlah * (newList[index].harga || 0);
                                                                setProdukLainnyaList(newList);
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
                                                                const newList = [...produkLainnyaList];
                                                                newList[index].jumlah = (newList[index].jumlah || 1) + 1;
                                                                newList[index].total = newList[index].jumlah * (newList[index].harga || 0);
                                                                setProdukLainnyaList(newList);
                                                            }}
                                                        >
                                                            +
                                                        </ActionIcon>
                                                    </Group>
                                                </td>
                                                <td style={{ padding: '12px 16px', color: '#495057' }}>Rp{(item.harga || 0).toLocaleString('id-ID')}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </Box>
                        ) : (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
                                {produkLainnyaList.map((item, index) => (
                                    <Card key={index} withBorder radius="md" p="md">
                                        <Stack gap="xs">
                                            <div><Text size="xs" c="dimmed">Nama Produk</Text><Text size="sm" fw={600}>{item.namaProduk || '-'}</Text></div>
                                            <div><Text size="xs" c="dimmed">Stok</Text><Text size="sm">{item.stok || '-'}</Text></div>
                                            <div><Text size="xs" c="dimmed">Jumlah</Text><Text size="sm" fw={500}>{item.jumlah || 1}</Text></div>
                                            <div><Text size="xs" c="dimmed">Harga</Text><Text size="sm" fw={600}>Rp{(item.harga || 0).toLocaleString('id-ID')}</Text></div>
                                        </Stack>
                                    </Card>
                                ))}
                            </div>
                        )}

                        <Group gap="md" mt="md">
                            <Button variant="filled" color="#02626b" size="sm" onClick={() => setProdukLainnyaList([...produkLainnyaList, { jumlah: 1 }])}>Tambah</Button>
                            <Button variant="filled" color="red" size="sm" onClick={() => setProdukLainnyaList([])}>Batal</Button>
                        </Group>
                    </Box>
                )}
            </Box>

            {/* Obat Racik */}
            <Box>
                <Box
                    onClick={() => setObatRacikExpanded(!obatRacikExpanded)}
                    style={{
                        border: '1px solid #dee2e6',
                        borderRadius: '8px',
                        padding: '16px',
                        cursor: 'pointer',
                        backgroundColor: 'white',
                        transition: 'all 0.2s',
                    }}
                >
                    <Group justify="space-between" align="center">
                        <Text fw={600} size="sm">Obat Racik</Text>
                        <IconChevronDown size={16} style={{ transform: obatRacikExpanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
                    </Group>
                </Box>

                {obatRacikExpanded && (
                    <Box mt="md">
                        <Group justify="flex-end" mb="md" gap="xs">
                            {obatRacikViewMode === 'Table View' && (
                                <>
                                    <ActionIcon variant="subtle" size="lg" onClick={() => setObatRacikFontSize(Math.max(10, obatRacikFontSize - 2))}>
                                        <Text size="sm" fw={500}>A-</Text>
                                    </ActionIcon>
                                    <ActionIcon variant="subtle" size="lg" onClick={() => setObatRacikFontSize(Math.min(20, obatRacikFontSize + 2))}>
                                        <Text size="sm" fw={500}>A+</Text>
                                    </ActionIcon>
                                </>
                            )}
                            <Select value={obatRacikViewMode} onChange={(value) => setObatRacikViewMode(value || 'Table View')} data={['Table View', 'Card View']} size="sm" rightSection={<IconChevronDown size={14} />} style={{ minWidth: 150 }} />
                        </Group>

                        {obatRacikViewMode === 'Table View' ? (
                            <Box style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: `${obatRacikFontSize}px` }}>
                                    <thead>
                                        <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Nama Racikan *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Jumlah *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Sediaan *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Frekuensi *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Frekuensi Waktu *</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {obatRacikList.map((item, index) => (
                                            <tr key={index} style={{ borderBottom: '1px solid #e9ecef', backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa' }}>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <TextInput
                                                        placeholder="Nama racikan"
                                                        size="xs"
                                                        style={{ minWidth: 150 }}
                                                        value={item.namaRacikan || ''}
                                                        onChange={(e) => {
                                                            const newList = [...obatRacikList];
                                                            newList[index].namaRacikan = e.target.value;
                                                            setObatRacikList(newList);
                                                        }}
                                                    />
                                                </td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Group gap="xs" wrap="nowrap">
                                                        <ActionIcon
                                                            size="sm"
                                                            variant="default"
                                                            onClick={() => {
                                                                const newList = [...obatRacikList];
                                                                newList[index].jumlah = Math.max(1, (newList[index].jumlah || 1) - 1);
                                                                setObatRacikList(newList);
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
                                                                const newList = [...obatRacikList];
                                                                newList[index].jumlah = (newList[index].jumlah || 1) + 1;
                                                                setObatRacikList(newList);
                                                            }}
                                                        >
                                                            +
                                                        </ActionIcon>
                                                    </Group>
                                                </td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Select
                                                        placeholder=""
                                                        value={item.sediaan || null}
                                                        onChange={(value) => {
                                                            const newList = [...obatRacikList];
                                                            newList[index].sediaan = value;
                                                            setObatRacikList(newList);
                                                        }}
                                                        data={dummySediaanList}
                                                        size="xs"
                                                        style={{ minWidth: 120 }}
                                                    />
                                                </td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Group gap="xs" wrap="nowrap">
                                                        <ActionIcon
                                                            size="sm"
                                                            variant="default"
                                                            onClick={() => {
                                                                const newList = [...obatRacikList];
                                                                newList[index].frekuensi = Math.max(1, (newList[index].frekuensi || 1) - 1);
                                                                setObatRacikList(newList);
                                                            }}
                                                        >
                                                            −
                                                        </ActionIcon>
                                                        <Text size="sm" style={{ minWidth: 30, textAlign: 'center' }}>
                                                            {item.frekuensi || 1}
                                                        </Text>
                                                        <ActionIcon
                                                            size="sm"
                                                            variant="default"
                                                            onClick={() => {
                                                                const newList = [...obatRacikList];
                                                                newList[index].frekuensi = (newList[index].frekuensi || 1) + 1;
                                                                setObatRacikList(newList);
                                                            }}
                                                        >
                                                            +
                                                        </ActionIcon>
                                                    </Group>
                                                </td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Select
                                                        placeholder=""
                                                        value={item.frekuensiWaktu || null}
                                                        onChange={(value) => {
                                                            const newList = [...obatRacikList];
                                                            newList[index].frekuensiWaktu = value;
                                                            setObatRacikList(newList);
                                                        }}
                                                        data={dummyFrekuensiWaktuList}
                                                        size="xs"
                                                        style={{ minWidth: 120 }}
                                                    />
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </Box>
                        ) : (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
                                {obatRacikList.map((item, index) => (
                                    <Card key={index} withBorder radius="md" p="md">
                                        <Stack gap="xs">
                                            <div><Text size="xs" c="dimmed">Nama Racikan</Text><Text size="sm" fw={600}>{item.namaRacikan || '-'}</Text></div>
                                            <div><Text size="xs" c="dimmed">Jumlah</Text><Text size="sm" fw={500}>{item.jumlah || 1}</Text></div>
                                            <div><Text size="xs" c="dimmed">Sediaan</Text><Text size="sm">{item.sediaan || '-'}</Text></div>
                                            <div><Text size="xs" c="dimmed">Frekuensi</Text><Text size="sm" fw={500}>{item.frekuensi || 1}x</Text></div>
                                            <div><Text size="xs" c="dimmed">Frekuensi Waktu</Text><Text size="sm">{item.frekuensiWaktu || '-'}</Text></div>
                                        </Stack>
                                    </Card>
                                ))}
                            </div>
                        )}

                        <Group gap="md" mt="md">
                            <Button variant="filled" color="#02626b" size="sm" onClick={() => setObatRacikList([...obatRacikList, { jumlah: 1, frekuensi: 1 }])}>Tambah</Button>
                            <Button variant="filled" color="red" size="sm" onClick={() => setObatRacikList([])}>Batal</Button>
                        </Group>
                    </Box>
                )}
            </Box>

            {/* Paket */}
            <Box>
                <Box
                    onClick={() => setPaketExpanded(!paketExpanded)}
                    style={{
                        border: '1px solid #dee2e6',
                        borderRadius: '8px',
                        padding: '16px',
                        cursor: 'pointer',
                        backgroundColor: 'white',
                        transition: 'all 0.2s',
                    }}
                >
                    <Group justify="space-between" align="center">
                        <Text fw={600} size="sm">Paket</Text>
                        <IconChevronDown size={16} style={{ transform: paketExpanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
                    </Group>
                </Box>

                {paketExpanded && (
                    <Box mt="md">
                        <Group justify="flex-end" mb="md" gap="xs">
                            {paketViewMode === 'Table View' && (
                                <>
                                    <ActionIcon variant="subtle" size="lg" onClick={() => setPaketFontSize(Math.max(10, paketFontSize - 2))}>
                                        <Text size="sm" fw={500}>A-</Text>
                                    </ActionIcon>
                                    <ActionIcon variant="subtle" size="lg" onClick={() => setPaketFontSize(Math.min(20, paketFontSize + 2))}>
                                        <Text size="sm" fw={500}>A+</Text>
                                    </ActionIcon>
                                </>
                            )}
                            <Select value={paketViewMode} onChange={(value) => setPaketViewMode(value || 'Table View')} data={['Table View', 'Card View']} size="sm" rightSection={<IconChevronDown size={14} />} style={{ minWidth: 150 }} />
                        </Group>

                        {paketViewMode === 'Table View' ? (
                            <Box style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: `${paketFontSize}px` }}>
                                    <thead>
                                        <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Nama Paket *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Jumlah *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Harga</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Total</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {paketList.map((item, index) => (
                                            <tr key={index} style={{ borderBottom: '1px solid #e9ecef', backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa' }}>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Select
                                                        placeholder="-"
                                                        value={item.namaPaket || null}
                                                        onChange={(value) => {
                                                            const newList = [...paketList];
                                                            const selectedPaket = dummyPaketList.find(p => p.value === value);
                                                            if (selectedPaket) {
                                                                newList[index] = {
                                                                    ...newList[index],
                                                                    namaPaket: selectedPaket.value,
                                                                    harga: selectedPaket.harga,
                                                                    total: (newList[index].jumlah || 1) * selectedPaket.harga,
                                                                };
                                                                setPaketList(newList);
                                                            }
                                                        }}
                                                        data={dummyPaketList}
                                                        size="xs"
                                                        style={{ minWidth: 200 }}
                                                        searchable
                                                    />
                                                </td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Group gap="xs" wrap="nowrap">
                                                        <ActionIcon
                                                            size="sm"
                                                            variant="default"
                                                            onClick={() => {
                                                                const newList = [...paketList];
                                                                newList[index].jumlah = Math.max(1, (newList[index].jumlah || 1) - 1);
                                                                newList[index].total = newList[index].jumlah * (newList[index].harga || 0);
                                                                setPaketList(newList);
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
                                                                const newList = [...paketList];
                                                                newList[index].jumlah = (newList[index].jumlah || 1) + 1;
                                                                newList[index].total = newList[index].jumlah * (newList[index].harga || 0);
                                                                setPaketList(newList);
                                                            }}
                                                        >
                                                            +
                                                        </ActionIcon>
                                                    </Group>
                                                </td>
                                                <td style={{ padding: '12px 16px', color: '#495057' }}>Rp{(item.harga || 0).toLocaleString('id-ID')}</td>
                                                <td style={{ padding: '12px 16px', color: '#495057', fontWeight: 600 }}>Rp{(item.total || 0).toLocaleString('id-ID')}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </Box>
                        ) : (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
                                {paketList.map((item, index) => (
                                    <Card key={index} withBorder radius="md" p="md">
                                        <Stack gap="xs">
                                            <div><Text size="xs" c="dimmed">Nama Paket</Text><Text size="sm" fw={600}>{item.namaPaket || '-'}</Text></div>
                                            <div><Text size="xs" c="dimmed">Jumlah</Text><Text size="sm" fw={500}>{item.jumlah || 1}</Text></div>
                                            <Group justify="space-between">
                                                <div><Text size="xs" c="dimmed">Harga</Text><Text size="sm">Rp{(item.harga || 0).toLocaleString('id-ID')}</Text></div>
                                                <div><Text size="xs" c="dimmed">Total</Text><Text size="sm" fw={600}>Rp{(item.total || 0).toLocaleString('id-ID')}</Text></div>
                                            </Group>
                                        </Stack>
                                    </Card>
                                ))}
                            </div>
                        )}

                        <Group gap="md" mt="md">
                            <Button variant="filled" color="#02626b" size="sm" onClick={() => setPaketList([...paketList, { jumlah: 1 }])}>Tambah</Button>
                            <Button variant="filled" color="red" size="sm" onClick={() => setPaketList([])}>Batal</Button>
                        </Group>
                    </Box>
                )}
            </Box>

            {/* Barang Medis Habis Pakai (BMHP) */}
            <Box>
                <Box
                    onClick={() => setBmhpExpanded(!bmhpExpanded)}
                    style={{
                        border: '1px solid #dee2e6',
                        borderRadius: '8px',
                        padding: '16px',
                        cursor: 'pointer',
                        backgroundColor: 'white',
                        transition: 'all 0.2s',
                    }}
                >
                    <Group justify="space-between" align="center">
                        <Text fw={600} size="sm">Barang Medis Habis Pakai (BMHP)</Text>
                        <IconChevronDown size={16} style={{ transform: bmhpExpanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
                    </Group>
                </Box>

                {bmhpExpanded && (
                    <Box mt="md">
                        <Group justify="flex-end" mb="md" gap="xs">
                            {bmhpViewMode === 'Table View' && (
                                <>
                                    <ActionIcon variant="subtle" size="lg" onClick={() => setBmhpFontSize(Math.max(10, bmhpFontSize - 2))}>
                                        <Text size="sm" fw={500}>A-</Text>
                                    </ActionIcon>
                                    <ActionIcon variant="subtle" size="lg" onClick={() => setBmhpFontSize(Math.min(20, bmhpFontSize + 2))}>
                                        <Text size="sm" fw={500}>A+</Text>
                                    </ActionIcon>
                                </>
                            )}
                            <Select value={bmhpViewMode} onChange={(value) => setBmhpViewMode(value || 'Table View')} data={['Table View', 'Card View']} size="sm" rightSection={<IconChevronDown size={14} />} style={{ minWidth: 150 }} />
                        </Group>

                        {bmhpViewMode === 'Table View' ? (
                            <Box style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: `${bmhpFontSize}px` }}>
                                    <thead>
                                        <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Nama BMHP *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Stok</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Jumlah *</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Harga</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#495057' }}>Total</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {bmhpList.map((item, index) => (
                                            <tr key={index} style={{ borderBottom: '1px solid #e9ecef', backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa' }}>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Select
                                                        placeholder="-"
                                                        value={item.namaBMHP || null}
                                                        onChange={(value) => {
                                                            const newList = [...bmhpList];
                                                            const selectedBMHP = dummyBMHPList.find(b => b.value === value);
                                                            if (selectedBMHP) {
                                                                newList[index] = {
                                                                    ...newList[index],
                                                                    namaBMHP: selectedBMHP.value,
                                                                    stok: selectedBMHP.stok,
                                                                    harga: selectedBMHP.harga,
                                                                    total: (newList[index].jumlah || 1) * selectedBMHP.harga,
                                                                };
                                                                setBmhpList(newList);
                                                            }
                                                        }}
                                                        data={dummyBMHPList}
                                                        size="xs"
                                                        style={{ minWidth: 200 }}
                                                        searchable
                                                    />
                                                </td>
                                                <td style={{ padding: '12px 16px', color: '#495057' }}>{item.stok || '-'}</td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Group gap="xs" wrap="nowrap">
                                                        <ActionIcon
                                                            size="sm"
                                                            variant="default"
                                                            onClick={() => {
                                                                const newList = [...bmhpList];
                                                                newList[index].jumlah = Math.max(1, (newList[index].jumlah || 1) - 1);
                                                                newList[index].total = newList[index].jumlah * (newList[index].harga || 0);
                                                                setBmhpList(newList);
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
                                                                const newList = [...bmhpList];
                                                                newList[index].jumlah = (newList[index].jumlah || 1) + 1;
                                                                newList[index].total = newList[index].jumlah * (newList[index].harga || 0);
                                                                setBmhpList(newList);
                                                            }}
                                                        >
                                                            +
                                                        </ActionIcon>
                                                    </Group>
                                                </td>
                                                <td style={{ padding: '12px 16px', color: '#495057' }}>Rp{(item.harga || 0).toLocaleString('id-ID')}</td>
                                                <td style={{ padding: '12px 16px', color: '#495057', fontWeight: 600 }}>Rp{(item.total || 0).toLocaleString('id-ID')}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </Box>
                        ) : (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
                                {bmhpList.map((item, index) => (
                                    <Card key={index} withBorder radius="md" p="md">
                                        <Stack gap="xs">
                                            <div><Text size="xs" c="dimmed">Nama BMHP</Text><Text size="sm" fw={600}>{item.namaBMHP || '-'}</Text></div>
                                            <div><Text size="xs" c="dimmed">Stok</Text><Text size="sm">{item.stok || '-'}</Text></div>
                                            <div><Text size="xs" c="dimmed">Jumlah</Text><Text size="sm" fw={500}>{item.jumlah || 1}</Text></div>
                                            <Group justify="space-between">
                                                <div><Text size="xs" c="dimmed">Harga</Text><Text size="sm">Rp{(item.harga || 0).toLocaleString('id-ID')}</Text></div>
                                                <div><Text size="xs" c="dimmed">Total</Text><Text size="sm" fw={600}>Rp{(item.total || 0).toLocaleString('id-ID')}</Text></div>
                                            </Group>
                                        </Stack>
                                    </Card>
                                ))}
                            </div>
                        )}

                        <Group gap="md" mt="md">
                            <Button variant="filled" color="#02626b" size="sm" onClick={() => setBmhpList([...bmhpList, { jumlah: 1 }])}>Tambah</Button>
                            <Button variant="filled" color="red" size="sm" onClick={() => setBmhpList([])}>Batal</Button>
                        </Group>
                    </Box>
                )}
            </Box>

            {/* Catatan Dokter */}
            <div>
                <Title order={5} mb="sm">Catatan Dokter</Title>
                <Textarea placeholder="Tulis catatan dokter di sini..." minRows={3} autosize />
            </div>
        </Stack>
    );
}