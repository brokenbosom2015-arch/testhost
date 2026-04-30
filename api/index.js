import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";

export const config = {
  api: { bodyParser: false },
  supportsResponseStreaming: true,
  maxDuration: 60,
};

const _0x4f8a2c = (process.env.BACKEND_ENDPOINT || "").replace(/\/$/, "");

const _0x9e1b7d = new Set([
  "host",
  "connection",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade",
  "forwarded",
  "x-forwarded-host",
  "x-forwarded-proto",
  "x-forwarded-port",
]);

function _0x7c3d9f(_0x2a1e4b, _0x5f9c3a) {
  return _0x2a1e4b + _0x5f9c3a;
}

function _0x6d2f1e(_0x8b4c2d) {
  const _0x3a7f1b = {};
  let _0x9d2e5a = null;
  for (const _0x1c8f3e of Object.keys(_0x8b4c2d)) {
    const _0x4e9a2b = _0x1c8f3e.toLowerCase();
    const _0x7b3d1f = _0x8b4c2d[_0x1c8f3e];
    if (_0x9e1b7d.has(_0x4e9a2b)) continue;
    if (_0x4e9a2b.startsWith("x-vercel-")) continue;
    if (_0x4e9a2b === "x-real-ip") { _0x9d2e5a = _0x7b3d1f; continue; }
    if (_0x4e9a2b === "x-forwarded-for") { if (!_0x9d2e5a) _0x9d2e5a = _0x7b3d1f; continue; }
    _0x3a7f1b[_0x4e9a2b] = Array.isArray(_0x7b3d1f) ? _0x7b3d1f.join(", ") : _0x7b3d1f;
  }
  if (_0x9d2e5a) _0x3a7f1b["x-forwarded-for"] = _0x9d2e5a;
  return _0x3a7f1b;
}

function _0x3e8f2a(_0x5c2d9e) {
  return _0x5c2d9e !== "GET" && _0x5c2d9e !== "HEAD";
}

export default async function handler(_0xa1b2c3, _0xd4e5f6) {
  if (!_0x4f8a2c) {
    _0xd4e5f6.statusCode = 500;
    return _0xd4e5f6.end("Service configuration incomplete");
  }

  try {
    const _0x8f7e6d = _0x7c3d9f(_0x4f8a2c, _0xa1b2c3.url);
    const _0x2c9f1e = _0x6d2f1e(_0xa1b2c3.headers);
    const _0x5d8a3b = _0xa1b2c3.method;
    const _0x9b4e2f = _0x3e8f2a(_0x5d8a3b);

    const _0x7a3c1d = { method: _0x5d8a3b, headers: _0x2c9f1e, redirect: "manual" };
    if (_0x9b4e2f) {
      _0x7a3c1d.body = Readable.toWeb(_0xa1b2c3);
      _0x7a3c1d.duplex = "half";
    }

    const _0x6e9d2a = await fetch(_0x8f7e6d, _0x7a3c1d);

    _0xd4e5f6.statusCode = _0x6e9d2a.status;
    for (const [_0x1f8c4b, _0x3d7a9e] of _0x6e9d2a.headers) {
      if (_0x1f8c4b.toLowerCase() === "transfer-encoding") continue;
      try { _0xd4e5f6.setHeader(_0x1f8c4b, _0x3d7a9e); } catch {}
    }

    if (_0x6e9d2a.body) {
      await pipeline(Readable.fromWeb(_0x6e9d2a.body), _0xd4e5f6);
    } else {
      _0xd4e5f6.end();
    }
  } catch (_0x4b9e1c) {
    console.error("operation failed:", _0x4b9e1c);
    if (!_0xd4e5f6.headersSent) {
      _0xd4e5f6.statusCode = 502;
      _0xd4e5f6.end("Gateway Error");
    }
  }
}
