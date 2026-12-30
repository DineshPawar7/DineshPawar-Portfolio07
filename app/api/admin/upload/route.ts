import { NextResponse, type NextRequest } from 'next/server';
import { dbConnect } from '@/lib/mongoose';
import { Media } from '@/lib/models/Media';
import { guardAdminMutation } from '@/lib/admin-api';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']);
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

export async function POST(request: NextRequest) {
  const authError = guardAdminMutation(request);
  if (authError) return authError;

  try {
    const form = await request.formData();
    const file = form.get('file');
    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'Image file is required' }, { status: 400 });
    }
    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json({ error: 'Only JPG, PNG, WEBP, GIF, or AVIF images are allowed' }, { status: 400 });
    }
    if (file.size > MAX_SIZE) {
      return NextResponse.json({ error: 'Image must be 5MB or smaller' }, { status: 400 });
    }

    const bytes = Buffer.from(await file.arrayBuffer());
    await dbConnect();
    const doc = await Media.create({
      filename: file.name.slice(0, 200) || 'upload',
      contentType: file.type,
      size: bytes.length,
      data: bytes,
    });

    return NextResponse.json({
      ok: true,
      url: `/api/media/${String(doc._id)}`,
      id: String(doc._id),
    }, { status: 201 });
  } catch (error) {
    console.error('Upload failed', error);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}
