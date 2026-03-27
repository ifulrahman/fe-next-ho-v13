'use client';

import { useState } from 'react';
import { Paper, Tabs } from '@mantine/core';
import FooterButtons from '../shared/FooterButtons';

// Import tab components
import RekamMedis from '../tabs/RekamMedis';
import AssessmentAwal from '../tabs/AssessmentAwal';
import Hasil from '../tabs/Hasil';
import ResepDokter from '../tabs/ResepDokter';
import Dokumen from '../tabs/Dokumen';
import Rujukan from '../tabs/Rujukan';
import PesanTerjadwal from '../tabs/PesanTerjadwal';
import Pembayaran from '../tabs/Pembayaran';

interface ConsultationContentProps {
  consultationId: string;
  onSimpan?: () => void;
  onAkhiri?: () => void;
}

export default function ConsultationContent({
  consultationId,
  onSimpan,
  onAkhiri,
}: ConsultationContentProps) {
  const [activeTab, setActiveTab] = useState('rekam-medis');

  const tabs = [
    { value: 'rekam-medis', label: 'Rekam Medis', component: RekamMedis },
    { value: 'assessment-awal', label: 'Assessment Awal', component: AssessmentAwal },
    { value: 'hasil', label: 'Hasil', component: Hasil },
    { value: 'resep-dokter-dan-bmhp', label: 'Resep Dokter dan BMHP', component: ResepDokter },
    { value: 'dokumen', label: 'Dokumen', component: Dokumen },
    { value: 'rujukan', label: 'Rujukan', component: Rujukan },
    { value: 'pesan-terjadwal', label: 'Pesan Terjadwal', component: PesanTerjadwal },
    { value: 'pembayaran', label: 'Pembayaran', component: Pembayaran },
  ];

  const ActiveComponent = tabs.find((t) => t.value === activeTab)?.component;

  return (
    <Paper withBorder radius="md" shadow="sm">
      <Tabs
        value={activeTab}
        onChange={(value) => setActiveTab(value || 'rekam-medis')}
        variant="default"
        color="#02626b"
        styles={{
          tab: {
            padding: '16px 12px',
            fontSize: '14px',
            fontWeight: 500,
            color: '#868e96',
            '&[data-active]': {
              color: '#02626b',
              fontWeight: 600,
              borderBottomWidth: '3px',
              borderBottomColor: '#02626b',
            },
            '&:hover': {
              backgroundColor: 'transparent',
              borderBottomColor: '#02626b',
            },
          },
          list: {
            borderBottom: '1px solid #dee2e6',
          },
        }}
      >
        <Tabs.List grow>
          {tabs.map((tab) => (
            <Tabs.Tab key={tab.value} value={tab.value}>
              {tab.label}
            </Tabs.Tab>
          ))}
        </Tabs.List>

        <Tabs.Panel value={activeTab} pt="md" p="lg">
          {ActiveComponent && (
            <ActiveComponent consultationId={consultationId} />
          )}

          <FooterButtons onAkhiri={onAkhiri} onSimpan={onSimpan} />
        </Tabs.Panel>
      </Tabs>
    </Paper>
  );
}