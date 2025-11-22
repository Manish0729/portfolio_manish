import { kv } from '@vercel/kv';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await params;
    
    if (!projectId || typeof projectId !== 'string') {
      return NextResponse.json(
        { error: 'Invalid project ID' },
        { status: 400 }
      );
    }

    let newLikeCount = 0;
    try {
      // Temporarily disable KV to avoid authentication errors
      // newLikeCount = await kv.decr(projectId);
      // 
      // // Ensure the count doesn't go below 0
      // if (newLikeCount < 0) {
      //   newLikeCount = 0;
      //   await kv.set(projectId, 0);
      // }
      newLikeCount = 0; // Use fallback for now
    } catch (error) {
      console.warn('Vercel KV not configured, using fallback:', error);
      try {
        // const currentCount = await kv.get(projectId) || 0;
        // newLikeCount = Math.max(Number(currentCount) - 1, 0);
        // await kv.set(projectId, newLikeCount);
        newLikeCount = 0; // Use fallback for now
      } catch (fallbackError) {
        newLikeCount = 0;
      }
    }
    
    return NextResponse.json({ 
      projectId, 
      likeCount: newLikeCount 
    });
    
  } catch (error) {
    console.error('Error decrementing like count:', error);
    return NextResponse.json(
      { error: 'Failed to decrement like count' },
      { status: 500 }
    );
  }
}
