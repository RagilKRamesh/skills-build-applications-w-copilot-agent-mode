import dotenv from 'dotenv';
import app from './app';
import './config/database';

dotenv.config();

const PORT = Number(process.env.PORT) || 8000;

app.listen(PORT, () => {
  console.log(`Octofit backend listening on port ${PORT}`);
});
