import type { NextFunction, Request, Response } from 'express';
import zlib from 'node:zlib';

const COMPRESSIBLE_CONTENT_TYPES = [
  'text/',
  'application/javascript',
  'application/json',
  'application/xml',
  'application/xhtml+xml',
  'image/svg+xml',
];

const MIN_COMPRESS_BYTES = 1024;

export function isCompressibleContentType(contentType: string | number | string[] | undefined): boolean {
  if (!contentType) return false;
  const raw = Array.isArray(contentType) ? contentType.join(';') : String(contentType);
  const lower = raw.toLowerCase();
  return COMPRESSIBLE_CONTENT_TYPES.some((prefix) => lower.includes(prefix));
}

export function selectContentEncoding(acceptEncoding: string | undefined): 'br' | 'gzip' | null {
  if (!acceptEncoding) return null;
  const lower = acceptEncoding.toLowerCase();
  if (/\bbr\b/.test(lower)) return 'br';
  if (/\bgzip\b/.test(lower)) return 'gzip';
  return null;
}

/**
 * Lightweight, zero-dependency HTTP compression middleware (Brotli / Gzip)
 * built on Node's native `node:zlib`. Compresses text, JS, CSS, JSON, SVG, and XML
 * responses >= 1 KB while skipping already-compressed binary media (WebP, JPEG, PNG).
 * Properly handles `express.static` / `send` streaming backpressure (`drain`) and `writeHead`.
 */
export function createCompressionMiddleware() {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (req.method === 'HEAD' || req.method === 'OPTIONS') {
      next();
      return;
    }

    const encoding = selectContentEncoding(req.headers['accept-encoding']);
    if (!encoding) {
      next();
      return;
    }

    const origWrite = res.write.bind(res);
    const origEnd = res.end.bind(res);
    const origWriteHead = res.writeHead.bind(res);
    let compressor: zlib.BrotliCompress | zlib.Gzip | null = null;
    let decided = false;

    const shouldCompress = (firstChunkLen: number): boolean => {
      if (res.headersSent) return false;
      if (res.statusCode < 200 || res.statusCode === 204 || res.statusCode === 304) return false;
      if (res.getHeader('Content-Encoding')) return false;

      const ct = res.getHeader('Content-Type');
      if (!isCompressibleContentType(ct)) return false;

      const clHeader = res.getHeader('Content-Length');
      const declaredLen =
        typeof clHeader === 'number'
          ? clHeader
          : typeof clHeader === 'string'
            ? Number(clHeader)
            : NaN;
      if (Number.isFinite(declaredLen) && declaredLen < MIN_COMPRESS_BYTES) return false;
      if (!Number.isFinite(declaredLen) && firstChunkLen > 0 && firstChunkLen < MIN_COMPRESS_BYTES) {
        return false;
      }
      return true;
    };

    const initCompressor = (chunkLen: number): void => {
      if (decided) return;
      decided = true;
      if (!shouldCompress(chunkLen)) return;

      res.setHeader('Content-Encoding', encoding);
      res.removeHeader('Content-Length');
      const existingVary = res.getHeader('Vary');
      if (!existingVary) {
        res.setHeader('Vary', 'Accept-Encoding');
      } else if (!String(existingVary).toLowerCase().includes('accept-encoding')) {
        res.setHeader('Vary', `${String(existingVary)}, Accept-Encoding`);
      }

      const stream =
        encoding === 'br'
          ? zlib.createBrotliCompress({
              params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 },
            })
          : zlib.createGzip({ level: zlib.constants.Z_DEFAULT_COMPRESSION });

      compressor = stream;

      stream.on('data', (compressedChunk: Buffer) => {
        if (!origWrite(compressedChunk)) {
          stream.pause();
          res.once('drain', () => {
            stream.resume();
          });
        }
      });

      stream.on('drain', () => {
        res.emit('drain');
      });

      stream.on('end', () => {
        origEnd();
      });

      stream.on('error', () => {
        if (!res.writableEnded) {
          origEnd();
        }
      });
    };

    res.writeHead = ((statusCode: number, ...args: unknown[]): Response => {
      res.statusCode = statusCode;
      initCompressor(MIN_COMPRESS_BYTES);
      // If a headers object was passed directly to writeHead, strip Content-Length when compressing
      if (compressor && args.length > 0) {
        const lastIdx = args.length - 1;
        const maybeHeaders = args[lastIdx];
        if (maybeHeaders && typeof maybeHeaders === 'object' && !Array.isArray(maybeHeaders)) {
          const cleanHeaders: Record<string, unknown> = {};
          for (const [k, v] of Object.entries(maybeHeaders as Record<string, unknown>)) {
            if (k.toLowerCase() !== 'content-length') {
              cleanHeaders[k] = v;
            }
          }
          args[lastIdx] = cleanHeaders;
        }
      }
      return (origWriteHead as (...a: unknown[]) => Response)(statusCode, ...args);
    }) as Response['writeHead'];

    res.write = ((chunk: unknown, encodingOrCb?: unknown, cb?: unknown): boolean => {
      const buf =
        typeof chunk === 'string'
          ? Buffer.from(
              chunk,
              typeof encodingOrCb === 'string' ? (encodingOrCb as BufferEncoding) : 'utf8',
            )
          : Buffer.isBuffer(chunk)
            ? chunk
            : null;

      initCompressor(buf ? buf.length : MIN_COMPRESS_BYTES);

      if (compressor) {
        if (typeof encodingOrCb === 'function') {
          return compressor.write(chunk as Buffer, encodingOrCb as (err?: Error | null) => void);
        }
        return compressor.write(
          chunk as Buffer,
          encodingOrCb as BufferEncoding,
          cb as (err?: Error | null) => void,
        );
      }

      return origWrite(
        chunk as Buffer,
        encodingOrCb as BufferEncoding,
        cb as (err?: Error | null) => void,
      );
    }) as Response['write'];

    res.end = ((chunk?: unknown, encodingOrCb?: unknown, cb?: unknown): Response => {
      if (chunk !== undefined && typeof chunk !== 'function') {
        const buf =
          typeof chunk === 'string'
            ? Buffer.from(
                chunk,
                typeof encodingOrCb === 'string' ? (encodingOrCb as BufferEncoding) : 'utf8',
              )
            : Buffer.isBuffer(chunk)
              ? chunk
              : null;
        initCompressor(buf ? buf.length : 0);
      } else {
        initCompressor(0);
      }

      if (compressor) {
        if (typeof chunk === 'function') {
          compressor.end(chunk as () => void);
        } else if (typeof encodingOrCb === 'function') {
          compressor.end(chunk as Buffer, encodingOrCb as () => void);
        } else if (chunk !== undefined) {
          compressor.end(chunk as Buffer, encodingOrCb as BufferEncoding, cb as () => void);
        } else {
          compressor.end();
        }
        return res;
      }

      return origEnd(
        chunk as Buffer,
        encodingOrCb as BufferEncoding,
        cb as () => void,
      );
    }) as Response['end'];

    next();
  };
}
