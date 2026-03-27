'use client';

import { useState, useEffect } from 'react';
import { Box, Stack } from '@mantine/core';

// Import semua 12 tab components
import RekamMedis from '../../tabs/RekamMedis';
import CekVital from '../../tabs/CekVital';
import AssessmentAwal from '../../tabs/AssessmentAwal';
import Hasil from '../../tabs/Hasil';
import ResepDokter from '../../tabs/ResepDokter';
import ANC from '../../tabs/ANC';
import INC from '../../tabs/INC';
import PNC from '../../tabs/PNC';
import Rujukan from '../../tabs/Rujukan';
import Surat from '../../tabs/Surat';
import Lainnya from '../../tabs/Lainnya';
import Pembayaran from '../../tabs/Pembayaran';

interface KonsultasiTabProps {
    queueNumber: string;
}

const SUB_TABS = [
    { value: 'rekam-medis', label: 'Rekam Medis', component: RekamMedis },
    { value: 'cek-vital', label: 'Cek Vital', component: CekVital },
    { value: 'assessment', label: 'Assessment', component: AssessmentAwal },
    { value: 'hasil', label: 'Hasil', component: Hasil },
    { value: 'resep-dokter', label: 'Resep Dokter dan BMHP', component: ResepDokter },
    { value: 'anc', label: 'ANC', component: ANC },
    { value: 'inc', label: 'INC', component: INC },
    { value: 'pnc', label: 'PNC', component: PNC },
    { value: 'rujukan', label: 'Rujukan', component: Rujukan },
    { value: 'surat', label: 'Surat', component: Surat },
    { value: 'lainnya', label: 'Lainnya', component: Lainnya },
    { value: 'pembayaran', label: 'Pembayaran', component: Pembayaran },
];

export default function KonsultasiTab({ queueNumber }: KonsultasiTabProps) {
    const [activeSubTab, setActiveSubTab] = useState('rekam-medis');

    // Baca localStorage untuk auto-switch sub-tab setelah redirect dari tambah-pertanyaan
    useEffect(() => {
        if (typeof window === 'undefined') {return;}
        const savedSubTab = localStorage.getItem('konsultasiActiveSubTab');
        if (savedSubTab) {
            setActiveSubTab(savedSubTab);
            // Hapus setelah dipakai agar tidak mempengaruhi navigasi berikutnya
            localStorage.removeItem('konsultasiActiveSubTab');
        }
    }, []);

    const ActiveComponent = SUB_TABS.find((t) => t.value === activeSubTab)?.component;

    return (
        <Stack gap={0}>
            {/* TAB NAVIGATION */}
            <Box
                mb="lg"
                style={{ borderBottom: '2px solid #e9ecef' }}
            >
                <Box style={{ display: 'flex', flexWrap: 'wrap', gap: 0 }}>
                    {SUB_TABS.map((tab) => (
                        <Box
                            key={tab.value}
                            component="button"
                            onClick={() => setActiveSubTab(tab.value)}
                            style={{
                                padding: '10px 0',
                                marginRight: '24px',
                                fontSize: '14px',
                                fontWeight: activeSubTab === tab.value ? 600 : 500,
                                color: activeSubTab === tab.value ? '#02626b' : '#adb5bd',
                                backgroundColor: 'transparent',
                                border: 'none',
                                borderBottom: activeSubTab === tab.value
                                    ? '2px solid #02626b'
                                    : '2px solid transparent',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                outline: 'none',
                            }}
                            onMouseEnter={(e) => {
                                if (activeSubTab !== tab.value) {
                                    e.currentTarget.style.color = '#495057';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (activeSubTab !== tab.value) {
                                    e.currentTarget.style.color = '#adb5bd';
                                }
                            }}
                        >
                            {tab.label}
                        </Box>
                    ))}
                </Box>
            </Box>

            {/* TAB CONTENT */}
            <Box pt="md">
                {ActiveComponent && <ActiveComponent queueNumber={queueNumber} consultationId="" />}
            </Box>
        </Stack>
    );
}