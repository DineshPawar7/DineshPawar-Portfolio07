import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/mongoose';
import { Media } from '@/lib/models/Media';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

function toUint8Array(data: unknown): Uint8Array {
  if (Buffer.isBuffer(data)) {
    return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
  }
  if (data instanceof Uint8Array) return data;
  if (data instanceof ArrayBuffer) return new Uint8Array(data);
  if (data && typeof data === 'object') {
    const value = (data as { value?: (asRaw?: boolean) => unknown }).value;
    if (typeof value === 'function') {
      const raw = value.call(data, true);
      if (Buffer.isBuffer(raw)) {
        return new Uint8Array(raw.buffer, raw.byteOffset, raw.byteLength);
      }
      if (raw instanceof Uint8Array) return raw;
      if (raw instanceof ArrayBuffer) return new Uint8Array(raw);
      if (ArrayBuffer.isView(raw)) {
        return new Uint8Array(raw.buffer, raw.byteOffset, raw.byteLength);
      }
    }
    const inner = (data as { buffer?: unknown }).buffer;
    if (Buffer.isBuffer(inner)) {
      return new Uint8Array(inner.buffer, inner.byteOffset, inner.byteLength);
    }
    if (inner instanceof ArrayBuffer) return new Uint8Array(inner);
    if (ArrayBuffer.isView(inner)) {
      return new Uint8Array(inner.buffer, inner.byteOffset, inner.byteLength);
    }
  }
  return new Uint8Array();
}

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  const { id } = params;
  if (!id || !id.match(/^[a-fA-F0-9]{24}$/)) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  try {
    await dbConnect();
    const media = await Media.findById(id).lean<{ contentType: string; data: unknown; size: number; filename: string }>();
    if (!media) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    const raw = toUint8Array(media.data);
    if (!raw.byteLength) {
      return NextResponse.json({ error: 'Media data missing' }, { status: 404 });
    }
    const body = new Uint8Array(raw.byteLength);
    body.set(raw);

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
