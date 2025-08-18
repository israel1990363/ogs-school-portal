
import './globals.css';
import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'Okrika Grammar School (OGS)',
  description: 'Official portal of OGS – Discipline, Faith & Excellence',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b">
          <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <Image src="/logo.png" alt="OGS Logo" width={48} height={48} />
              <div>
                <div className="font-bold text-lg">Okrika Grammar School (OGS)</div>
                <div className="text-sm text-emerald-700 italic">Perseverantia Vincit</div>
              </div>
            </div>
            <nav className="flex items-center gap-4">
              <Link href="/" className="hover:underline">Home</Link>
              <Link href="/about" className="hover:underline">About</Link>
              <Link href="/exams" className="hover:underline">Exams Portal</Link>
            </nav>
          </div>
        </header>
        <main className="max-w-6xl mx-auto p-4">{children}</main>
        <footer className="mt-12 border-t">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between p-4 text-sm">
            <p>Owned by the Diocese of Okrika Anglican Communion</p>
            <p className="text-emerald-700 italic">Perseverantia Vincit</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
