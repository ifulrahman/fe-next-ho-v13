'use client';

import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useState, useRef, useEffect, Suspense } from 'react';
import {
    Box,
    Button,
    Select,
    Stack,
    Text,
    Title,
} from '@mantine/core';
import { IconChevronLeft } from '@tabler/icons-react';
import TopHeader from '../../../_components/shared/TopHeader';

const PAKET_PERTANYAAN = [
    { id: 'q1', text: 'Apakah Anda sakit hari ini?' },
    { id: 'q2', text: 'Apakah Anda alergi terhadap obat, makanan, komponen vaksin, atau lateks?' },
    { id: 'q3', text: 'Pernahkah Anda mengalami reaksi yang serius setelah mendapatkan vaksinasi?' },
    { id: 'q4', text: 'Apakah Anda menderita penyakit jantung, paru-paru, asma, ginjal, diabetes melitus, anemia, atau gangguan darah?' },
    { id: 'q5', text: 'Apakah Anda menderita penyakit kanker, leukimia, HIV / AIDS, atau masalah sistem kekebalan tubuh lainnya?' },
    { id: 'q6', text: 'Dalam 3 bulan terakhir, apakah Anda mengonsumsi obat yang melemahkan sistem kekebalan tubuh, seperti kortison, prednison, steroid lainnya, atau obat-obatan antikanker atau Anda mendapatkan perawatan radiasi?' },
    { id: 'q7', text: 'Apakah Anda pernah kejang, masalah pada otak, atau masalah sistem saraf lainnya?' },
    { id: 'q8', text: 'Dalam satu tahun terakhir, apakah Anda mendapat transfusi darah atau produk darah atau diberi kekebalan tubuh (Gamma), globulin, atau obat antivirus?' },
    { id: 'q9', text: 'Untuk wanita: Apakah Anda sedang hamil atau mungkin Anda dapat hamil bulan depan?' },
    { id: 'q10', text: 'Apakah Anda mendapatkan vaksinasi dalam 4 minggu terakhir?' },
];

const ANSWER_OPTIONS = [
    { value: 'ya', label: 'Ya' },
    { value: 'tidak', label: 'Tidak' },
    { value: 'tidak-tahu', label: 'Tidak Tahu' },
];

const FROM_TO_TAB: Record<string, string> = {
    'assessment-awal': 'assessment-awal',
    'hasil': 'konsultasi',
};

function TambahPertanyaanContent() {
    const params = useParams();
    const router = useRouter();
    const searchParams = useSearchParams();
    const queueNumber = params.queueNumber as string;

    const from = searchParams.get('from') || 'assessment-awal';
    const [answers, setAnswers] = useState<Record<string, string>>({});

    // Resizable sidebar — persis sama dengan page.tsx
    const [sidebarWidth, setSidebarWidth] = useState(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('tambahPertanyaanSidebarWidth');
            return saved ? parseInt(saved, 10) : 260;
        }
        return 260;
    });
    const [isResizing, setIsResizing] = useState(false);
    const sidebarRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('tambahPertanyaanSidebarWidth', sidebarWidth.toString());
        }
    }, [sidebarWidth]);

    useEffect(() => {
        if (!isResizing) { return; }

        const handleMouseMove = (e: MouseEvent) => {
            const newWidth = e.clientX;
            if (newWidth >= 150 && newWidth <= 400) {
                setSidebarWidth(newWidth);
            }
        };

        const handleMouseUp = () => setIsResizing(false);

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isResizing]);

    const handleAnswerChange = (questionId: string, value: string) => {
        setAnswers((prev) => ({ ...prev, [questionId]: value }));
    };

    const handleTambahkanPertanyaan = () => {
        if (typeof window !== 'undefined') {
            localStorage.setItem(
                `assessmentQuestions_${queueNumber}`,
                JSON.stringify({ questions: PAKET_PERTANYAAN, answers })
            );
        }
        const tab = FROM_TO_TAB[from] || 'assessment-awal';
        router.push(`/consultation-v3/pengisian/${queueNumber}?tab=${tab}&subTab=${from}`);
    };

    const handleBack = () => {
        router.back();
    };

    return (
        <Box className="min-h-screen bg-gray-50">
            <TopHeader userRole="Dokter" hospitalName="RS Melati" />

            <Box style={{ display: 'flex', minHeight: 'calc(100vh - 44px)' }}>

                {/* ── LEFT SIDEBAR (Resizable) — persis struktur page.tsx ── */}
                <Box
                    ref={sidebarRef}
                    style={{
                        width: `${sidebarWidth}px`,
                        backgroundColor: 'white',
                        borderRight: '1px solid #e9ecef',
                        position: 'relative',
                        minWidth: '150px',
                        maxWidth: '400px',
                    }}
                >
                    {/* Konten sidebar */}
                    <Box
                        style={{
                            padding: '16px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 12,
                        }}
                    >
                        {/* Ikon back */}
                        <Box
                            onClick={handleBack}
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                cursor: 'pointer',
                                color: '#495057',
                                width: 'fit-content',
                            }}
                        >
                            <IconChevronLeft size={20} stroke={2} />
                        </Box>

                        {/* Label Skrining dengan background teal muda */}
                        <Box
                            style={{
                                backgroundColor: '#e6f7f5',
                                border: '1px solid #02626b',
                                borderRadius: 8,
                                padding: '10px 12px',
                            }}
                        >
                            <Text fw={700} size="sm" c="#02626b" style={{ lineHeight: 1.5 }}>
                                Skrining Kontra Indikasi terhadap Vaksin
                            </Text>
                        </Box>

                        {/* Tombol Tutup */}
                        <Button
                            variant="filled"
                            color="#02626b"
                            size="sm"
                            radius="md"
                            fullWidth
                            onClick={handleBack}
                        >
                            Tutup
                        </Button>
                    </Box>

                    {/* Resize Handle — persis sama dengan page.tsx */}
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

                {/* ── RIGHT CONTENT — persis sama dengan page.tsx ── */}
                <Box style={{ flex: 1, overflowY: 'auto', backgroundColor: '#f8f9fa' }}>
                    {/* Header */}
                    <Box
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative',
                            padding: '16px 32px',
                            borderBottom: '1px solid #e9ecef',
                            backgroundColor: 'white',
                            top: 0,
                            zIndex: 10,
                        }}
                    >

                        <Title order={4} fw={700} c="#02626b" ta="center">
                            Tambah Pertanyaan Assessment
                        </Title>
                    </Box>

                    {/* List Pertanyaan */}
                    <Box p="xl">
                        <Stack gap="lg">
                            {PAKET_PERTANYAAN.map((question) => (
                                <Box key={question.id}>
                                    <Text size="sm" fw={500} mb="xs" c="#495057">
                                        {question.text}
                                    </Text>
                                    <Select
                                        placeholder="Ya / Tidak / Tidak Tahu"
                                        data={ANSWER_OPTIONS}
                                        value={answers[question.id] || null}
                                        onChange={(value) =>
                                            handleAnswerChange(question.id, value || '')
                                        }
                                        size="sm"
                                        clearable
                                    />
                                </Box>
                            ))}
                        </Stack>

                        {/* Tombol Tambahkan Pertanyaan */}
                        <Box mt="xl" pt="md" style={{ borderTop: '1px solid #e9ecef' }}>
                            <Button
                                variant="filled"
                                color="#02626b"
                                size="sm"
                                fullWidth
                                radius="md"
                                onClick={handleTambahkanPertanyaan}
                            >
                                Tambahkan Pertanyaan
                            </Button>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}

export default function TambahPertanyaanPage() {
    return (
        <Suspense>
            <TambahPertanyaanContent />
        </Suspense>
    );
}