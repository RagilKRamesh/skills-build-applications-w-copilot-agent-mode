import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from '../models/User';
import Team from '../models/Team';
import Activity from '../models/Activity';
import Leaderboard from '../models/Leaderboard';
import Workout from '../models/Workout';

dotenv.config();

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    console.log('Seed the octofit_db database with test data');
    await mongoose.connect(connectionString);
    console.log('Connected to octofit_db');

    await Promise.all([
      Activity.deleteMany({}),
      Leaderboard.deleteMany({}),
      Team.deleteMany({}),
      User.deleteMany({}),
      Workout.deleteMany({}),
    ]);

    const users = await User.insertMany([
      {
        name: 'Avery Chen',
        email: 'avery.chen@octofit.dev',
        age: 29,
        teamName: 'Pace Setters',
        goals: ['Run a 10K under 55 minutes', 'Improve mobility'],
        weeklyTargetMinutes: 240,
      },
      {
        name: 'Diego Ramos',
        email: 'diego.ramos@octofit.dev',
        age: 34,
        teamName: 'Core Commanders',
        goals: ['Build core strength', 'Maintain 8k daily steps'],
        weeklyTargetMinutes: 300,
      },
      {
        name: 'Nia Johnson',
        email: 'nia.johnson@octofit.dev',
        age: 27,
        teamName: 'Pace Setters',
        goals: ['Increase VO2 max', 'Complete 3 HIIT sessions weekly'],
        weeklyTargetMinutes: 280,
      },
      {
        name: 'Luca Moretti',
        email: 'luca.moretti@octofit.dev',
        age: 31,
        teamName: 'Lift League',
        goals: ['Deadlift 180kg', 'Improve recovery quality'],
        weeklyTargetMinutes: 260,
      },
    ]);

    const teams = await Team.insertMany([
      {
        name: 'Pace Setters',
        city: 'Seattle',
        captain: users[0]._id,
        memberCount: 12,
        focus: 'Endurance running and conditioning',
      },
      {
        name: 'Core Commanders',
        city: 'Austin',
        captain: users[1]._id,
        memberCount: 9,
        focus: 'Core strength and posture',
      },
      {
        name: 'Lift League',
        city: 'Chicago',
        captain: users[3]._id,
        memberCount: 11,
        focus: 'Strength training and progressive overload',
      },
    ]);

    const paceSetters = teams.find((team) => team.name === 'Pace Setters');
    const coreCommanders = teams.find((team) => team.name === 'Core Commanders');
    const liftLeague = teams.find((team) => team.name === 'Lift League');

    if (!paceSetters || !coreCommanders || !liftLeague) {
      throw new Error('Failed to create team seed records');
    }

    await Activity.insertMany([
      {
        user: users[0]._id,
        team: paceSetters._id,
        type: 'Morning Run',
        durationMinutes: 48,
        distanceKm: 8.4,
        calories: 520,
        date: new Date('2026-07-10T06:30:00.000Z'),
      },
      {
        user: users[2]._id,
        team: paceSetters._id,
        type: 'HIIT Intervals',
        durationMinutes: 36,
        distanceKm: 4.2,
        calories: 430,
        date: new Date('2026-07-11T17:15:00.000Z'),
      },
      {
        user: users[1]._id,
        team: coreCommanders._id,
        type: 'Core Circuit',
        durationMinutes: 42,
        distanceKm: 0,
        calories: 380,
        date: new Date('2026-07-12T12:00:00.000Z'),
      },
      {
        user: users[3]._id,
        team: liftLeague._id,
        type: 'Strength Session',
        durationMinutes: 60,
        distanceKm: 0,
        calories: 610,
        date: new Date('2026-07-13T18:40:00.000Z'),
      },
    ]);

    await Leaderboard.insertMany([
      {
        period: '2026-W28',
        team: paceSetters._id,
        user: users[2]._id,
        points: 1280,
        rank: 1,
      },
      {
        period: '2026-W28',
        team: liftLeague._id,
        user: users[3]._id,
        points: 1170,
        rank: 2,
      },
      {
        period: '2026-W28',
        team: coreCommanders._id,
        user: users[1]._id,
        points: 1090,
        rank: 3,
      },
      {
        period: '2026-W28',
        team: paceSetters._id,
        user: users[0]._id,
        points: 1025,
        rank: 4,
      },
    ]);

    await Workout.insertMany([
      {
        title: 'Endurance Builder 45',
        level: 'intermediate',
        durationMinutes: 45,
        targetMuscles: ['quadriceps', 'hamstrings', 'calves'],
        equipment: ['treadmill', 'foam roller'],
        coachNotes: 'Keep heart rate in zone 3 and finish with 8 minutes cooldown.',
      },
      {
        title: 'Core Stability Express',
        level: 'beginner',
        durationMinutes: 25,
        targetMuscles: ['abs', 'obliques', 'lower back'],
        equipment: ['yoga mat'],
        coachNotes: 'Focus on controlled movement quality rather than speed.',
      },
      {
        title: 'Power Lift Progression',
        level: 'advanced',
        durationMinutes: 60,
        targetMuscles: ['glutes', 'back', 'shoulders'],
        equipment: ['barbell', 'plates', 'belt'],
        coachNotes: 'Use progressive overload and rest 2-3 minutes between heavy sets.',
      },
    ]);

    const counts = await Promise.all([
      User.countDocuments(),
      Team.countDocuments(),
      Activity.countDocuments(),
      Leaderboard.countDocuments(),
      Workout.countDocuments(),
    ]);

    console.log('Seed complete with counts:', {
      users: counts[0],
      teams: counts[1],
      activities: counts[2],
      leaderboard: counts[3],
      workouts: counts[4],
    });

    await mongoose.disconnect();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
