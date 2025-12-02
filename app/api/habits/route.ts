import { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';
import Cors from 'cors';

const prisma = new PrismaClient();

const cors = Cors({
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  origin: '*',
});

function runMiddleware(req: NextApiRequest, res: NextApiResponse, fn: Function) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result: any) => {
      if (result instanceof Error) {
        return reject(result);
      }
      return resolve(result);
    });
  });
}

interface Habit {
  id: string;
  title: string;
  description: string;
  userId: string;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await runMiddleware(req, res, cors);

  switch (req.method) {
    case 'GET':
      try {
        const habits = await prisma.habit.findMany();
        res.status(200).json(habits);
      } catch (error) {
        res.status(500).json({ error: 'Failed to fetch habits' });
      }
      break;
    case 'POST':
      try {
        const { title, description, userId }: Habit = req.body;
        if (!title || !userId) {
          res.status(400).json({ error: 'Title and UserId are required' });
          return;
        }
        const newHabit = await prisma.habit.create({
          data: { title, description, userId },
        });
        res.status(201).json(newHabit);
      } catch (error) {
        res.status(500).json({ error: 'Failed to create habit' });
      }
      break;
    case 'PUT':
      try {
        const { id, title, description }: Habit = req.body;
        if (!id || !title) {
          res.status(400).json({ error: 'ID and Title are required' });
          return;
        }
        const updatedHabit = await prisma.habit.update({
          where: { id },
          data: { title, description },
        });
        res.status(200).json(updatedHabit);
      } catch (error) {
        res.status(500).json({ error: 'Failed to update habit' });
      }
      break;
    case 'DELETE':
      try {
        const { id }: { id: string } = req.body;
        if (!id) {
          res.status(400).json({ error: 'ID is required' });
          return;
        }
        await prisma.habit.delete({
          where: { id },
        });
        res.status(204).end();
      } catch (error) {
        res.status(500).json({ error: 'Failed to delete habit' });
      }
      break;
    default:
      res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
      res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}