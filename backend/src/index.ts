import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth';
import potencialesRoutes from './routes/potenciales';
import gestionsRoutes from './routes/gestiones';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

app.use(express.json());
app.use(cors({ origin: FRONTEND_URL, credentials: true }));

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/potenciales', potencialesRoutes);
app.use('/api/gestiones', gestionsRoutes);

app.listen(PORT, () => {
  console.log(`✅ Backend en http://localhost:${PORT}`);
});

export default app;