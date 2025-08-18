
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import PDFDocument from 'pdfkit';

const app = express();
const PORT = process.env.PORT || 4000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';

app.use(cors({ origin: CORS_ORIGIN }));
app.use(helmet());
app.use(express.json());
app.use(morgan('dev'));

// In-memory demo store
const store = new Map();

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.post('/api/exams/register', (req, res) => {
  const name = req.body?.name || 'John Doe';
  const reg = 'OGS-' + Math.random().toString(36).slice(2, 7).toUpperCase();
  store.set(reg, { name, score: 18, total: 20, exam: 'OGS Common Entrance (2025)', date: '13 March 2025' });
  res.json({ reg });
});

app.get('/api/exams/result/:reg', (req, res) => {
  const data = store.get(req.params.reg);
  if (!data) return res.status(404).json({ error: 'Not found' });
  res.json({ reg: req.params.reg, ...data });
});

app.get('/api/exams/result/:reg/pdf', (req, res) => {
  const data = store.get(req.params.reg) || { name: 'John Doe', exam: 'OGS Common Entrance (2025)', score: 18, total: 20, date: '13 March 2025' };

  const doc = new PDFDocument({ size: 'A4', margin: 40 });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `inline; filename="ogs-result-${req.params.reg}.pdf"`);
  doc.pipe(res);

  const green = '#0f8a3b';

  // Header
  doc.image('logo.png', 40, 40, { width: 60 });
  doc.fillColor(green).font('Helvetica-Bold').fontSize(18).text('Okrika Grammar School (OGS)', 120, 50);
  doc.font('Helvetica-Oblique').fontSize(12).text('Perseverantia Vincit', 120, 75);
  doc.moveTo(40, 100).lineTo(555, 100).lineWidth(2).stroke(green);

  // Candidate info
  doc.fillColor(green).font('Helvetica-Bold').fontSize(14).text('Candidate Info', 40, 120);
  doc.fillColor('black').font('Helvetica').fontSize(12);
  const infoY = 140;
  doc.text(`Name: ${data.name}`, 50, infoY);
  doc.text(`Reg. Number: ${req.params.reg}`, 50, infoY + 18);
  doc.text(`Exam: ${data.exam}`, 50, infoY + 36);
  doc.text(`Date Issued: ${data.date}`, 50, infoY + 54);

  // Result box
  doc.fillColor(green).font('Helvetica-Bold').fontSize(14).text('Result', 40, infoY + 90);
  doc.roundedRect(40, infoY + 110, 515, 60, 6).lineWidth(2).stroke(green);
  doc.fillColor('black').font('Helvetica-Bold').fontSize(22).text(`Score: ${data.score} / ${data.total}`, 0, infoY + 128, { align: 'center' });

  // Signature
  doc.fillColor('black').font('Helvetica').fontSize(12);
  doc.text('_________________________', 40, 520);
  doc.text("Principal's Signature", 40, 540);

  // Footer
  doc.fillColor(green).font('Helvetica-Oblique').fontSize(10).text('Owned by the Diocese of Okrika Anglican Communion', 40, 770, { align: 'right' });

  doc.end();
});

// Serve logo for PDF
app.get('/logo.png', (req, res) => {
  res.sendFile(process.cwd() + '/logo.png');
});

app.listen(PORT, () => console.log(`OGS backend running on :${PORT}`));
