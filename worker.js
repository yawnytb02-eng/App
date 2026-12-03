// Cloudflare Worker: only used for the two intro videos.
// Cloudflare's plain static hosting ignores "Range" requests, which can stop video playing in Safari.
// This answers them properly (206 Partial Content). Everything else is served as static files.
export default {
  async fetch(request, env) {
    const res = await env.ASSETS.fetch(request);
    const range = request.headers.get('Range');
    const m = range && /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    if (!m || res.status !== 200) return res;
    const buf = await res.arrayBuffer();
    const size = buf.byteLength;
    let start, end;
    if (m[1] === '' && m[2] !== '') { start = Math.max(0, size - Number(m[2])); end = size - 1; }
    else { start = Number(m[1]); end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1); }
    if (!(start <= end) || start >= size) {
      return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
    }
    const h = new Headers(res.headers);
    h.set('Content-Range', 'bytes ' + start + '-' + end + '/' + size);
    h.set('Accept-Ranges', 'bytes');
    h.set('Content-Length', String(end - start + 1));
    return new Response(buf.slice(start, end + 1), { status: 206, headers: h });
  }
};
