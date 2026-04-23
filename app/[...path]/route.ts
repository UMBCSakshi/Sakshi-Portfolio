import { NextRequest } from 'next/server';

const ORIGIN = 'https://sakshiguides.framer.website';

async function proxyToOrigin(request: NextRequest, pathSegments?: string[]) {
  const path = pathSegments?.length ? `/${pathSegments.join('/')}` : '/';
  const target = new URL(path + request.nextUrl.search, ORIGIN);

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

export async function GET(request: NextRequest, context: { params: Promise<{ path?: string[] }> }) {
  const { path } = await context.params;
  return proxyToOrigin(request, path);
}

export async function POST(request: NextRequest, context: { params: Promise<{ path?: string[] }> }) {
  const { path } = await context.params;
  return proxyToOrigin(request, path);
}

export async function PUT(request: NextRequest, context: { params: Promise<{ path?: string[] }> }) {
  const { path } = await context.params;
  return proxyToOrigin(request, path);
}

export async function PATCH(request: NextRequest, context: { params: Promise<{ path?: string[] }> }) {
  const { path } = await context.params;
  return proxyToOrigin(request, path);
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ path?: string[] }> }) {
  const { path } = await context.params;
  return proxyToOrigin(request, path);
}

export async function HEAD(request: NextRequest, context: { params: Promise<{ path?: string[] }> }) {
  const { path } = await context.params;
  return proxyToOrigin(request, path);
}

export const dynamic = 'force-dynamic';
