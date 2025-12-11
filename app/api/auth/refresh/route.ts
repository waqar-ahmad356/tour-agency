import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import User from '@/app/models/User';
import dbConnect from '@/lib/mongoose';

export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    
    const refreshToken = request.cookies.get('refreshToken')?.value;

    if (!refreshToken) {
      return NextResponse.json(
        { error: 'Refresh token not found' },
        { status: 401 }
      );
    }

    // Verify refresh token
    let decoded;
    try {
      decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET || 'fallback-refresh-secret') as any;
    } catch (error) {
      return NextResponse.json(
        { error: 'Invalid refresh token' },
        { status: 401 }
      );
    }

    // Check if refresh token exists in database
    const user = await (User as any).findById(decoded.userId);
    if (!user || !user.refreshTokens?.some((rt: any) => rt.token === refreshToken)) {
      return NextResponse.json(
        { error: 'Invalid refresh token' },
        { status: 401 }
      );
    }

    // Generate new access token
    const newAccessToken = jwt.sign(
      { userId: user._id, email: user.email, type: 'access' },
      process.env.JWT_SECRET || 'fallback-secret',
      { expiresIn: '15m' }
    );

    const response = NextResponse.json(
      { 
        message: 'Token refreshed successfully',
        accessToken: newAccessToken,
        user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin }
      },
      { status: 200 }
    );

    return response;
  } catch (error) {
    console.error('Refresh token error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}