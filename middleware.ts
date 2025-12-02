import { NextApiRequest, NextApiResponse } from 'next';
import { getSession } from 'next-auth/react';
import { NextRequest, NextResponse } from 'next/server';
import { LucideIcon } from 'lucide-react';
import { verifyToken } from './utils/auth';
import { User } from './types';

export async function middleware(req: NextRequest) {
  const session = await getSession({ req: req as unknown as NextApiRequest });
  
  if (!session) {
    return NextResponse.redirect('/login');
  }

  const token = req.cookies.get('token');
  if (!token || !verifyToken(token)) {
    return NextResponse.redirect('/login');
  }

  const user: User = session.user;
  if (!user) {
    return NextResponse.redirect('/login');
  }

  return NextResponse.next();
}

export function withAuth(handler: (req: NextApiRequest, res: NextApiResponse) => Promise<void>) {
  return async (req: NextApiRequest, res: NextApiResponse) => {
    const session = await getSession({ req });
    if (!session) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    const token = req.cookies.token;
    if (!token || !verifyToken(token)) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    return handler(req, res);
  };
}

export default function AuthIcon() {
  return <LucideIcon name="shield-check" className="text-green-500" />;
}