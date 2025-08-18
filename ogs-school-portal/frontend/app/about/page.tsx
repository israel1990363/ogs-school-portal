
import Image from 'next/image';

export default function About() {
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">About OGS</h1>
      <p>Okrika Grammar School (OGS) is owned by the Diocese of Okrika, Anglican Communion. Our motto is <em>Perseverantia Vincit</em> — perseverance conquers.</p>
      <div className="grid md:grid-cols-2 gap-6 items-start">
        <div className="space-y-3 card">
          <h2 className="text-xl font-semibold text-emerald-700">The Bishop's Vision</h2>
          <p>Rt. Rev. Enoch Atuboyedia was enthroned as the 2nd Bishop of the Diocese of Okrika in 2020, with a focus on evangelism and infrastructural development across diocesan institutions, including OGS.</p>
          <Image src="https://cdn.guardian.ng/wp-content/uploads/2020/10/Bishop-Enoch-being-presented-.jpg" alt="Bishop of Okrika" width={640} height={360} className="rounded-2xl border" />
          <p className="text-xs text-gray-500">Photo credit: The Guardian Nigeria.</p>
        </div>
        <div className="space-y-3 card">
          <h2 className="text-xl font-semibold text-emerald-700">Heritage & Excellence</h2>
          <p>OGS stands on the pillars of discipline, faith, perseverance, and academic excellence — preparing students for WAEC, NECO, and higher education.</p>
        </div>
      </div>
    </div>
  );
}
