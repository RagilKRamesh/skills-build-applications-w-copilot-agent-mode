import express from 'express';
import cors from 'cors';
import User from './models/User';
import Team from './models/Team';
import Activity from './models/Activity';
import Leaderboard from './models/Leaderboard';
import Workout from './models/Workout';

const app = express();

app.use(cors());
app.use(express.json());

function getApiBaseUrl() {
  const codespaceName = process.env.CODESPACE_NAME;
  return codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : 'http://localhost:8000';
}

app.get('/api/health', (_req, res) => {
  const baseUrl = getApiBaseUrl();

  res.json({
    status: 'ok',
    service: 'octofit-backend',
    port: 8000,
    baseUrl,
  });
});

app.get('/api/users/', (_req, res) => {
  User.find()
    .sort({ name: 1 })
    .lean()
    .then((items) => {
      res.json({
        resource: 'users',
        count: items.length,
        items,
        apiBaseUrl: getApiBaseUrl(),
      });
    })
    .catch((error) => {
      res.status(500).json({
        message: 'Failed to load users',
        error: String(error),
      });
    });
});

app.get('/api/teams/', (_req, res) => {
  Team.find()
    .sort({ name: 1 })
    .populate('captain', 'name email')
    .lean()
    .then((items) => {
      res.json({
        resource: 'teams',
        count: items.length,
        items,
        apiBaseUrl: getApiBaseUrl(),
      });
    })
    .catch((error) => {
      res.status(500).json({
        message: 'Failed to load teams',
        error: String(error),
      });
    });
});

app.get('/api/activities/', (_req, res) => {
  Activity.find()
    .sort({ date: -1 })
    .populate('user', 'name email')
    .populate('team', 'name city')
    .lean()
    .then((items) => {
      res.json({
        resource: 'activities',
        count: items.length,
        items,
        apiBaseUrl: getApiBaseUrl(),
      });
    })
    .catch((error) => {
      res.status(500).json({
        message: 'Failed to load activities',
        error: String(error),
      });
    });
});

app.get('/api/leaderboard/', (_req, res) => {
  Leaderboard.find()
    .sort({ rank: 1 })
    .populate('user', 'name')
    .populate('team', 'name')
    .lean()
    .then((items) => {
      res.json({
        resource: 'leaderboard',
        count: items.length,
        items,
        apiBaseUrl: getApiBaseUrl(),
      });
    })
    .catch((error) => {
      res.status(500).json({
        message: 'Failed to load leaderboard',
        error: String(error),
      });
    });
});

app.get('/api/workouts/', (_req, res) => {
  Workout.find()
    .sort({ level: 1, title: 1 })
    .lean()
    .then((items) => {
      res.json({
        resource: 'workouts',
        count: items.length,
        items,
        apiBaseUrl: getApiBaseUrl(),
      });
    })
    .catch((error) => {
      res.status(500).json({
        message: 'Failed to load workouts',
        error: String(error),
      });
    });
});

export default app;
