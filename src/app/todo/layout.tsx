'use client';

import { AppShell } from "@mantine/core";

export default function TodoLayout({
    children,
  }: Readonly<React.PropsWithChildren>) {
    return (
        <AppShell header={{ height: 60 }}>
            <AppShell.Header>
                HealthyOne
            </AppShell.Header>
            <AppShell.Main>{children}</AppShell.Main>
        </AppShell>
    )
  }