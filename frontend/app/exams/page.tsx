
'use client';
import { useState } from 'react';

export default function Exams() {
  const [reg, setReg] = useState('');
  const api = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
  const [message, setMessage] = useState<string | null>(null);

  const register = async () => {
    const r = await fetch(`${api}/api/exams/register`, { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({ name: 'John Doe' }) });
    const data = await r.json();
    setReg(data.reg);
    setMessage(`Registered with Reg No: ${data.reg}`);
  };

  const download = () => {
    if (!reg) return;
    window.open(`${api}/api/exams/result/${reg}/pdf`, '_blank');
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Exams Portal</h1>
      <p className="text-gray-700">Demo mode: register a candidate and download a branded Result Slip PDF.</p>
      <div className="flex gap-3">
        <button className="btn btn-primary" onClick={register}>Quick Register Candidate</button>
        <button className="btn" onClick={download} disabled={!reg}>Download Result Slip (PDF)</button>
      </div>
      {message && <p className="text-emerald-700">{message}</p>}
    </div>
  );
}
