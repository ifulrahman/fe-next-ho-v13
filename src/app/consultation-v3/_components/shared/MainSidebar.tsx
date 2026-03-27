'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useState } from 'react';
import {
    Avatar,
    Box,
    Button,
    Collapse,
    Group,
    Stack,
    Text,
    Tooltip,
} from '@mantine/core';
import {
    IconHome,
    IconCalendar,
    IconFileText,
    IconHistory,
    IconShoppingCart,
    IconFlask,
    IconMicroscope,
    IconPresentationAnalytics,
    IconSchool,
    IconBook,
    IconUsers,
    IconSettings,
    IconUserCircle,
    IconChevronDown,
    IconChevronRight,
} from '@tabler/icons-react';

interface MainSidebarProps {
    collapsed?: boolean;
}

export default function MainSidebar({ collapsed = false }: MainSidebarProps) {
    const router = useRouter();
    const pathname = usePathname();

    const [menuExpanded, setMenuExpanded] = useState(true);
    const [labExpanded, setLabExpanded] = useState(true);
    const [servisExpanded, setServisExpanded] = useState(true);
    const [akunExpanded, setAkunExpanded] = useState(true);

    const isActive = (path: string) => {
        return pathname === path || pathname.startsWith(path);
    };

    const getButtonStyles = (path: string) => ({
        root: {
            color: isActive(path) ? '#02626b' : '#495057',
            fontWeight: isActive(path) ? 600 : 500,
            backgroundColor: isActive(path) ? '#e6f7f5' : 'transparent',
            '&:hover': {
                backgroundColor: isActive(path) ? '#e6f7f5' : '#f8f9fa',
            },
        },
    });

    return (
        <Box
            style={{
                width: collapsed ? 70 : 240,
                backgroundColor: 'white',
                borderRight: '1px solid #e9ecef',
                overflowY: 'auto',
                overflowX: 'hidden',
                height: '100vh',
                minHeight: '100vh',
                maxHeight: '100vh',
                position: 'sticky',
                top: 0,
                transition: 'width 0.3s ease',
            }}
        >
            <Stack gap={0} p={collapsed ? 'xs' : 'md'}>
                {/* User Profile */}
                {!collapsed ? (
                    <Group gap="sm" mb="xl">
                        <Avatar
                            src="https://static.vecteezy.com/system/resources/previews/045/711/185/non_2x/male-profile-picture-placeholder-for-social-media-forum-dating-site-chat-operator-design-social-profile-template-default-avatar-icon-flat-style-free-vector.jpg"
                            size={40}
                            radius="xl"
                            style={{ border: '2px solid #02626b' }}
                        />
                        <div>
                            <Text size="sm" fw={600} c="#02626b">
                                Halo, dr Nahda!
                            </Text>
                        </div>
                    </Group>
                ) : (
                    <Box mb="xl" style={{ textAlign: 'center' }}>
                        <Tooltip label="dr Nahda" position="right">
                            <Avatar
                                src="https://static.vecteezy.com/system/resources/previews/045/711/185/non_2x/male-profile-picture-placeholder-for-social-media-forum-dating-site-chat-operator-design-social-profile-template-default-avatar-icon-flat-style-free-vector.jpg"
                                size={40}
                                radius="xl"
                                style={{ border: '2px solid #02626b' }}
                            />
                        </Tooltip>
                    </Box>
                )}

                {/* Beranda */}
                <Tooltip label={collapsed ? 'Beranda' : ''} position="right" disabled={!collapsed}>
                    <Button
                        variant="subtle"
                        leftSection={<IconHome size={20} />}
                        justify={collapsed ? 'center' : 'flex-start'}
                        fullWidth
                        mb="xs"
                        styles={getButtonStyles('/')}
                        onClick={() => router.push('/')}
                    >
                        {!collapsed && 'Beranda'}
                    </Button>
                </Tooltip>

                {/* Menu Section */}
                <Box mb="md">
                    {!collapsed && (
                        <Button
                            variant="subtle"
                            rightSection={
                                menuExpanded ? <IconChevronDown size={16} /> : <IconChevronRight size={16} />
                            }
                            justify="space-between"
                            fullWidth
                            onClick={() => setMenuExpanded(!menuExpanded)}
                            styles={{
                                root: {
                                    color: '#212529',
                                    fontWeight: 600,
                                    padding: '8px 12px',
                                },
                            }}
                        >
                            Menu
                        </Button>
                    )}

                    <Collapse in={!collapsed && menuExpanded}>
                        <Stack gap={4} mt="xs" pl={collapsed ? 0 : 'sm'}>
                            <Tooltip label={collapsed ? 'Jadwal' : ''} position="right" disabled={!collapsed}>
                                <Button
                                    variant="subtle"
                                    leftSection={<IconCalendar size={18} />}
                                    justify={collapsed ? 'center' : 'flex-start'}
                                    fullWidth
                                    styles={getButtonStyles('/jadwal')}
                                    onClick={() => router.push('/jadwal')}
                                >
                                    {!collapsed && 'Jadwal'}
                                </Button>
                            </Tooltip>

                            <Tooltip label={collapsed ? 'Antrean' : ''} position="right" disabled={!collapsed}>
                                <Button
                                    variant="subtle"
                                    leftSection={<IconFileText size={18} />}
                                    justify={collapsed ? 'center' : 'flex-start'}
                                    fullWidth
                                    styles={getButtonStyles('/consultation-v3')}
                                    onClick={() => router.push('/consultation-v3')}
                                >
                                    {!collapsed && 'Antrean'}
                                </Button>
                            </Tooltip>

                            <Tooltip label={collapsed ? 'Master Surat' : ''} position="right" disabled={!collapsed}>
                                <Button
                                    variant="subtle"
                                    leftSection={<IconFileText size={18} />}
                                    justify={collapsed ? 'center' : 'flex-start'}
                                    fullWidth
                                    styles={getButtonStyles('/master-surat')}
                                    onClick={() => router.push('/master-surat')}
                                >
                                    {!collapsed && 'Master Surat'}
                                </Button>
                            </Tooltip>

                            <Tooltip label={collapsed ? 'Riwayat Konsultasi' : ''} position="right" disabled={!collapsed}>
                                <Button
                                    variant="subtle"
                                    leftSection={<IconHistory size={18} />}
                                    justify={collapsed ? 'center' : 'flex-start'}
                                    fullWidth
                                    styles={getButtonStyles('/riwayat-konsultasi')}
                                    onClick={() => router.push('/riwayat-konsultasi')}
                                >
                                    {!collapsed && 'Riwayat Konsultasi'}
                                </Button>
                            </Tooltip>

                            <Tooltip label={collapsed ? 'Marketplace' : ''} position="right" disabled={!collapsed}>
                                <Button
                                    variant="subtle"
                                    leftSection={<IconShoppingCart size={18} />}
                                    justify={collapsed ? 'center' : 'flex-start'}
                                    fullWidth
                                    styles={getButtonStyles('/marketplace')}
                                    onClick={() => router.push('/marketplace')}
                                >
                                    {!collapsed && 'Marketplace'}
                                </Button>
                            </Tooltip>
                        </Stack>
                    </Collapse>

                    {/* Collapsed mode - always show icons */}
                    {collapsed && (
                        <Stack gap={4} mt="xs">
                            <Tooltip label="Jadwal" position="right">
                                <Button
                                    variant="subtle"
                                    leftSection={<IconCalendar size={18} />}
                                    justify="center"
                                    fullWidth
                                    styles={getButtonStyles('/jadwal')}
                                    onClick={() => router.push('/jadwal')}
                                />
                            </Tooltip>

                            <Tooltip label="Antrean" position="right">
                                <Button
                                    variant="subtle"
                                    leftSection={<IconFileText size={18} />}
                                    justify="center"
                                    fullWidth
                                    styles={getButtonStyles('/consultation-v3')}
                                    onClick={() => router.push('/consultation-v3')}
                                />
                            </Tooltip>

                            <Tooltip label="Master Surat" position="right">
                                <Button
                                    variant="subtle"
                                    leftSection={<IconFileText size={18} />}
                                    justify="center"
                                    fullWidth
                                    styles={getButtonStyles('/master-surat')}
                                    onClick={() => router.push('/master-surat')}
                                />
                            </Tooltip>

                            <Tooltip label="Riwayat Konsultasi" position="right">
                                <Button
                                    variant="subtle"
                                    leftSection={<IconHistory size={18} />}
                                    justify="center"
                                    fullWidth
                                    styles={getButtonStyles('/riwayat-konsultasi')}
                                    onClick={() => router.push('/riwayat-konsultasi')}
                                />
                            </Tooltip>

                            <Tooltip label="Marketplace" position="right">
                                <Button
                                    variant="subtle"
                                    leftSection={<IconShoppingCart size={18} />}
                                    justify="center"
                                    fullWidth
                                    styles={getButtonStyles('/marketplace')}
                                    onClick={() => router.push('/marketplace')}
                                />
                            </Tooltip>
                        </Stack>
                    )}
                </Box>

                {/* Laboratorium Section */}
                <Box mb="md">
                    {!collapsed && (
                        <Button
                            variant="subtle"
                            rightSection={
                                labExpanded ? <IconChevronDown size={16} /> : <IconChevronRight size={16} />
                            }
                            justify="space-between"
                            fullWidth
                            onClick={() => setLabExpanded(!labExpanded)}
                            styles={{
                                root: {
                                    color: '#212529',
                                    fontWeight: 600,
                                    padding: '8px 12px',
                                },
                            }}
                        >
                            Laboratorium
                        </Button>
                    )}

                    <Collapse in={!collapsed && labExpanded}>
                        <Stack gap={4} mt="xs" pl="sm">
                            <Button
                                variant="subtle"
                                leftSection={<IconFlask size={18} />}
                                justify="flex-start"
                                fullWidth
                                styles={getButtonStyles('/laboratorium/antrean')}
                            >
                                Antrean
                            </Button>

                            <Button
                                variant="subtle"
                                leftSection={<IconMicroscope size={18} />}
                                justify="flex-start"
                                fullWidth
                                styles={getButtonStyles('/laboratorium/hasil-lab')}
                            >
                                Hasil Lab
                            </Button>
                        </Stack>
                    </Collapse>

                    {collapsed && (
                        <Stack gap={4} mt="xs">
                            <Tooltip label="Antrean Lab" position="right">
                                <Button
                                    variant="subtle"
                                    leftSection={<IconFlask size={18} />}
                                    justify="center"
                                    fullWidth
                                    styles={getButtonStyles('/laboratorium/antrean')}
                                />
                            </Tooltip>

                            <Tooltip label="Hasil Lab" position="right">
                                <Button
                                    variant="subtle"
                                    leftSection={<IconMicroscope size={18} />}
                                    justify="center"
                                    fullWidth
                                    styles={getButtonStyles('/laboratorium/hasil-lab')}
                                />
                            </Tooltip>
                        </Stack>
                    )}
                </Box>

                {/* Servis Dokter Section */}
                <Box mb="md">
                    {!collapsed && (
                        <Button
                            variant="subtle"
                            rightSection={
                                servisExpanded ? <IconChevronDown size={16} /> : <IconChevronRight size={16} />
                            }
                            justify="space-between"
                            fullWidth
                            onClick={() => setServisExpanded(!servisExpanded)}
                            styles={{
                                root: {
                                    color: '#212529',
                                    fontWeight: 600,
                                    padding: '8px 12px',
                                },
                            }}
                        >
                            Servis Dokter
                        </Button>
                    )}

                    <Collapse in={!collapsed && servisExpanded}>
                        <Stack gap={4} mt="xs" pl="sm">
                            <Button
                                variant="subtle"
                                leftSection={<IconPresentationAnalytics size={18} />}
                                justify="flex-start"
                                fullWidth
                                styles={getButtonStyles('/servis-dokter/skp-ppds')}
                            >
                                SKP dan PPDS Online
                            </Button>

                            <Button
                                variant="subtle"
                                leftSection={<IconSchool size={18} />}
                                justify="flex-start"
                                fullWidth
                                styles={getButtonStyles('/servis-dokter/webinar')}
                            >
                                Webinar dan Seminar
                            </Button>

                            <Button
                                variant="subtle"
                                leftSection={<IconBook size={18} />}
                                justify="flex-start"
                                fullWidth
                                styles={getButtonStyles('/servis-dokter/journal-bot')}
                            >
                                Journal Bot
                            </Button>
                        </Stack>
                    </Collapse>

                    {collapsed && (
                        <Stack gap={4} mt="xs">
                            <Tooltip label="SKP dan PPDS Online" position="right">
                                <Button
                                    variant="subtle"
                                    leftSection={<IconPresentationAnalytics size={18} />}
                                    justify="center"
                                    fullWidth
                                    styles={getButtonStyles('/servis-dokter/skp-ppds')}
                                />
                            </Tooltip>

                            <Tooltip label="Webinar dan Seminar" position="right">
                                <Button
                                    variant="subtle"
                                    leftSection={<IconSchool size={18} />}
                                    justify="center"
                                    fullWidth
                                    styles={getButtonStyles('/servis-dokter/webinar')}
                                />
                            </Tooltip>

                            <Tooltip label="Journal Bot" position="right">
                                <Button
                                    variant="subtle"
                                    leftSection={<IconBook size={18} />}
                                    justify="center"
                                    fullWidth
                                    styles={getButtonStyles('/servis-dokter/journal-bot')}
                                />
                            </Tooltip>
                        </Stack>
                    )}
                </Box>

                {/* Akun Section */}
                <Box>
                    {!collapsed && (
                        <Button
                            variant="subtle"
                            rightSection={
                                akunExpanded ? <IconChevronDown size={16} /> : <IconChevronRight size={16} />
                            }
                            justify="space-between"
                            fullWidth
                            onClick={() => setAkunExpanded(!akunExpanded)}
                            styles={{
                                root: {
                                    color: '#212529',
                                    fontWeight: 600,
                                    padding: '8px 12px',
                                },
                            }}
                        >
                            Akun
                        </Button>
                    )}

                    <Collapse in={!collapsed && akunExpanded}>
                        <Stack gap={4} mt="xs" pl="sm">
                            <Button
                                variant="subtle"
                                leftSection={<IconUsers size={18} />}
                                justify="flex-start"
                                fullWidth
                                styles={getButtonStyles('/akun/sub-akun')}
                            >
                                Sub Akun
                            </Button>

                            <Button
                                variant="subtle"
                                leftSection={<IconSettings size={18} />}
                                justify="flex-start"
                                fullWidth
                                styles={getButtonStyles('/akun/pengaturan')}
                            >
                                Pengaturan
                            </Button>

                            <Button
                                variant="subtle"
                                leftSection={<IconUserCircle size={18} />}
                                justify="flex-start"
                                fullWidth
                                styles={getButtonStyles('/akun/profil')}
                            >
                                Profil
                            </Button>
                        </Stack>
                    </Collapse>

                    {collapsed && (
                        <Stack gap={4} mt="xs">
                            <Tooltip label="Sub Akun" position="right">
                                <Button
                                    variant="subtle"
                                    leftSection={<IconUsers size={18} />}
                                    justify="center"
                                    fullWidth
                                    styles={getButtonStyles('/akun/sub-akun')}
                                />
                            </Tooltip>

                            <Tooltip label="Pengaturan" position="right">
                                <Button
                                    variant="subtle"
                                    leftSection={<IconSettings size={18} />}
                                    justify="center"
                                    fullWidth
                                    styles={getButtonStyles('/akun/pengaturan')}
                                />
                            </Tooltip>

                            <Tooltip label="Profil" position="right">
                                <Button
                                    variant="subtle"
                                    leftSection={<IconUserCircle size={18} />}
                                    justify="center"
                                    fullWidth
                                    styles={getButtonStyles('/akun/profil')}
                                />
                            </Tooltip>
                        </Stack>
                    )}
                </Box>
            </Stack>
        </Box>
    );
}