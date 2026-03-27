'use client';

import {
    Alert,
    Badge,
    Box,
    Card,
    Group,
    Stack,
    Text,
    Title,
} from '@mantine/core';
import { IconInfoCircle } from '@tabler/icons-react';

interface PengisianHeaderProps {
    queueNumber: string;
    patientData: {
        fullName: string;
        noRME: string;
        gender: string;
        birthDate: string;
        complaint: string;
        vitalCheck: string;
    };
    status: string;
    statusColor: string;
    secondaryStatus?: string;
    secondaryStatusColor?: string;
    date?: string;
    activeMainTab?: string;
    onMainTabChange?: (tab: string) => void;
}

export default function PengisianHeader({
    patientData,
    status,
    statusColor,
    secondaryStatus,
    secondaryStatusColor,
    date = '18 Sept 2024',
    activeMainTab = 'assessment-awal',
    onMainTabChange,
}: PengisianHeaderProps) {
    const isKonsultasi = activeMainTab === 'konsultasi';
    const hasComplaint = patientData.complaint !== '-';

    return (
        <div>
            {/* Title */}
            <Group justify="center" align="center" mb="lg">
                <Box style={{ width: 40 }} />
                <Title order={4} c="#02626b" fw={700}>
                    Antrean Layanan
                </Title>
            </Group>

            {/* MAIN TAB NAVIGATION */}
            <Box mb="lg" style={{ borderBottom: '2px solid #e9ecef' }}>
                <Group gap="md" mb="lg" grow>
                    <Box
                        component="button"
                        onClick={() => onMainTabChange?.('assessment-awal')}
                        style={{
                            padding: '11px 20px',
                            fontSize: '14px',
                            fontWeight: 500,
                            color: !isKonsultasi ? '#02626b' : '#868e96',
                            backgroundColor: !isKonsultasi ? '#e6f7f5' : 'white',
                            border: !isKonsultasi ? '2px solid #02626b' : '1px solid #dee2e6',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            outline: 'none',
                            flex: 1,
                        }}
                        onMouseEnter={(e) => {
                            if (isKonsultasi) { e.currentTarget.style.backgroundColor = '#f8f9fa'; }
                        }}
                        onMouseLeave={(e) => {
                            if (isKonsultasi) { e.currentTarget.style.backgroundColor = 'white'; }
                        }}
                    >
                        Assessment Awal
                    </Box>

                    <Box
                        component="button"
                        onClick={() => onMainTabChange?.('konsultasi')}
                        style={{
                            padding: '11px 20px',
                            fontSize: '14px',
                            fontWeight: 500,
                            color: isKonsultasi ? '#02626b' : '#868e96',
                            backgroundColor: isKonsultasi ? '#e6f7f5' : 'white',
                            border: isKonsultasi ? '2px solid #02626b' : '1px solid #dee2e6',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            outline: 'none',
                            flex: 1,
                        }}
                        onMouseEnter={(e) => {
                            if (!isKonsultasi) { e.currentTarget.style.backgroundColor = '#f8f9fa'; }
                        }}
                        onMouseLeave={(e) => {
                            if (!isKonsultasi) { e.currentTarget.style.backgroundColor = 'white'; }
                        }}
                    >
                        Konsultasi
                    </Box>
                </Group>
            </Box>

            {/* Patient Info Row */}
            <Group align="flex-start" gap="md" mb="md" wrap="nowrap">
                {/* Left Card - Patient Basic Info */}
                <Card
                    withBorder
                    radius="md"
                    shadow="sm"
                    p="lg"
                    style={{ flex: '0 0 auto', minWidth: '400px' }}
                >
                    <Stack gap="md">
                        {/* Badges + Tanggal di pojok kanan atas */}
                        <Group justify="space-between" align="center">
                            <Group gap="xs">
                                <Badge
                                    size="md"
                                    color={statusColor}
                                    variant="filled"
                                    radius="sm"
                                    tt="none"
                                >
                                    {status}
                                </Badge>
                                {secondaryStatus && (
                                    <Badge
                                        size="md"
                                        color={secondaryStatusColor}
                                        variant="filled"
                                        radius="sm"
                                        tt="none"
                                    >
                                        {secondaryStatus}
                                    </Badge>
                                )}
                            </Group>
                            <Text size="sm" c="dimmed" fw={500}>
                                {date}
                            </Text>
                        </Group>

                        {/* Patient Info Grid */}
                        <Group grow align="flex-start">
                            <Stack gap="xs">
                                <div>
                                    <Text size="xs" c="dimmed" fw={500} mb={2}>
                                        Nama Pasien
                                    </Text>
                                    <Text fw={600} size="sm">
                                        {patientData.fullName}
                                    </Text>
                                </div>
                                <div>
                                    <Text size="xs" c="dimmed" fw={500} mb={2}>
                                        No RME
                                    </Text>
                                    <Text fw={600} size="sm">
                                        {patientData.noRME}
                                    </Text>
                                </div>
                            </Stack>

                            <Stack gap="xs">
                                <div>
                                    <Text size="xs" c="dimmed" fw={500} mb={2}>
                                        Jenis Kelamin
                                    </Text>
                                    <Text size="sm">{patientData.gender}</Text>
                                </div>
                                <div>
                                    <Text size="xs" c="dimmed" fw={500} mb={2}>
                                        Tanggal Lahir
                                    </Text>
                                    <Text size="sm">{patientData.birthDate}</Text>
                                </div>
                            </Stack>
                        </Group>
                    </Stack>
                </Card>

                {/* Right Panel — conditional berdasarkan tab aktif */}
                <Box style={{ flex: 1 }}>
                    {isKonsultasi ? (
                        /* Tab Konsultasi: tampilkan Preview Keluhan + Warning Alert */
                        <Stack gap="sm" style={{ height: '100%' }}>
                            {/* Preview Keluhan */}
                            <Card withBorder radius="md" shadow="sm" p="md">
                                <Text size="xs" c="dimmed" fw={500} mb={4}>
                                    Preview Keluhan
                                </Text>
                                <Text size="sm" fw={500}>
                                    {hasComplaint ? patientData.complaint : 'Tidak ada keluhan'}
                                </Text>
                            </Card>

                            {/* Warning Alert */}
                            {hasComplaint && (
                                <Alert
                                    color="yellow"
                                    icon={<IconInfoCircle size={18} />}
                                    radius="md"
                                    styles={{
                                        root: {
                                            backgroundColor: '#fef3c7',
                                            borderColor: '#fcd34d',
                                        },
                                        message: { color: '#92400e' },
                                    }}
                                >
                                    {patientData.complaint}. Pasien sedang hamil. Pasien memiliki
                                    riwayat penyakit pribadi 348.989p. Asma tidak spesifik. Pasien
                                    tidak memiliki riwayat penyakit keluarga.
                                </Alert>
                            )}
                        </Stack>
                    ) : (
                        /* Tab Assessment Awal: hanya tampilkan Warning Alert */
                        hasComplaint && (
                            <Alert
                                color="yellow"
                                icon={<IconInfoCircle size={18} />}
                                radius="md"
                                style={{ height: '100%' }}
                                styles={{
                                    root: {
                                        backgroundColor: '#fef3c7',
                                        borderColor: '#fcd34d',
                                    },
                                    message: { color: '#92400e' },
                                }}
                            >
                                {patientData.complaint}. Pasien sedang hamil. Pasien memiliki
                                riwayat penyakit pribadi 348.989p. Asma tidak spesifik. Pasien
                                tidak memiliki riwayat penyakit keluarga.
                            </Alert>
                        )
                    )}
                </Box>
            </Group>
        </div>
    );
}