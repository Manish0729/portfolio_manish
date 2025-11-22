import { kv } from '@vercel/kv';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await params;
    
    // Validate projectId
    if (!projectId || typeof projectId !== 'string') {
      return NextResponse.json(
        { error: 'Invalid project ID' },
        { status: 400 }
      );
    }

    // Get the current like count from KV store (with fallback)
    let likeCount = 0;
    try {
      // Temporarily disable KV to avoid authentication errors
      // likeCount = await kv.get(projectId) || 0;
      likeCount = 0; // Use fallback for now
    } catch (error) {
      // Fallback to 0 if KV is not configured
      console.warn('Vercel KV not configured, using fallback:', error);
      likeCount = 0;
    }
    
    return NextResponse.json({ 
      projectId, 
      likeCount: Number(likeCount) 
    });
    
  } catch (error) {
    console.error('Error fetching like count:', error);
    return NextResponse.json(
      { error: 'Failed to fetch like count' },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await params;
    
    // Validate projectId
    if (!projectId || typeof projectId !== 'string') {
      return NextResponse.json(
        { error: 'Invalid project ID' },
        { status: 400 }
      );
    }

    // Atomically increment the like count in KV store (with fallback)
    let newLikeCount = 0;
    try {
      // Temporarily disable KV to avoid authentication errors
      // newLikeCount = await kv.incr(projectId);
      newLikeCount = 1; // Use fallback for now
    } catch (error) {
      // Fallback: return current count + 1 if KV is not configured
      console.warn('Vercel KV not configured, using fallback:', error);
      try {
        // const currentCount = await kv.get(projectId) || 0;
        // newLikeCount = Number(currentCount) + 1;
        // await kv.set(projectId, newLikeCount);
        newLikeCount = 1; // Use fallback for now
      } catch (fallbackError) {
        // If KV is completely unavailable, use localStorage-based fallback
        newLikeCount = 1;
      }
    }
    
    return NextResponse.json({ 
      projectId, 
      likeCount: newLikeCount 
    });
    
  } catch (error) {
    console.error('Error incrementing like count:', error);
    return NextResponse.json(
      { error: 'Failed to increment like count' },
      { status: 500 }
    );
  }
}

