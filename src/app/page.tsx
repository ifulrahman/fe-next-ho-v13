'use client';

import {
  AppShell,
  Button,
  Container,
  Group,
  Image,
  Paper,
  ScrollArea,
} from '@mantine/core';
import Welcome from './_components/welcome';

export default function LandingPage() {
  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 280, breakpoint: 'sm' }}
      footer={{ height: 60 }}
      padding="md"
    >
      {/* ================= NAVBAR TOP ================= */}
      <AppShell.Header>
        <Group
          h="100%"
          px="md"
          justify="space-between"
        >
          <Image
            src="/images/logo.png"
            w={96}
          />
          <Group>
            <Button variant="light">Login</Button>
          </Group>
        </Group>
      </AppShell.Header>

      {/* ================= SIDEBAR LEFT ================= */}
      <AppShell.Navbar p="md">
        {/* Sidebar Header */}
        <AppShell.Section>
          <div className="mb-2 font-bold">Sidebar</div>
        </AppShell.Section>

        {/* Sidebar Scroll Main */}
        <AppShell.Section
          grow
          component={ScrollArea}
          scrollbarSize={6}
        >
          <div className="space-y-2">
            <div>Menu item 1</div>
            <div>Menu item 2</div>
            <div>Menu item 3</div>
            <div>Menu item 4</div>
          </div>
        </AppShell.Section>
      </AppShell.Navbar>

      {/* ================= MAIN CONTENT ================= */}
      <AppShell.Main>
        <Container
          size="lg"
          py="xl"
        >
          <h1 className="mb-4 text-2xl font-bold">
            Welcome to Sample Landing Page
          </h1>
        </Container>
        <Container
          size="lg"
          py="xl"
        >
          {/* HERO */}
          <div className="py-20 text-center">
            <h1 className="mb-4 text-4xl font-bold">
              Build Beautiful UI Faster ⚡
            </h1>

            <p className="mx-auto mb-6 max-w-xl text-lg text-gray-600">
              Combine the power of Mantine components with Tailwind styling to
              create modern, responsive web applications effortlessly.
            </p>

            <Group justify="center">
              <Button
                variant="light"
                size="md"
                component="a"
                href="https://mantine.dev/core/package/"
                target="_blank"
                color="blue"
              >
                Documentation Mantine
              </Button>
              <Button
                variant="light"
                size="md"
                component="a"
                href="https://tailwindcss.com/docs/color"
                target="_blank"
                color="indigo"
              >
                Documentation Tailwind
              </Button>
            </Group>
          </div>
        </Container>

        <Container
          size="lg"
          py="xl"
        >
          <h2 className="mb-10 text-center text-3xl font-bold">
            Powerful Features
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <Paper
                radius="lg"
                p="xl"
                className="shadow-sm transition hover:shadow-md"
              >
                <h3 className="mb-2 text-xl font-semibold">Fast Development</h3>
                <p className="mb-2 text-gray-600">
                  Combine Mantine widgets and Tailwind utilities for rapid UI
                  building.
                </p>
              </Paper>
            </div>

            <div>
              <Paper
                radius="lg"
                p="xl"
                className="shadow-sm transition hover:shadow-md"
              >
                <h3 className="mb-2 text-xl font-semibold">Customizable</h3>
                <p className="text-gray-600">
                  Style everything easily with Tailwind or Mantine theme
                  overrides.
                </p>
              </Paper>
            </div>

            <div>
              <Paper
                radius="lg"
                p="xl"
                className="shadow-sm transition hover:shadow-md"
              >
                <h3 className="mb-2 text-xl font-semibold">Responsive</h3>
                <p className="text-gray-600">
                  Works perfectly on mobile, tablet, and desktop.
                </p>
              </Paper>
            </div>
          </div>
        </Container>

        <Container
          size="lg"
          py="xl"
        >
          <h2 className="mb-10 text-center text-3xl font-bold">
            Pricing Plans
          </h2>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <Paper
              radius="lg"
              p="xl"
              className="border shadow-sm"
            >
              <h3 className="mb-3 text-xl font-bold">Starter</h3>
              <p className="mb-4 text-gray-600">Perfect for small projects.</p>
              <p className="mb-6 text-3xl font-bold">
                $9<span className="text-lg">/mo</span>
              </p>
              <Button fullWidth>Choose Plan</Button>
            </Paper>

            <Paper
              radius="lg"
              p="xl"
              className="border bg-blue-50 shadow-md"
            >
              <h3 className="mb-3 text-xl font-bold">Pro</h3>
              <p className="mb-4 text-gray-600">Best for growing apps.</p>
              <p className="mb-6 text-3xl font-bold">
                $29<span className="text-lg">/mo</span>
              </p>
              <Button
                component="a"
                href="/sentry-example-page"
                fullWidth
              >
                Choose Plan
              </Button>
            </Paper>

            <Paper
              radius="lg"
              p="xl"
              className="border shadow-sm"
            >
              <h3 className="mb-3 text-xl font-bold">Enterprise</h3>
              <p className="mb-4 text-gray-600">For large-scale solutions.</p>
              <p className="mb-6 text-3xl font-bold">
                $99<span className="text-lg">/mo</span>
              </p>
              <Button fullWidth>Contact Sales</Button>
            </Paper>
          </div>
        </Container>

        <Container
          size="lg"
          py="xl"
        >
          <Welcome />
        </Container>
      </AppShell.Main>

      {/* ================= FOOTER ================= */}
      <AppShell.Footer>
        <Group
          h="100%"
          px="md"
          justify="space-between"
        >
          <div className="text-sm">© 2025 Your Company</div>
          <Group>
            <Button variant="subtle">Privacy</Button>
            <Button variant="subtle">Terms</Button>
          </Group>
        </Group>
      </AppShell.Footer>
    </AppShell>
  );
}
