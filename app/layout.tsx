import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'NekoStore — Digital goods',
  description: 'A clean marketplace for digital creative goods.'
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
