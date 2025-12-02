import { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';
import Cors from 'cors';
import { z } from 'zod';

const prisma = new PrismaClient();

// Initialize CORS middleware
const cors = Cors({
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  origin: '*',
});

// Helper method to wait for a middleware to execute before continuing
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

// Define request body schema using zod
const userSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().optional(),
});

type UserSchema = z.infer<typeof userSchema>;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await runMiddleware(req, res, cors);

  switch (req.method) {
    case 'GET':
      try {
        const users = await prisma.user.findMany();
        return res.status(200).json(users);
      } catch (error) {
        return res.status(500).json({ error: 'Internal Server Error' });
      }

    case 'POST':
      try {
        const body: UserSchema = userSchema.parse(req.body);
        const newUser = await prisma.user.create({
          data: {
            email: body.email,
            password: body.password, // Note: Password should be hashed in a real application
            name: body.name,
          },
        });
        return res.status(201).json(newUser);
      } catch (error) {
        if (error instanceof z.ZodError) {
          return res.status(400).json({ error: error.errors });
        }
        return res.status(500).json({ error: 'Internal Server Error' });
      }

    case 'PUT':
      try {
        const { id, ...data }: { id: string } & Partial<UserSchema> = req.body;
        const updatedUser = await prisma.user.update({
          where: { id },
          data,
        });
        return res.status(200).json(updatedUser);
      } catch (error) {
        return res.status(500).json({ error: 'Internal Server Error' });
      }

    case 'DELETE':
      try {
        const { id }: { id: string } = req.body;
        await prisma.user.delete({
          where: { id },
        });
        return res.status(204).end();
      } catch (error) {
        return res.status(500).json({ error: 'Internal Server Error' });
      }

    default:
      res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}