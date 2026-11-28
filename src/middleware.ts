import { NextRequest, NextResponse } from "next/server";
import servers from './app/(homepage)/servers.json'

export function middleware(request: NextRequest) {
  const serverId = request.nextUrl.pathname.slice(1) + request.nextUrl.search.slice(1, -1);

  if (serverId == 'eegg') return NextResponse.redirect(new URL("/?easter-egg=1", request.url));

  if (servers[serverId as keyof typeof servers]) {
    return NextResponse.redirect(new URL("/?s=" + serverId, request.url));
  }
}
