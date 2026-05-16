import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import authRoutes from './routes/auth';
import leadRoutes from './routes/leads';

dotenv.config();

const app = express();

app.use(cors({
  origin: ['http://localhost:3000', 'https://smart-leads-dashboard-six.vercel.app'],
  credentials: true
}));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/leads', leadRoutes);

app.get('/api/health', (_, res) => res.json({ status: 'ok' }));

app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  res.status(err.status || 500).json({ success: false, message: err.message || 'Server Error' });
});

mongoose.connect(process.env.MONGODB_URI!)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(process.env.PORT || 8000, () =>
      console.log('Server running on port ' + (process.env.PORT || 8000))
    );
  })
  .catch(err => { console.error('DB connection failed:', err); process.exit(1); });
