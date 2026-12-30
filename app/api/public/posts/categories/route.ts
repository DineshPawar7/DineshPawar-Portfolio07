import { NextResponse } from 'next/server';
import { getCategories } from '@/lib/blog';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const categories = await getCategories();
    return NextResponse.json({ categories });
  } catch (error) {
    console.error('Public categories GET failed', error);
    return NextResponse.json({ categories: [] });
  }
}
