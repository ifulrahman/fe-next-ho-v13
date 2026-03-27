'use client';

import { useRouter } from 'next/navigation';
import {
    ActionIcon,
    Badge,
    Box,
    Group,
    Menu,
    Modal,
    Paper,
    Stack,
    Text,
    Button,
} from '@mantine/core';
import {
    IconArrowLeft,
    IconInfoCircle,
    IconDotsVertical,
    IconLogin,
    IconSpeakerphone,
    IconReceipt,
    IconPlayerSkipForward,
    IconBan,
    IconCheck,
} from '@tabler/icons-react';
import { useState } from 'react';

interface Queue {
    queueNumber: string;
    name: string;
    doctor: string;
    service: string;
    date: string;
    location: string;
    status: string;
    statusColor: string;
    secondaryStatus?: string;
    secondaryStatusColor?: string;
}

interface QueueSidebarListProps {
    queues: Queue[];
    activeQueueNumber: string;
    onQueueSelect: (queueNumber: string) => void;
}

const MENU_ITEMS = [
    { key: 'check-in', label: 'Check-In', icon: IconLogin },
    { key: 'panggil', label: 'Panggil', icon: IconSpeakerphone },
    { key: 'perkiraan-biaya', label: 'Perkiraan Biaya', icon: IconReceipt },
    { key: 'lewati', label: 'Lewati', icon: IconPlayerSkipForward },
    { key: 'batalkan', label: 'Batalkan', icon: IconBan, color: 'red' },
];

export default function QueueSidebarList({
    queues,
    activeQueueNumber,
    onQueueSelect,
}: QueueSidebarListProps) {
    const router = useRouter();

    const [successModal, setSuccessModal] = useState({
        opened: false,
        message: '',
    });

    const handleMenuAction = (actionLabel: string, queueNumber: string) => {
        setSuccessModal({
            opened: true,
            message: `Berhasil klik ${actionLabel} untuk antrean ${queueNumber}`,
        });
    };

    return (
        <>
            <Paper
                style={{
                    width: '100%',
                    backgroundColor: '#f8f9fa',
                    borderRight: '1px solid #e9ecef',
                    overflowY: 'auto',
                    height: '100%',
                }}
                radius={0}
            >
                {/* Header */}
                <Box
                    p="md"
                    style={{
                        borderBottom: '2px solid #dee2e6',
                        backgroundColor: 'white',
                        position: 'sticky',
                        top: 0,
                        zIndex: 10,
                    }}
                >
                    <Group align="center" justify="center" style={{ position: 'relative' }} mb="xs">
                        <ActionIcon
                            variant="subtle"
                            color="gray"
                            onClick={() => router.push('/consultation-v3')}
                            style={{ position: 'absolute', left: 0 }}
                        >
                            <IconArrowLeft size={20} />
                        </ActionIcon>
                        <Text size="md" fw={700} c="#02626b">
                            Antrean Layanan
                        </Text>
                    </Group>
                </Box>

                {/* Queue List */}
                <Stack gap={0}>
                    {queues.map((queue) => {
                        const isActive = queue.queueNumber === activeQueueNumber;
                        return (
                            <Box
                                key={queue.queueNumber}
                                onClick={() => onQueueSelect(queue.queueNumber)}
                                style={{
                                    padding: '12px',
                                    cursor: 'pointer',
                                    backgroundColor: isActive ? 'white' : 'transparent',
                                    borderLeft: isActive
                                        ? '4px solid #02626b'
                                        : '4px solid transparent',
                                    borderBottom: '1px solid #e9ecef',
                                    transition: 'all 0.2s',
                                    position: 'relative',
                                }}
                                onMouseEnter={(e) => {
                                    if (!isActive) {
                                        e.currentTarget.style.backgroundColor = '#e6f7f5';
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (!isActive) {
                                        e.currentTarget.style.backgroundColor = 'transparent';
                                    }
                                }}
                            >
                                <Stack gap={6}>
                                    {/* Badges + Titik tiga pojok kanan atas */}
                                    <Group justify="space-between" align="center" wrap="nowrap">
                                        <Group gap={4} style={{ flex: 1, minWidth: 0 }}>
                                            <Badge
                                                size="xs"
                                                color={queue.statusColor}
                                                variant="filled"
                                                radius="sm"
                                                tt="none"
                                            >
                                                {queue.status}
                                            </Badge>
                                            {queue.secondaryStatus && (
                                                <Badge
                                                    size="xs"
                                                    color={queue.secondaryStatusColor}
                                                    variant="filled"
                                                    radius="sm"
                                                    tt="none"
                                                >
                                                    {queue.secondaryStatus}
                                                </Badge>
                                            )}
                                        </Group>

                                        <Menu position="bottom-end" shadow="md" width={180}>
                                            <Menu.Target>
                                                <ActionIcon
                                                    variant="subtle"
                                                    color="dark"
                                                    size="lg"
                                                    onClick={(e) => e.stopPropagation()}
                                                    style={{ flexShrink: 0 }}
                                                >
                                                    <IconDotsVertical size={20} color="#212529" />
                                                </ActionIcon>
                                            </Menu.Target>
                                            <Menu.Dropdown onClick={(e) => e.stopPropagation()}>
                                                {MENU_ITEMS.map((item) => (
                                                    <Menu.Item
                                                        key={item.key}
                                                        leftSection={<item.icon size={14} />}
                                                        color={item.color}
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleMenuAction(item.label, queue.queueNumber);
                                                        }}
                                                    >
                                                        {item.label}
                                                    </Menu.Item>
                                                ))}
                                            </Menu.Dropdown>
                                        </Menu>
                                    </Group>

                                    {/* Nama antrean */}
                                    <Text
                                        size="sm"
                                        fw={isActive ? 700 : 600}
                                        c={isActive ? '#02626b' : '#495057'}
                                        lineClamp={1}
                                    >
                                        {queue.queueNumber} | {queue.name}
                                    </Text>

                                    <div>
                                        <Text size="xs" c="dimmed" lineClamp={1}>
                                            <IconInfoCircle
                                                size={12}
                                                style={{ display: 'inline', marginRight: 4 }}
                                            />
                                            {queue.doctor}
                                        </Text>
                                        <Text size="xs" c="dimmed" lineClamp={1}>
                                            {queue.service}
                                        </Text>
                                    </div>

                                    <Group gap={4}>
                                        <Text size="xs" c="dimmed">
                                            {queue.date}
                                        </Text>
                                        <Text size="xs" c="dimmed">
                                            | {queue.location}
                                        </Text>
                                    </Group>
                                </Stack>
                            </Box>
                        );
                    })}
                </Stack>
            </Paper>

            {/* Success Modal */}
            <Modal
                opened={successModal.opened}
                onClose={() => setSuccessModal({ opened: false, message: '' })}
                centered
                withCloseButton={false}
                size="sm"
                padding="xl"
                radius="lg"
            >
                <Stack align="center" gap="lg">
                    <Box
                        style={{
                            width: 64,
                            height: 64,
                            borderRadius: '50%',
                            backgroundColor: '#e6f7f5',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <IconCheck size={36} stroke={2.5} color="#02626b" />
                    </Box>

                    <Text size="md" fw={600} ta="center" c="#02626b">
                        {successModal.message}
                    </Text>

                    <Button
                        variant="filled"
                        color="#02626b"
                        size="md"
                        radius="md"
                        fullWidth
                        onClick={() => setSuccessModal({ opened: false, message: '' })}
                    >
                        OK
                    </Button>
                </Stack>
            </Modal>
        </>
    );
}