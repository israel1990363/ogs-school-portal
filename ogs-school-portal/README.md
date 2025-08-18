
# ogs-school-portal

A professional, board-ready school portal for **Okrika Grammar School (OGS)** with:
- Next.js frontend (branding, Bishop & Principal sections, Exams Portal)
- Express backend (PDF Result Slip generator)
- Public PDFs: Sample Result Slip & Prospectus

## Quick Deploy
1) Create a GitHub repo and upload the contents of this folder.
2) Frontend → Vercel  
   - Framework: Next.js  
   - Root directory: `frontend`  
   - Env: `NEXT_PUBLIC_API_URL` = your backend URL
3) Backend → Render (or Railway/Fly)  
   - Root directory: `backend`  
   - Build: `npm install && npm run build`  
   - Start: `npm start`  
   - Env: `CORS_ORIGIN` = your frontend URL

## Local Dev (optional)
Frontend:
```bash
cd frontend && npm install && npm run dev
```
Backend:
```bash
cd backend && npm install && npm run dev
```
