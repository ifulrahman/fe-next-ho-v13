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
    consultationId: string;
}

interface PaymentDetail {
    serviceName: string;
    price: number;
}

export default function Pembayaran({ consultationId }: PembayaranProps) {
    const [opened, { open, close }] = useDisclosure(false);

    // State untuk data pembayaran
    const [services, setServices] = useState<PaymentDetail[]>([]);
    const [discount, setDiscount] = useState<number>(0);
    const [tempDiscount, setTempDiscount] = useState<number>(0);
    const [loading, setLoading] = useState(true);

    // Perhitungan otomatis
    const subtotal = services.reduce((sum, service) => sum + service.price, 0);
    const total = subtotal - discount;

    // Format currency Indonesia
    const formatCurrency = useCallback((amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 2,
        }).format(amount);
    }, []);

    // Fetch data pembayaran
    useEffect(() => {
        const fetchPaymentData = async () => {
            try {
                setLoading(true);
                // TODO: Replace dengan actual API call
                // const response = await fetch(`/api/consultations/${consultationId}/payment`);
                // const data = await response.json();

                // Dummy data untuk demo
                const dummyData: PaymentDetail[] = [
                    { serviceName: 'Layanan Buang Kaki', price: 150000 },
                    // Tambahkan layanan lain jika ada
                ];

                setServices(dummyData);
                setDiscount(0); // Set dari API jika ada diskon tersimpan

            } catch (error) {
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

        if (consultationId) {
            fetchPaymentData();
        }
    }, [consultationId]);

    // Handler untuk buka modal ubah diskon
    const handleOpenDiscountModal = () => {
        setTempDiscount(discount);
        open();
    };

    // Handler untuk simpan diskon
    const handleSaveDiscount = () => {
        // Validasi: diskon tidak boleh lebih dari subtotal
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
        // await fetch(`/api/consultations/${consultationId}/discount`, {
        //     method: 'PATCH',
        //     body: JSON.stringify({ discount: tempDiscount })
        // });
    };

    // Handler untuk batal ubah diskon
    const handleCancelDiscount = () => {
        setTempDiscount(discount);
        close();
    };

    // Handler untuk keyboard (Enter = Simpan)
    const handleKeyDown = (event: React.KeyboardEvent) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            handleSaveDiscount();
        }
    };

    return (
        <Stack gap="md">
            {/* Alert Info */}
            <Alert
                color="blue"
                icon={<IconInfoCircle />}
                title="Informasi"
                radius="md"
            >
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
                styles={{
                    input: {
                        cursor: 'default',
                    },
                }}
            />

            {/* Rincian Pembayaran Card */}
            <Card withBorder radius="md" p="lg">
                <Stack gap="sm">
                    {/* Daftar Layanan */}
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

                    {/* Subtotal */}
                    {!loading && services.length > 0 && (
                        <>
                            <Group
                                justify="space-between"
                                pt="xs"
                                style={{ borderTop: '1px solid #dee2e6' }}
                            >
                                <Text fw={600} size="sm">
                                    Subtotal
                                </Text>
                                <Text fw={600} size="sm">
                                    {formatCurrency(subtotal)}
                                </Text>
                            </Group>

                            {/* Diskon Dokter */}
                            <Group justify="space-between">
                                <Text size="sm">Diskon Dokter</Text>
                                <Text c="green" size="sm">
                                    - {formatCurrency(discount)}
                                </Text>
                            </Group>

                            {/* Total */}
                            <Group
                                justify="space-between"
                                pt="xs"
                                style={{ borderTop: '1px solid #dee2e6' }}
                            >
                                <Text fw={700} size="sm">
                                    Total
                                </Text>
                                <Text fw={700} size="sm">
                                    {formatCurrency(total)}
                                </Text>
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
                    {/* Info Alert */}
                    <Alert
                        color="cyan"
                        icon={<IconInfoCircle />}
                        radius="md"
                        variant="light"
                    >
                        Pemberian diskon kepada pasien akan dibebankan pada bagi hasil yang
                        diterima oleh dokter
                    </Alert>

                    {/* Input Diskon */}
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

                    {/* Info Batas Diskon */}
                    <Text size="xs" c="dimmed">
                        <IconInfoCircle size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                        Batas pemberian diskon layanan adalah sebesar {formatCurrency(subtotal)}
                    </Text>

                    {/* Action Buttons */}
                    <Group justify="flex-end" gap="sm" mt="md">
                        <Button
                            variant="outline"
                            color="red"
                            onClick={handleCancelDiscount}
                        >
                            Batal
                        </Button>
                        <Button
                            onClick={handleSaveDiscount}
                            styles={{
                                root: {
                                    backgroundColor: '#02626b',
                                    color: 'white',
                                    '&:hover': {
                                        backgroundColor: '#014d54',
                                    },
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