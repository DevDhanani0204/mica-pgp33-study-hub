// Static assets on Workers answer Range requests with the whole file (200), which
// breaks seeking in Safari/iOS. This Worker only handles /*/audio/* paths and turns
// a single "bytes=" Range request into a proper 206 Partial Content response.
export default {
  async fetch(request, env) {
    const range = request.headers.get('Range');
    const isHead = request.method === 'HEAD';
    // Always fetch the asset as GET so a HEAD request still knows the file size.
    const res = await env.ASSETS.fetch(isHead ? new Request(request, { method: 'GET' }) : request);
    if (res.status !== 200) return res;

    const headers = new Headers(res.headers);
    headers.set('Accept-Ranges', 'bytes');
    const m = range && /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    if (!m || (m[1] === '' && m[2] === '')) {
      return new Response(isHead ? null : res.body, { status: 200, headers });
    }

    const buf = await res.arrayBuffer();
    const size = buf.byteLength;
    let start, end;
    if (m[1] === '') {            // suffix range: last N bytes
      start = Math.max(0, size - Number(m[2]));
      end = size - 1;
    } else {
      start = Number(m[1]);
      end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1);
    }
    if (start >= size || start > end) {
      headers.set('Content-Range', `bytes */${size}`);
      headers.delete('Content-Length');
      return new Response(null, { status: 416, headers });
    }

    headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
    headers.set('Content-Length', String(end - start + 1));
    return new Response(isHead ? null : buf.slice(start, end + 1), { status: 206, headers });
  }
};
