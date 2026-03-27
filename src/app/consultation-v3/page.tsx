'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import {
    ActionIcon,
    Badge,
    Box,
    Button,
    Container,
    Group,
    Menu,
    NumberInput,
    Stack,
    Tabs,
    Text,
    Title,
    Select,
} from '@mantine/core';
import {
    IconMenu2,
    IconChevronDown,
    IconUsers,
    IconDotsVertical,
    IconEye,
    IconPlayerPlay,
    IconChevronLeft,
    IconChevronRight,
} from '@tabler/icons-react';
import MainSidebar from './_components/shared/MainSidebar';
import TopHeader from './_components/shared/TopHeader';
import QueueCard from './_components/antrean/QueueCard';
import QueueFilters, { FilterValues } from './_components/antrean/QueueFilters';

// ── Table Row Menu ───────────────────────────────────────────────────────────
function TableRowMenu({ queueNumber }: { queueNumber: string }) {
    const router = useRouter();
    return (
        <Menu shadow="md" width={180}>
            <Menu.Target>
                <ActionIcon variant="subtle" size="sm" c="#212529">
                    <IconDotsVertical size={16} />
                </ActionIcon>
            </Menu.Target>
            <Menu.Dropdown>
                <Menu.Item
                    leftSection={<IconEye size={16} />}
                    onClick={() => router.push(`/consultation-v3/pengisian/${queueNumber}`)}
                >
                    Lihat Detail
                </Menu.Item>
                <Menu.Item
                    leftSection={<IconPlayerPlay size={16} />}
                    onClick={() => router.push(`/consultation-v3/pengisian/${queueNumber}`)}
                >
                    Mulai Konsultasi
                </Menu.Item>
            </Menu.Dropdown>
        </Menu>
    );
}

// ── Page Button ──────────────────────────────────────────────────────────────
function PageBtn({ label, active, disabled, onClick }: { label: React.ReactNode; active?: boolean; disabled?: boolean; onClick: () => void }) {
    return (
        <Box
            onClick={disabled ? undefined : onClick}
            style={{
                width: 32, height: 32,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: 6, fontSize: 13,
                fontWeight: active ? 600 : 400,
                color: active ? 'white' : disabled ? '#ced4da' : '#495057',
                backgroundColor: active ? '#02626b' : 'white',
                border: active ? '1px solid #02626b' : '1px solid #dee2e6',
                cursor: disabled ? 'default' : 'pointer',
                transition: 'all 0.15s',
            }}
            onMouseEnter={(e) => { if (!active && !disabled) { e.currentTarget.style.backgroundColor = '#f1f3f5'; } }}
            onMouseLeave={(e) => { if (!active && !disabled) { e.currentTarget.style.backgroundColor = 'white'; } }}
        >
            {label}
        </Box>
    );
}

export default function AntreanPage() {
    const router = useRouter();
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [activeTab, setActiveTab] = useState('saat-ini');
    const [selectedUnit, setSelectedUnit] = useState('Unit Pelayanan 1');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDoctor, setSelectedDoctor] = useState('Semua');
    const [viewMode, setViewMode] = useState<'card' | 'table'>('card');
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [activeFilters, setActiveFilters] = useState<FilterValues>({
        jenisAntrean: 'Semua',
        status: 'Semua',
        jenisLayanan: null,
        waktuMulai: '00:00',
        waktuSelesai: '00:00',
        pembayaran: 'Semua',
    });

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(5);

    const queueDataCurrent = [
        { queueNumber: 'B001', name: 'Cahyadi Andika Halim', doctor: 'dr. Nurrul Izzah Riani', service: 'Konsultasi Tatap Muka', date: '10 Oktober 2025', location: 'Ruang 201', payment: 'Pribadi', status: 'Prioritas', statusColor: 'red', secondaryStatus: 'Berlangsung', secondaryStatusColor: 'orange' },
        { queueNumber: 'B002', name: 'Cahyadi Andika Halim', doctor: 'dr. Nurrul Izzah Riani', service: 'Konsultasi Tatap Muka', date: '10 Oktober 2025', location: 'Ruang 201', payment: 'Pribadi', status: 'ICD', statusColor: 'blue', secondaryStatus: 'Dipanggil', secondaryStatusColor: 'cyan' },
        { queueNumber: 'A001', name: 'Siti Aminah', doctor: 'dr. Rowena', service: 'Telemedicine', date: '10 Oktober 2025', location: 'Wa.me/6281234567...', payment: 'BPJS', status: 'Dijadwalkan', statusColor: 'orange', secondaryStatus: 'Menunggu', secondaryStatusColor: 'yellow' },
        { queueNumber: 'C002', name: 'Budi Santoso', doctor: 'dr. Rowena', service: 'Konsultasi Tatap Muka', date: '10 Oktober 2025', location: 'Ruang 202', payment: 'Asuransi', status: 'Umum', statusColor: 'blue', secondaryStatus: 'Dijadwalkan', secondaryStatusColor: 'orange' },
        { queueNumber: 'C003', name: 'Dewi Lestari', doctor: 'dr. Eka Ananda', service: 'Radiologi Thorax', date: '10 Oktober 2025', location: 'Ruang 201', payment: 'Pribadi', status: 'Umum', statusColor: 'blue', secondaryStatus: 'Dijadwalkan', secondaryStatusColor: 'orange' },
        { queueNumber: 'D001', name: 'Ahmad Yani', doctor: 'dr. Eka Ananda', service: 'Konsultasi Persalinan', date: '10 Oktober 2025', location: 'Ruang 201', payment: 'BPJS', status: 'Umum', statusColor: 'blue', secondaryStatus: 'Dijadwalkan', secondaryStatusColor: 'orange' },
        { queueNumber: 'E002', name: 'Rina Kartika', doctor: 'dr. Nurrul Izzah Riani', service: 'Konsultasi Tatap Muka', date: '10 Oktober 2025', location: 'Ruang 201', payment: 'BPJS', status: 'Umum', statusColor: 'blue', secondaryStatus: 'Menunggu', secondaryStatusColor: 'yellow' },
        { queueNumber: 'F001', name: 'Hendra Gunawan', doctor: 'dr. Rowena', service: 'Konsultasi Tatap Muka', date: '10 Oktober 2025', location: 'Ruang 202', payment: 'Pribadi', status: 'Prioritas', statusColor: 'red', secondaryStatus: 'Dipanggil', secondaryStatusColor: 'cyan' },
        { queueNumber: 'F002', name: 'Sari Indah', doctor: 'dr. Eka Ananda', service: 'Telemedicine', date: '10 Oktober 2025', location: 'Wa.me/6281234567...', payment: 'Asuransi', status: 'IGD', statusColor: 'blue', secondaryStatus: 'Berlangsung', secondaryStatusColor: 'orange' },
        { queueNumber: 'G001', name: 'Bambang Sutrisno', doctor: 'dr. Nurrul Izzah Riani', service: 'Konsultasi Persalinan', date: '10 Oktober 2025', location: 'Ruang 201', payment: 'BPJS', status: 'Umum', statusColor: 'blue', secondaryStatus: 'Dijadwalkan', secondaryStatusColor: 'orange' },
        { queueNumber: 'G002', name: 'Fitri Rahayu', doctor: 'dr. Rowena', service: 'Radiologi Thorax', date: '10 Oktober 2025', location: 'Ruang 202', payment: 'Pribadi', status: 'Dijadwalkan', statusColor: 'orange', secondaryStatus: 'Menunggu', secondaryStatusColor: 'yellow' },
        { queueNumber: 'H001', name: 'Doni Setiawan', doctor: 'dr. Eka Ananda', service: 'Konsultasi Tatap Muka', date: '10 Oktober 2025', location: 'Ruang 201', payment: 'BPJS', status: 'Umum', statusColor: 'blue', secondaryStatus: 'Dijadwalkan', secondaryStatusColor: 'orange' },
        { queueNumber: 'H002', name: 'Mega Wulandari', doctor: 'dr. Nurrul Izzah Riani', service: 'Telemedicine', date: '10 Oktober 2025', location: 'Wa.me/6289876543...', payment: 'Asuransi', status: 'IGD', statusColor: 'blue', secondaryStatus: 'Dipanggil', secondaryStatusColor: 'cyan' },
        { queueNumber: 'I001', name: 'Agus Priyono', doctor: 'dr. Rowena', service: 'Konsultasi Tatap Muka', date: '10 Oktober 2025', location: 'Ruang 202', payment: 'Pribadi', status: 'Prioritas', statusColor: 'red', secondaryStatus: 'Berlangsung', secondaryStatusColor: 'orange' },
        { queueNumber: 'I002', name: 'Nisa Permata', doctor: 'dr. Eka Ananda', service: 'Konsultasi Persalinan', date: '10 Oktober 2025', location: 'Ruang 201', payment: 'BPJS', status: 'Umum', statusColor: 'blue', secondaryStatus: 'Menunggu', secondaryStatusColor: 'yellow' },
        { queueNumber: 'J001', name: 'Rizky Firmansyah', doctor: 'dr. Nurrul Izzah Riani', service: 'Konsultasi Tatap Muka', date: '10 Oktober 2025', location: 'Ruang 201', payment: 'Pribadi', status: 'Dijadwalkan', statusColor: 'orange', secondaryStatus: 'Dijadwalkan', secondaryStatusColor: 'orange' },
    ];

    const queueDataCompleted = [
        { queueNumber: 'A002', name: 'Rina Wijaya', doctor: 'dr. Nurrul Izzah Riani', service: 'Konsultasi Tatap Muka', date: '09 Oktober 2025', location: 'Ruang 201', payment: 'BPJS', status: 'Selesai', statusColor: 'green', secondaryStatus: 'Sudah Bayar', secondaryStatusColor: 'teal' },
        { queueNumber: 'B003', name: 'Andi Prasetyo', doctor: 'dr. Rowena', service: 'Konsultasi Tatap Muka', date: '09 Oktober 2025', location: 'Ruang 202', payment: 'Pribadi', status: 'Selesai', statusColor: 'green', secondaryStatus: 'Sudah Bayar', secondaryStatusColor: 'teal' },
        { queueNumber: 'C001', name: 'Maya Sari', doctor: 'dr. Eka Ananda', service: 'Radiologi Thorax', date: '09 Oktober 2025', location: 'Ruang 201', payment: 'Asuransi', status: 'Selesai', statusColor: 'green', secondaryStatus: 'Menunggu Pembayaran', secondaryStatusColor: 'yellow' },
        { queueNumber: 'D002', name: 'Joko Susilo', doctor: 'dr. Nurrul Izzah Riani', service: 'Konsultasi Tatap Muka', date: '08 Oktober 2025', location: 'Ruang 201', payment: 'Pribadi', status: 'Selesai', statusColor: 'green', secondaryStatus: 'Sudah Bayar', secondaryStatusColor: 'teal' },
        { queueNumber: 'E001', name: 'Lilis Suryani', doctor: 'dr. Rowena', service: 'Telemedicine', date: '08 Oktober 2025', location: 'Wa.me/6281234567...', payment: 'BPJS', status: 'Selesai', statusColor: 'green', secondaryStatus: 'Sudah Bayar', secondaryStatusColor: 'teal' },
    ];

    const queueData = activeTab === 'saat-ini' ? queueDataCurrent : queueDataCompleted;
    const doctors = ['Semua', 'dr. Nurrul Izzah Riani', 'dr. Rowena', 'dr. Eka Ananda'];

    const parseDateId = (dateStr: string): string | null => {
        const months: Record<string, string> = {
            'Januari': '01', 'Februari': '02', 'Maret': '03', 'April': '04',
            'Mei': '05', 'Juni': '06', 'Juli': '07', 'Agustus': '08',
            'September': '09', 'Oktober': '10', 'November': '11', 'Desember': '12',
        };
        const parts = dateStr.split(' ');
        if (parts.length !== 3) { return null; }
        const day = parts[0].padStart(2, '0');
        const month = months[parts[1]];
        const year = parts[2];
        if (!month) { return null; }
        return `${year}-${month}-${day}`;
    };

    const filteredData = queueData.filter((queue) => {
        const matchesSearch = queue.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesDoctor = selectedDoctor === 'Semua' || queue.doctor === selectedDoctor;
        const matchesJenis = activeFilters.jenisAntrean === 'Semua' || queue.status === activeFilters.jenisAntrean;
        const matchesStatus = activeFilters.status === 'Semua' || queue.secondaryStatus === activeFilters.status;
        const matchesLayanan = !activeFilters.jenisLayanan || queue.service === activeFilters.jenisLayanan;
        const matchesPembayaran = activeFilters.pembayaran === 'Semua' || queue.payment === activeFilters.pembayaran;
        const matchesDate = !selectedDate || parseDateId(queue.date) === selectedDate;
        return matchesSearch && matchesDoctor && matchesJenis && matchesStatus && matchesLayanan && matchesPembayaran && matchesDate;
    });

    // Pagination logic
    const totalPages = Math.max(1, Math.ceil(filteredData.length / itemsPerPage));
    const safePage = Math.min(currentPage, totalPages);
    const paginatedData = filteredData.slice((safePage - 1) * itemsPerPage, safePage * itemsPerPage);

    // Generate page numbers to show: [1, 2, 3, ..., last] or similar
    const getPageNumbers = () => {
        if (totalPages <= 5) { return Array.from({ length: totalPages }, (_, i) => i + 1); }
        if (safePage <= 3) { return [1, 2, 3, '...', totalPages]; }
        if (safePage >= totalPages - 2) { return [1, '...', totalPages - 2, totalPages - 1, totalPages]; }
        return [1, '...', safePage - 1, safePage, safePage + 1, '...', totalPages];
    };

    const handleModePengisianClick = () => {
        if (queueDataCurrent.length > 0) {
            router.push(`/consultation-v3/pengisian/${queueDataCurrent[0].queueNumber}`);
        }
    };

    return (
        <Box className="min-h-screen bg-gray-50">
            <TopHeader userRole="Dokter" hospitalName="RS Melati" branchName="Quality Assurance" />

            <Box style={{ display: 'flex', minHeight: 'calc(100vh - 44px)' }}>
                <MainSidebar collapsed={sidebarCollapsed} />

                <Box style={{ flex: 1, backgroundColor: '#f8f9fa', overflowY: 'auto' }}>
                    <Container fluid p="lg">
                        {/* Header */}
                        <Group justify="space-between" mb="lg">
                            <ActionIcon variant="subtle" size="lg" onClick={() => setSidebarCollapsed(!sidebarCollapsed)}>
                                <IconMenu2 size={20} />
                            </ActionIcon>
                            <Title order={4} c="#02626b" fw={700}>
                                Antrean Layanan
                            </Title>
                            <Box style={{ width: 40 }} />
                        </Group>

                        {/* Unit Selection */}
                        <Select
                            value={selectedUnit}
                            onChange={(value) => setSelectedUnit(value || 'Unit Pelayanan 1')}
                            data={['Unit Pelayanan 1', 'Unit Pelayanan 2', 'Unit Pelayanan 3']}
                            size="md"
                            mb="md"
                            rightSection={<IconChevronDown size={16} color="white" />}
                            styles={{
                                input: {
                                    backgroundColor: '#02626b',
                                    color: 'white',
                                    fontWeight: 600,
                                    border: 'none',
                                    textAlign: 'center',
                                    paddingLeft: '36px',
                                },
                                section: { color: 'white' },
                            }}
                        />

                        {/* Total Info */}
                        <Stack align="center" mb="lg" gap="xs">
                            <Text size="md" fw={600} c="dimmed">
                                {activeTab === 'saat-ini' ? 'Total Antrean' : 'Total Antrean Selesai'}: {filteredData.length}
                            </Text>
                            {activeTab === 'saat-ini' && (
                                <Text size="sm" c="#02626b" fw={600}>
                                    No Antrean Sekarang {filteredData[0]?.queueNumber || '-'}
                                </Text>
                            )}
                        </Stack>

                        {/* Tabs */}
                        <Tabs
                            value={activeTab}
                            onChange={(value) => { setActiveTab(value || 'saat-ini'); setCurrentPage(1); }}
                            variant="default"
                            color="#02626b"
                            mb="lg"
                            styles={{
                                tab: {
                                    padding: '12px 24px',
                                    fontSize: '15px',
                                    fontWeight: 600,
                                    color: '#868e96',
                                    '&[data-active]': {
                                        color: '#02626b',
                                        borderBottomWidth: '3px',
                                        borderBottomColor: '#02626b',
                                    },
                                },
                                list: { borderBottom: '2px solid #dee2e6' },
                            }}
                        >
                            <Tabs.List grow>
                                <Tabs.Tab value="saat-ini">Saat Ini</Tabs.Tab>
                                <Tabs.Tab value="selesai">Selesai</Tabs.Tab>
                            </Tabs.List>
                        </Tabs>

                        {/* Queue Filters */}
                        <QueueFilters
                            searchQuery={searchQuery}
                            onSearchChange={(v) => { setSearchQuery(v); setCurrentPage(1); }}
                            selectedDoctor={selectedDoctor}
                            onDoctorChange={(v) => { setSelectedDoctor(v); setCurrentPage(1); }}
                            doctors={doctors}
                            viewMode={viewMode}
                            onViewModeChange={setViewMode}
                            activeTab={activeTab}
                            onFilterApply={(f) => { setActiveFilters(f); setCurrentPage(1); }}
                            selectedDate={selectedDate}
                            onDateChange={(v) => { setSelectedDate(v); setCurrentPage(1); }}
                        />

                        {/* Results Count */}
                        <Text size="sm" c="dimmed" mb="md">
                            Menampilkan {filteredData.length} dari {queueData.length} antrean
                        </Text>

                        {/* Queue Content */}
                        {viewMode === 'card' ? (
                            /* Card View */
                            <div
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(3, 1fr)',
                                    gap: '16px',
                                    marginBottom: '24px',
                                }}
                            >
                                {filteredData.map((queue) => (
                                    <QueueCard key={queue.queueNumber} queue={queue} />
                                ))}
                            </div>
                        ) : (
                            /* Table View */
                            <Box
                                style={{
                                    backgroundColor: 'white',
                                    borderRadius: 8,
                                    border: '1px solid #dee2e6',
                                    overflow: 'hidden',
                                    marginBottom: 24,
                                }}
                            >
                                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                    <thead>
                                        <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '1px solid #dee2e6' }}>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: 13, fontWeight: 600, color: '#495057', width: 40 }} />
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: 13, fontWeight: 600, color: '#495057' }}>Jenis Antrean</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: 13, fontWeight: 600, color: '#495057' }}>Status</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: 13, fontWeight: 600, color: '#495057' }}>Nama Pasien</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: 13, fontWeight: 600, color: '#495057' }}>No Antrean</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: 13, fontWeight: 600, color: '#495057' }}>Dokter Terjadwal</th>
                                            <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: 13, fontWeight: 600, color: '#495057' }}>Tanggal Pelayanan</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {paginatedData.map((queue, index) => (
                                            <tr
                                                key={queue.queueNumber}
                                                style={{
                                                    borderBottom: index < paginatedData.length - 1 ? '1px solid #f1f3f5' : 'none',
                                                    backgroundColor: index % 2 === 0 ? 'white' : '#fafafa',
                                                    cursor: 'pointer',
                                                }}
                                                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f0fafa'; }}
                                                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = index % 2 === 0 ? 'white' : '#fafafa'; }}
                                            >
                                                <td style={{ padding: '12px 16px' }}>
                                                    <TableRowMenu queueNumber={queue.queueNumber} />
                                                </td>
                                                <td style={{ padding: '12px 16px', fontSize: 13, color: '#495057' }}>{queue.status}</td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <Badge
                                                        color={queue.secondaryStatusColor}
                                                        variant={queue.secondaryStatus === 'Dibatalkan' ? 'light' : 'filled'}
                                                        size="sm" radius="sm" tt="none"
                                                    >
                                                        {queue.secondaryStatus}
                                                    </Badge>
                                                </td>
                                                <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 500, color: '#212529' }}>{queue.name.split(' ')[0]}</td>
                                                <td style={{ padding: '12px 16px', fontSize: 13, color: '#02626b', fontWeight: 600 }}>{queue.queueNumber}</td>
                                                <td style={{ padding: '12px 16px', fontSize: 13, color: '#495057' }}>{queue.doctor}</td>
                                                <td style={{ padding: '12px 16px', fontSize: 13, color: '#495057' }}>{queue.date}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>

                                {/* Pagination */}
                                <Box style={{ borderTop: '1px solid #dee2e6', padding: '12px 16px' }}>
                                    {/* Baris 1: Hasil per halaman + total */}
                                    <Group justify="center" gap="sm" mb="sm">
                                        <Text size="sm" c="dimmed">Hasil per halaman</Text>
                                        <NumberInput
                                            value={itemsPerPage}
                                            onChange={(v) => {
                                                const n = Math.max(1, Number(v) || 5);
                                                setItemsPerPage(n);
                                                setCurrentPage(1);
                                            }}
                                            min={1}
                                            max={100}
                                            hideControls
                                            size="xs"
                                            style={{ width: 56 }}
                                            styles={{ input: { textAlign: 'center' } }}
                                        />
                                        <Text size="sm" c="dimmed">{filteredData.length} data ditemukan</Text>
                                    </Group>

                                    {/* Baris 2: Navigasi halaman */}
                                    <Group justify="center" gap={4}>
                                        {/* Previous */}
                                        <PageBtn
                                            label={<IconChevronLeft size={14} />}
                                            disabled={safePage === 1}
                                            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                                        />

                                        {/* Page numbers */}
                                        {getPageNumbers().map((page, i) =>
                                            page === '...' ? (
                                                <Box key={`ellipsis-${i}`} style={{ width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: '#868e96' }}>
                                                    ...
                                                </Box>
                                            ) : (
                                                <PageBtn
                                                    key={page}
                                                    label={page}
                                                    active={safePage === page}
                                                    onClick={() => setCurrentPage(Number(page))}
                                                />
                                            )
                                        )}

                                        {/* Next */}
                                        <PageBtn
                                            label={<IconChevronRight size={14} />}
                                            disabled={safePage === totalPages}
                                            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                                        />
                                    </Group>
                                </Box>
                            </Box>
                        )}

                        {/* Empty State */}
                        {filteredData.length === 0 && (
                            <Box ta="center" py="xl">
                                <Text c="dimmed" size="lg" fw={500}>Tidak ada antrean yang sesuai filter</Text>
                                <Text c="dimmed" size="sm" mt="xs">Coba ubah filter atau pencarian Anda</Text>
                            </Box>
                        )}

                        {/* Bottom Action Buttons */}
                        <Group justify="space-between" mt="xl">
                            <Button variant="outline" color="#02626b" size="sm" radius="md" fullWidth style={{ maxWidth: '48%' }}>
                                Lihat Slot Jadwal
                            </Button>
                            <Button variant="filled" color="#02626b" size="sm" radius="md" fullWidth style={{ maxWidth: '48%' }}>
                                Tambahkan Antrean
                            </Button>
                        </Group>

                        {/* Mode Pengisian Button (Floating) */}
                        <Box style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 1000 }}>
                            <Button
                                variant="filled"
                                color="#02626b"
                                size="md"
                                radius="md"
                                leftSection={<IconUsers size={18} />}
                                style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}
                                onClick={handleModePengisianClick}
                            >
                                Mode Pengisian
                            </Button>
                        </Box>
                    </Container>
                </Box>
            </Box>
        </Box>
    );
}