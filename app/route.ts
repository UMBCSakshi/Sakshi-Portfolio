import { NextRequest } from 'next/server';

const ORIGIN = 'https://sakshiguides.framer.website';

async function proxyRoot(request: NextRequest) {
  const target = new URL('/' + request.nextUrl.search, ORIGIN);

  const headers = new Headers(request.headers);
  headers.set('host', new URL(ORIGIN).host);
  headers.delete('content-length');

  const method = request.method;
  const body = method === 'GET' || method === 'HEAD' ? undefined : await request.arrayBuffer();

  const upstreamResponse = await fetch(target, {
    method,
    headers,
    body,
    redirect: 'manual',
    cache: 'no-store',
  });

  const responseHeaders = new Headers(upstreamResponse.headers);
  responseHeaders.delete('content-encoding');
  responseHeaders.delete('content-length');
  responseHeaders.delete('x-frame-options');

  return new Response(upstreamResponse.body, {
    status: upstreamResponse.status,
    statusText: upstreamResponse.statusText,
    headers: responseHeaders,
  });
}

export async function GET(request: NextRequest) {
  return proxyRoot(request);
}

export async function POST(request: NextRequest) {
  return proxyRoot(request);
}

export async function PUT(request: NextRequest) {
  return proxyRoot(request);
}

export async function PATCH(request: NextRequest) {
  return proxyRoot(request);
}

export async function DELETE(request: NextRequest) {
  return proxyRoot(request);
}

export async function HEAD(request: NextRequest) {
  return proxyRoot(request);
}

export const dynamic = 'force-dynamic';
