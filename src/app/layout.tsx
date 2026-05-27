import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { default: 'DDS OneWork', template: '%s · DDS OneWork' },
  description: 'DDS Group internal working gateway — secure portal for Odoo ERP, department tools, announcements, and support.',
  applicationName: 'DDS OneWork',
  robots: { index: false, follow: false },
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png' },
    ],
    apple: '/favicon.png',
  },
  openGraph: {
    title: 'DDS OneWork',
    description: 'DDS Group ERP Front System',
    images: ['/dds-logo-og.jpg'],
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
