import { NextRequest, NextResponse } from 'next/server';
import users from '@/data/users.json';

export async function GET(request: NextRequest) {
  const sessionId = request.cookies.get('session')?.value;

  if (!sessionId) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  const user = users.find((u: any) => u.id === sessionId);

  if (!user) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  const { password: _, ...userWithoutPassword } = user;

  return NextResponse.json({
    authenticated: true,
    user: userWithoutPassword,
  });
}
