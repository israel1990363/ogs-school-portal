
'use client';
import Image from 'next/image';

export default function Page() {
  const api = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
  return (
    <div className="space-y-10">
      <section className="grid md:grid-cols-2 gap-6 items-center">
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold">Welcome to Okrika Grammar School</h1>
          <p className="text-gray-600">Discipline • Faith • Excellence</p>
          <div className="flex gap-3">
            <a href="/sample-result.pdf" className="btn btn-primary">Preview Result Slip (PDF)</a>
            <a href="/ogs-prospectus.pdf" className="btn">Download Prospectus (PDF)</a>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Image src="/principal.jpg" alt="Principal" width={280} height={280} className="rounded-2xl border" />
          <Image src="https://cdn.guardian.ng/wp-content/uploads/2020/10/Bishop-Enoch-being-presented-.jpg" alt="Bishop of Okrika" width={280} height={280} className="rounded-2xl border" />
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-semibold text-emerald-700 mb-2">From the Principal's Desk</h2>
          <p className="text-gray-700">We are committed to nurturing disciplined, faith-filled, and excellent students who lead with character.</p>
        </div>
        <div className="card">
          <h2 className="text-xl font-semibold text-emerald-700 mb-2">Proprietor & Visitor</h2>
          <p className="text-gray-700">Rt. Rev. Enoch Atuboyedia, Bishop of the Diocese of Okrika — providing visionary leadership for holistic education.</p>
        </div>
      </section>

      <section className="card">
        <h2 className="text-xl font-semibold text-emerald-700 mb-2">Exams Portal</h2>
        <p className="text-gray-700 mb-4">Register candidates, take CBT, and download branded Result Slips.</p>
        <div className="flex gap-3">
          <a href="/exams" className="btn btn-primary">Enter Exams Portal</a>
          <a href="{api}/api/health" className="btn">API Health</a>
        </div>
      </section>
    </div>
  );
}
