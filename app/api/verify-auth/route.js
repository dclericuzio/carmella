import { NextResponse } from 'next/server';
import { verifyFirebaseToken } from '@/lib/verifyToken';

export async function POST(request) {
  try {
    const { token } = await request.json();
    
    if (!token) {
      return NextResponse.json({ valid: false, error: 'No token provided' }, { status: 400 });
    }

    const result = await verifyFirebaseToken(token);
    
    if (result.valid) {
      return NextResponse.json({ valid: true, user: result.user });
    } else {
      return NextResponse.json({ valid: false, error: result.error }, { status: 401 });
    }
  } catch (error) {
    return NextResponse.json({ valid: false, error: 'Server error' }, { status: 500 });
  }
}
