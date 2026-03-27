'use client';

import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useState, useRef, useEffect, Suspense } from 'react';
import {
    Box,
    Button,
    Container,
    Group,
} from '@mantine/core';

// Import Components
import TopHeader from '../../_components/shared/TopHeader';
import QueueSidebarList from '../../_components/pengisian/QueueSidebarList';
import PengisianHeader from '../../_components/pengisian/PengisianHeader';
import AssessmentAwalTab from '../../_components/pengisian/tabs/AssessmentAwalTab';
import KonsultasiTab from '../../_components/pengisian/tabs/KonsultasiTab';

// Dummy data antrean (sinkron dengan consultation-v3/page.tsx)
const ALL_QUEUES = [
    {
        queueNumber: 'B001',
        name: 'Cahyadi Andika Halim',
        doctor: 'dr. Nurrul Izzah Riani',
        service: 'Konsultasi Tatap Muka',
        date: '10 Oktober 2025',
        location: 'Ruang 201',
        payment: 'Pribadi',
        status: 'Prioritas',
        statusColor: 'red',
        secondaryStatus: 'Berlangsung',
        secondaryStatusColor: 'orange',
        patientInfo: {
            fullName: 'Cahyadi Andika Halim',
            noRME: 'B001',
            gender: 'Laki-laki',
            birthDate: '10 - 10 - 2004 (20)',
            complaint: 'Pasien memiliki alergi kacang-kacangan, udang, dan debu, disertai ruam kulit',
            vitalCheck: 'TD: 120/80, Nadi: 82x/menit, Suhu: 36.8°C',
        },
    },
    {
        queueNumber: 'B002',
        name: 'Cahyadi Andika Halim',
        doctor: 'dr. Nurrul Izzah Riani',
        service: 'Konsultasi Tatap Muka',
        date: '10 Oktober 2025',
        location: 'Ruang 201',
        payment: 'Pribadi',
        status: 'ICD',
        statusColor: 'blue',
        secondaryStatus: 'Dipanggil',
        secondaryStatusColor: 'cyan',
        patientInfo: {
            fullName: 'Cahyadi Andika Halim',
            noRME: 'B002',
            gender: 'Laki-laki',
            birthDate: '10 - 10 - 2004 (20)',
            complaint: 'Sakit kepala berdenyut sejak pagi, disertai mual dan sensitif cahaya',
            vitalCheck: 'TD: 118/78, Nadi: 80x/menit, Suhu: 37.0°C',
        },
    },
    {
        queueNumber: 'A001',
        name: 'Siti Aminah',
        doctor: 'dr. Rowena',
        service: 'Telemedicine',
        date: '10 Oktober 2025',
        location: 'Wa.me/6281234567...',
        payment: 'BPJS',
        status: 'Dijadwalkan',
        statusColor: 'orange',
        secondaryStatus: 'Menunggu',
        secondaryStatusColor: 'yellow',
        patientInfo: {
            fullName: 'Siti Aminah',
            noRME: 'A001',
            gender: 'Perempuan',
            birthDate: '15 - 05 - 1995 (29)',
            complaint: 'Kontrol kehamilan rutin trimester 2, keluhan mual berkurang',
            vitalCheck: 'TD: 120/80, Nadi: 80x/menit, BB: 58kg',
        },
    },
    {
        queueNumber: 'C002',
        name: 'Budi Santoso',
        doctor: 'dr. Rowena',
        service: 'Konsultasi Tatap Muka',
        date: '10 Oktober 2025',
        location: 'Ruang 202',
        payment: 'Asuransi',
        status: 'Umum',
        statusColor: 'blue',
        secondaryStatus: 'Dijadwalkan',
        secondaryStatusColor: 'orange',
        patientInfo: {
            fullName: 'Budi Santoso',
            noRME: 'C002',
            gender: 'Laki-laki',
            birthDate: '20 - 08 - 1988 (36)',
            complaint: 'Medical check up tahunan, tidak ada keluhan berarti',
            vitalCheck: 'TD: 128/84, Nadi: 76x/menit, Suhu: 36.5°C',
        },
    },
    {
        queueNumber: 'C003',
        name: 'Dewi Lestari',
        doctor: 'dr. Eka Ananda',
        service: 'Radiologi Thorax',
        date: '10 Oktober 2025',
        location: 'Ruang 201',
        payment: 'Pribadi',
        status: 'Umum',
        statusColor: 'blue',
        secondaryStatus: 'Dijadwalkan',
        secondaryStatusColor: 'orange',
        patientInfo: {
            fullName: 'Dewi Lestari',
            noRME: 'C003',
            gender: 'Perempuan',
            birthDate: '12 - 03 - 1990 (34)',
            complaint: 'Pemeriksaan thorax untuk keperluan administrasi kerja',
            vitalCheck: 'TD: 115/75, Nadi: 78x/menit, Suhu: 36.6°C',
        },
    },
    {
        queueNumber: 'D001',
        name: 'Ahmad Yani',
        doctor: 'dr. Eka Ananda',
        service: 'Konsultasi Persalinan',
        date: '10 Oktober 2025',
        location: 'Ruang 201',
        payment: 'BPJS',
        status: 'Umum',
        statusColor: 'blue',
        secondaryStatus: 'Dijadwalkan',
        secondaryStatusColor: 'orange',
        patientInfo: {
            fullName: 'Ahmad Yani',
            noRME: 'D001',
            gender: 'Laki-laki',
            birthDate: '08 - 11 - 1992 (32)',
            complaint: 'Kontrol pasca operasi persalinan, luka jahitan mulai mengering',
            vitalCheck: 'TD: 122/80, Nadi: 79x/menit, Suhu: 36.9°C',
        },
    },
    {
        queueNumber: 'E002',
        name: 'Rina Kartika',
        doctor: 'dr. Nurrul Izzah Riani',
        service: 'Konsultasi Tatap Muka',
        date: '10 Oktober 2025',
        location: 'Ruang 201',
        payment: 'BPJS',
        status: 'Umum',
        statusColor: 'blue',
        secondaryStatus: 'Menunggu',
        secondaryStatusColor: 'yellow',
        patientInfo: {
            fullName: 'Rina Kartika',
            noRME: 'E002',
            gender: 'Perempuan',
            birthDate: '05 - 03 - 1998 (26)',
            complaint: 'Pasien mengeluh sakit kepala dan demam sejak 2 hari yang lalu',
            vitalCheck: 'TD: 110/70, Nadi: 88x/menit, Suhu: 38.1°C',
        },
    },
    {
        queueNumber: 'F001',
        name: 'Hendra Gunawan',
        doctor: 'dr. Rowena',
        service: 'Konsultasi Tatap Muka',
        date: '10 Oktober 2025',
        location: 'Ruang 202',
        payment: 'Pribadi',
        status: 'Prioritas',
        statusColor: 'red',
        secondaryStatus: 'Dipanggil',
        secondaryStatusColor: 'cyan',
        patientInfo: {
            fullName: 'Hendra Gunawan',
            noRME: 'F001',
            gender: 'Laki-laki',
            birthDate: '12 - 07 - 1985 (39)',
            complaint: 'Batuk berdahak sudah 1 minggu, disertai sesak nafas ringan',
            vitalCheck: 'TD: 130/85, Nadi: 86x/menit, Suhu: 37.8°C',
        },
    },
    {
        queueNumber: 'F002',
        name: 'Sari Indah',
        doctor: 'dr. Eka Ananda',
        service: 'Telemedicine',
        date: '10 Oktober 2025',
        location: 'Wa.me/6281234567...',
        payment: 'Asuransi',
        status: 'IGD',
        statusColor: 'blue',
        secondaryStatus: 'Berlangsung',
        secondaryStatusColor: 'orange',
        patientInfo: {
            fullName: 'Sari Indah',
            noRME: 'F002',
            gender: 'Perempuan',
            birthDate: '20 - 11 - 1993 (31)',
            complaint: 'Nyeri perut kanan bawah, mual dan muntah sejak semalam',
            vitalCheck: 'TD: 120/80, Nadi: 92x/menit, Suhu: 38.2°C',
        },
    },
    {
        queueNumber: 'G001',
        name: 'Bambang Sutrisno',
        doctor: 'dr. Nurrul Izzah Riani',
        service: 'Konsultasi Persalinan',
        date: '10 Oktober 2025',
        location: 'Ruang 201',
        payment: 'BPJS',
        status: 'Umum',
        statusColor: 'blue',
        secondaryStatus: 'Dijadwalkan',
        secondaryStatusColor: 'orange',
        patientInfo: {
            fullName: 'Bambang Sutrisno',
            noRME: 'G001',
            gender: 'Laki-laki',
            birthDate: '08 - 04 - 1980 (44)',
            complaint: 'Kontrol rutin hipertensi, pusing dan tengkuk terasa berat',
            vitalCheck: 'TD: 160/100, Nadi: 80x/menit, Suhu: 36.7°C',
        },
    },
    {
        queueNumber: 'G002',
        name: 'Fitri Rahayu',
        doctor: 'dr. Rowena',
        service: 'Radiologi Thorax',
        date: '10 Oktober 2025',
        location: 'Ruang 202',
        payment: 'Pribadi',
        status: 'Dijadwalkan',
        statusColor: 'orange',
        secondaryStatus: 'Menunggu',
        secondaryStatusColor: 'yellow',
        patientInfo: {
            fullName: 'Fitri Rahayu',
            noRME: 'G002',
            gender: 'Perempuan',
            birthDate: '14 - 09 - 1996 (28)',
            complaint: 'Pemeriksaan thorax untuk keperluan melamar pekerjaan',
            vitalCheck: 'TD: 115/75, Nadi: 78x/menit, Suhu: 36.5°C',
        },
    },
    {
        queueNumber: 'H001',
        name: 'Doni Setiawan',
        doctor: 'dr. Eka Ananda',
        service: 'Konsultasi Tatap Muka',
        date: '10 Oktober 2025',
        location: 'Ruang 201',
        payment: 'BPJS',
        status: 'Umum',
        statusColor: 'blue',
        secondaryStatus: 'Dijadwalkan',
        secondaryStatusColor: 'orange',
        patientInfo: {
            fullName: 'Doni Setiawan',
            noRME: 'H001',
            gender: 'Laki-laki',
            birthDate: '22 - 01 - 1991 (33)',
            complaint: 'Nyeri lutut kiri sejak 3 hari, bengkak dan susah berjalan',
            vitalCheck: 'TD: 125/82, Nadi: 76x/menit, Suhu: 36.8°C',
        },
    },
    {
        queueNumber: 'H002',
        name: 'Mega Wulandari',
        doctor: 'dr. Nurrul Izzah Riani',
        service: 'Telemedicine',
        date: '10 Oktober 2025',
        location: 'Wa.me/6289876543...',
        payment: 'Asuransi',
        status: 'IGD',
        statusColor: 'blue',
        secondaryStatus: 'Dipanggil',
        secondaryStatusColor: 'cyan',
        patientInfo: {
            fullName: 'Mega Wulandari',
            noRME: 'H002',
            gender: 'Perempuan',
            birthDate: '30 - 06 - 1999 (25)',
            complaint: 'Gatal seluruh badan setelah makan seafood, kulit kemerahan dan bengkak',
            vitalCheck: 'TD: 118/76, Nadi: 95x/menit, SpO2: 98%',
        },
    },
    {
        queueNumber: 'I001',
        name: 'Agus Priyono',
        doctor: 'dr. Rowena',
        service: 'Konsultasi Tatap Muka',
        date: '10 Oktober 2025',
        location: 'Ruang 202',
        payment: 'Pribadi',
        status: 'Prioritas',
        statusColor: 'red',
        secondaryStatus: 'Berlangsung',
        secondaryStatusColor: 'orange',
        patientInfo: {
            fullName: 'Agus Priyono',
            noRME: 'I001',
            gender: 'Laki-laki',
            birthDate: '17 - 12 - 1978 (46)',
            complaint: 'Dada terasa berat dan sesak saat beraktivitas, mudah lelah dan berkeringat',
            vitalCheck: 'TD: 145/95, Nadi: 88x/menit, SpO2: 96%',
        },
    },
    {
        queueNumber: 'I002',
        name: 'Nisa Permata',
        doctor: 'dr. Eka Ananda',
        service: 'Konsultasi Persalinan',
        date: '10 Oktober 2025',
        location: 'Ruang 201',
        payment: 'BPJS',
        status: 'Umum',
        statusColor: 'blue',
        secondaryStatus: 'Menunggu',
        secondaryStatusColor: 'yellow',
        patientInfo: {
            fullName: 'Nisa Permata',
            noRME: 'I002',
            gender: 'Perempuan',
            birthDate: '03 - 08 - 2000 (24)',
            complaint: 'Kontrol kehamilan trimester 3, kaki bengkak dan punggung terasa nyeri',
            vitalCheck: 'TD: 125/80, Nadi: 84x/menit, BB: 72kg',
        },
    },
    {
        queueNumber: 'J001',
        name: 'Rizky Firmansyah',
        doctor: 'dr. Nurrul Izzah Riani',
        service: 'Konsultasi Tatap Muka',
        date: '10 Oktober 2025',
        location: 'Ruang 201',
        payment: 'Pribadi',
        status: 'Dijadwalkan',
        statusColor: 'orange',
        secondaryStatus: 'Dijadwalkan',
        secondaryStatusColor: 'orange',
        patientInfo: {
            fullName: 'Rizky Firmansyah',
            noRME: 'J001',
            gender: 'Laki-laki',
            birthDate: '25 - 05 - 2002 (22)',
            complaint: 'Sakit tenggorokan, sulit menelan, dan demam ringan sejak 3 hari',
            vitalCheck: 'TD: 112/72, Nadi: 82x/menit, Suhu: 37.6°C',
        },
    },
];

function PengisianContent() {
    const params = useParams();
    const router = useRouter();
    const searchParams = useSearchParams();
    const queueNumber = params.queueNumber as string;

    // Baca tab dari URL param (redirect balik dari tambah-pertanyaan)
    const tabFromUrl = searchParams.get('tab');
    const subTabFromUrl = searchParams.get('subTab');

    const [mainTab, setMainTab] = useState(tabFromUrl || 'assessment-awal');

    // Jika ada subTab=hasil, KonsultasiTab perlu tahu untuk auto-switch ke sub-tab Hasil
    // Kita simpan di localStorage agar KonsultasiTab bisa baca
    useEffect(() => {
        if (subTabFromUrl === 'hasil' && typeof window !== 'undefined') {
            localStorage.setItem('konsultasiActiveSubTab', 'hasil');
        }
    }, [subTabFromUrl]);

    // Resizable sidebar
    const [sidebarWidth, setSidebarWidth] = useState(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('queueSidebarWidth');
            return saved ? parseInt(saved, 10) : 200;
        }
        return 200;
    });
    const [isResizing, setIsResizing] = useState(false);
    const sidebarRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('queueSidebarWidth', sidebarWidth.toString());
        }
    }, [sidebarWidth]);

    useEffect(() => {
        if (!isResizing) { return; }

        const handleMouseMove = (e: MouseEvent) => {
            const newWidth = e.clientX;
            if (newWidth >= 150 && newWidth <= 400) { setSidebarWidth(newWidth); }
        };

        const handleMouseUp = () => setIsResizing(false);

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isResizing]);

    const currentQueue = ALL_QUEUES.find((q) => q.queueNumber === queueNumber) || ALL_QUEUES[0];

    const handleQueueSelect = (selectedQueueNumber: string) => {
        router.push(`/consultation-v3/pengisian/${selectedQueueNumber}`);
    };

    const handleSimpan = () => {
        // TODO: Save data logic
    };

    const handleAkhiri = () => {
        router.push('/consultation-v3');
    };

    const handleTambahPertanyaan = (from: string) => {
        router.push(
            `/consultation-v3/pengisian/${queueNumber}/tambah-pertanyaan?from=${from}`
        );
    };

    return (
        <Box className="min-h-screen bg-gray-50">
            <TopHeader
                userRole="Dokter"
                hospitalName="RS Melati"
                branchName="Quality Assurance"
            />

            <Box style={{ display: 'flex', minHeight: 'calc(100vh - 44px)' }}>
                {/* LEFT SIDEBAR */}
                <Box
                    ref={sidebarRef}
                    style={{
                        width: `${sidebarWidth}px`,
                        backgroundColor: '#f8f9fa',
                        borderRight: '1px solid #e9ecef',
                        position: 'relative',
                        minWidth: '150px',
                        maxWidth: '400px',
                    }}
                >
                    <QueueSidebarList
                        queues={ALL_QUEUES}
                        activeQueueNumber={queueNumber}
                        onQueueSelect={handleQueueSelect}
                    />

                    {/* Resize Handle */}
                    <Box
                        onMouseDown={() => setIsResizing(true)}
                        style={{
                            position: 'absolute',
                            top: 0,
                            right: 0,
                            width: '4px',
                            height: '100%',
                            cursor: 'col-resize',
                            backgroundColor: isResizing ? '#02626b' : '#dee2e6',
                            transition: 'background-color 0.2s',
                            zIndex: 10,
                        }}
                        onMouseEnter={(e) => {
                            if (!isResizing) { e.currentTarget.style.backgroundColor = '#02626b'; }
                        }}
                        onMouseLeave={(e) => {
                            if (!isResizing) { e.currentTarget.style.backgroundColor = '#dee2e6'; }
                        }}
                    />
                </Box>

                {/* RIGHT CONTENT */}
                <Box style={{ flex: 1, overflowY: 'auto', backgroundColor: '#f8f9fa' }}>
                    <Container fluid p="lg">
                        <PengisianHeader
                            queueNumber={queueNumber}
                            patientData={currentQueue.patientInfo}
                            status={currentQueue.status}
                            statusColor={currentQueue.statusColor}
                            secondaryStatus={currentQueue.secondaryStatus}
                            secondaryStatusColor={currentQueue.secondaryStatusColor}
                            date="18 Sept 2024"
                            activeMainTab={mainTab}
                            onMainTabChange={setMainTab}
                        />

                        <Box mt="md">
                            {mainTab === 'assessment-awal' ? (
                                <AssessmentAwalTab queueNumber={queueNumber} />
                            ) : (
                                <KonsultasiTab queueNumber={queueNumber} />
                            )}
                        </Box>

                        {/* Footer Buttons — conditional berdasarkan tab aktif */}
                        <Group
                            gap="md"
                            mt="xl"
                            pt="md"
                            style={{ borderTop: '1px solid #e9ecef' }}
                        >
                            {mainTab === 'assessment-awal' ? (
                                <>
                                    <Button
                                        variant="outline"
                                        color="#02626b"
                                        size="sm"
                                        radius="md"
                                        onClick={() => handleTambahPertanyaan('assessment-awal')}
                                        style={{ flex: 1 }}
                                    >
                                        Tambah Pertanyaan Assessment
                                    </Button>
                                    <Button
                                        variant="filled"
                                        color="#02626b"
                                        size="sm"
                                        radius="md"
                                        onClick={handleSimpan}
                                        style={{ flex: 1 }}
                                    >
                                        Simpan
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <Button
                                        variant="outline"
                                        color="#02626b"
                                        size="sm"
                                        radius="md"
                                        onClick={handleAkhiri}
                                        style={{ flex: 1 }}
                                    >
                                        Simpan dan Akhiri
                                    </Button>
                                    <Button
                                        variant="filled"
                                        color="#02626b"
                                        size="sm"
                                        radius="md"
                                        onClick={handleSimpan}
                                        style={{ flex: 1 }}
                                    >
                                        Simpan
                                    </Button>
                                </>
                            )}
                        </Group>
                    </Container>
                </Box>
            </Box>
        </Box>
    );
}

export default function PengisianPage() {
    return (
        <Suspense>
            <PengisianContent />
        </Suspense>
    );
}