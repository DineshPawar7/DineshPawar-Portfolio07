import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/mongoose';
import { Media } from '@/lib/models/Media';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  const { id } = params;
  if (!id || !id.match(/^[a-fA-F0-9]{24}$/)) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  try {
    await dbConnect();
    const media = await Media.findById(id).lean<{ contentType: string; data: Buffer; size: number; filename: string }>();
    if (!media) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    const body = new Uint8Array(media.data as unknown as Buffer);
    return new NextResponse(body, {
      status: 200,
      headers: {
        'Content-Type': media.contentType || 'application/octet-stream',
        'Content-Length': String(body.byteLength),
        'Cache-Control': 'public, max-age=31536000, immutable',
        'Content-Disposition': `inline; filename="${(media.filename || 'image').replace(/[^a-zA-Z0-9._-]/g, '_')}"`,
      },
    });
  } catch (error) {
    console.error('Media GET failed', error);
    return NextResponse.json({ error: 'Failed to load media' }, { status: 500 });
  }
}
