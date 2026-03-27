import { Metadata } from 'next';
import { MantineProvider } from '@mantine/core';
import { ModalsProvider } from '@mantine/modals';
import { Notifications } from '@mantine/notifications';
import theme from '../lib/mantine/theme';

import '../styles/globals.css';

import { SWRConfig } from 'swr';

// Import font Montserrat (cara terbaik & otomatis optimize)
import { Montserrat } from 'next/font/google';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  // variable: '--font-montserrat', // optional kalau mau pakai CSS var
});

export const metadata: Metadata = {
  title: 'Healthy One',
  description: 'Healthy One',
  robots: '/robots.txt',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<React.PropsWithChildren>) {
  return (
    <html lang="id">
      <body className={`${montserrat.className} antialiased`}>
        <MantineProvider theme={theme} forceColorScheme="light">
          <Notifications position="top-right" zIndex={9999} />
          <ModalsProvider>
            <SWRConfig
              value={{
                revalidateOnFocus: false,
                revalidateOnReconnect: false,
                errorRetryCount: 3,
              }}
            >
              {children}
            </SWRConfig>
          </ModalsProvider>
        </MantineProvider>
      </body>
    </html>
  );
}