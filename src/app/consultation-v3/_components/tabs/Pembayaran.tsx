'use client';

import {
    Alert,
    Button,
    Card,
    Group,
    Modal,
    NumberInput,
    Stack,
    Text,
    TextInput,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { notifications } from '@mantine/notifications';
import { IconCheck, IconInfoCircle, IconX } from '@tabler/icons-react';
import { useCallback, useEffect, useState } from 'react';

interface PembayaranProps {
    queueNumber: string;
}

interface PaymentDetail {
    serviceName: string;
    price: number;
}

export default function Pembayaran({ queueNumber }: PembayaranProps) {
    const [opened, { open, close }] = useDisclosure(false);

    const [services, setServices] = useState<PaymentDetail[]>([]);
    const [discount, setDiscount] = useState<number>(0);
    const [tempDiscount, setTempDiscount] = useState<number>(0);
    const [loading, setLoading] = useState(true);

    const subtotal = services.reduce((sum, service) => sum + service.price, 0);
    const total = subtotal - discount;

    const formatCurrency = useCallback((amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 2,
        }).format(amount);
    }, []);

    useEffect(() => {
        const fetchPaymentData = async () => {
            try {
                setLoading(true);
                // TODO: ganti dengan actual API call
                // const response = await fetch(`/api/consultations/${queueNumber}/payment`);
                // const data = await response.json();

                // Dummy data
                const dummyData: PaymentDetail[] = [
                    { serviceName: 'Layanan Konsultasi Dokter', price: 150000 },
                    { serviceName: 'Tindakan USG', price: 55000 },
                    { serviceName: 'Obat Paracetamol 500mg', price: 25000 },
                ];

                setServices(dummyData);
                setDiscount(0);
            } catch {
                notifications.show({
                    title: 'Error',
                    message: 'Gagal memuat data pembayaran',
                    color: 'red',
                    icon: <IconX size={18} />,
                });
            } finally {
                setLoading(false);
            }
        };

        // FIX: Langsung panggil tanpa kondisi — tidak bergantung pada prop name
        fetchPaymentData();
    }, [queueNumber]);

    const handleOpenDiscountModal = () => {
        setTempDiscount(discount);
        open();
    };

    const handleSaveDiscount = () => {
        if (tempDiscount > subtotal) {
            notifications.show({
                title: 'Validasi Gagal',
                message: `Diskon tidak boleh lebih dari subtotal (${formatCurrency(subtotal)})`,
                color: 'red',
                icon: <IconX size={18} />,
            });
            return;
        }

        if (tempDiscount < 0) {
            notifications.show({
                title: 'Validasi Gagal',
                message: 'Diskon tidak boleh negatif',
                color: 'red',
                icon: <IconX size={18} />,
            });
            return;
        }

        setDiscount(tempDiscount);
        close();

        notifications.show({
            title: 'Berhasil',
            message: 'Diskon berhasil diubah',
            color: '#02626b',
            icon: <IconCheck size={18} />,
        });

        // TODO: Simpan ke backend
        // await fetch(`/api/consultations/${queueNumber}/discount`, {
        //     method: 'PATCH',
        //     body: JSON.stringify({ discount: tempDiscount })
        // });
    };

    const handleCancelDiscount = () => {
        setTempDiscount(discount);
        close();
    };

    const handleKeyDown = (event: React.KeyboardEvent) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            handleSaveDiscount();
        }
    };

    return (
        <Stack gap="md">
            {/* Alert Info */}
            <Alert color="blue" icon={<IconInfoCircle />} title="Informasi" radius="md">
                Simpan terlebih dahulu untuk mengetahui total pembayaran terbaru
            </Alert>

            {/* Total Pembayaran */}
            <TextInput
                label="Total Pembayaran"
                value={loading ? 'Loading...' : formatCurrency(total)}
                rightSection={
                    <Button
                        size="xs"
                        variant="subtle"
                        onClick={handleOpenDiscountModal}
                        disabled={loading || subtotal === 0}
                    >
                        Ubah Diskon
                    </Button>
                }
                rightSectionWidth={120}
                size="sm"
                readOnly
                styles={{ input: { cursor: 'default' } }}
            />

            {/* Rincian Pembayaran Card */}
            <Card withBorder radius="md" p="lg">
                <Stack gap="sm">
                    {loading ? (
                        <Text size="sm" c="dimmed">Loading data pembayaran...</Text>
                    ) : services.length === 0 ? (
                        <Text size="sm" c="dimmed">Belum ada layanan</Text>
                    ) : (
                        services.map((service, index) => (
                            <Group justify="space-between" key={index}>
                                <Text size="sm">{service.serviceName}</Text>
                                <Text size="sm">{formatCurrency(service.price)}</Text>
                            </Group>
                        ))
                    )}

                    {!loading && services.length > 0 && (
                        <>
                            <Group justify="space-between" pt="xs" style={{ borderTop: '1px solid #dee2e6' }}>
                                <Text fw={600} size="sm">Subtotal</Text>
                                <Text fw={600} size="sm">{formatCurrency(subtotal)}</Text>
                            </Group>

                            <Group justify="space-between">
                                <Text size="sm">Diskon Dokter</Text>
                                <Text c="green" size="sm">- {formatCurrency(discount)}</Text>
                            </Group>

                            <Group justify="space-between" pt="xs" style={{ borderTop: '1px solid #dee2e6' }}>
                                <Text fw={700} size="sm">Total</Text>
                                <Text fw={700} size="sm">{formatCurrency(total)}</Text>
                            </Group>
                        </>
                    )}
                </Stack>
            </Card>

            {/* Modal Ubah Diskon */}
            <Modal
                opened={opened}
                onClose={handleCancelDiscount}
                title={
                    <Group gap="xs">
                        <IconInfoCircle size={20} color="var(--mantine-color-blue-6)" />
                        <Text fw={600}>Ubah Diskon</Text>
                    </Group>
                }
                centered
                size="md"
            >
                <Stack gap="md">
                    <Alert color="cyan" icon={<IconInfoCircle />} radius="md" variant="light">
                        Pemberian diskon kepada pasien akan dibebankan pada bagi hasil yang
                        diterima oleh dokter
                    </Alert>

                    <NumberInput
                        label="Ubah Diskon"
                        placeholder="Masukkan nominal diskon"
                        value={tempDiscount}
                        onChange={(value) => setTempDiscount(Number(value) || 0)}
                        onKeyDown={handleKeyDown}
                        prefix="Rp"
                        thousandSeparator="."
                        decimalSeparator=","
                        hideControls
                        size="md"
                        min={0}
                        max={subtotal}
                    />

                    <Text size="xs" c="dimmed">
                        <IconInfoCircle size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                        Batas pemberian diskon layanan adalah sebesar {formatCurrency(subtotal)}
                    </Text>

                    <Group justify="flex-end" gap="sm" mt="md">
                        <Button variant="outline" color="red" onClick={handleCancelDiscount}>
                            Batal
                        </Button>
                        <Button
                            onClick={handleSaveDiscount}
                            styles={{
                                root: {
                                    backgroundColor: '#02626b',
                                    color: 'white',
                                    '&:hover': { backgroundColor: '#014d54' },
                                },
                            }}
                        >
                            Simpan
                        </Button>
                    </Group>
                </Stack>
            </Modal>
        </Stack>
    );
}