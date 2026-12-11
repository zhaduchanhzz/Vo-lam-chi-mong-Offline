# Reading the client chunks

The client under `client/cdn-mct.tepaylink.vn/h5/v/<build>/src/` is minified and string-obfuscated.
Packet ids, field names and wire layouts have to be read out of it rather than guessed — the data
fidelity rule in the README applies to the protocol too.

## The readable client (start here)

`client-readable/v/7c1bebf98598/src/` holds a readable copy of all 316 files of the mirror's `src/`
(`main.js`, `auto-main.js`, every `chunk-*`/`m-*` chunk, `features/`, `res/tse.worker.js`), at the
same relative paths. Read that instead of decoding tables by hand: `grep` finds the original
Vietnamese texts and field names directly.

It is generated, never edited by hand:

| Command | What it does |
|---|---|
| `npm run client:readable` | `server/scripts/deobfuscate-client.cjs`: regenerates the tree and `client-readable/manifest.json` (about 16 s). |
| `npm run client:readable:check` | Regenerates in memory and fails on any byte that differs from the committed tree. |
| `npm run client:verify` | `server/scripts/verify-readable-client.cjs`: proves all 316 files equivalent to the mirror (about 10 s). |

What the generator changes, and nothing else:

1. Each call to a chunk's string decoder, `d(0x424)`, becomes the string it returns. The decoder and its
   table provider are run in `node:vm` exactly as the client runs them. A call is replaced only when
   the name resolves to the module-level decoder, not to a local variable with the same name (35 files
   reuse the letter). A decoder that is stored, passed, or called with a non-literal makes the generator
   stop.
2. The decoder and the table are deleted (608 functions in 304 files; 12 files never had one).
3. `obj["name"]` becomes `obj.name` when the key is identifier-shaped.
4. Hex literals become decimal (`a = a - 0x16d` becomes `a = a - 365`).
5. Prettier 3.10.2 formats the result (`printWidth` 100, LF). Names stay minified: renaming cannot be
   checked the same way, so it is out of scope.

acorn and prettier are pinned exactly in `devDependencies`, so the output is byte-for-byte
reproducible. Upgrading prettier changes the bytes and ETags, but not the behaviour.

The verifier deliberately shares no code with the generator. It decodes every table entry with its
own reader (swap the letter case, base64, strict UTF-8; nothing runs in `vm`) after checking that the
decoder is the plain base64 variant. It then rebuilds the expected module from the original AST and
requires:

- exact AST equality, normalised only for what the generator may change in writing (`o["x"]` vs `o.x`,
  quoted vs bare keys, number and string spelling, positions);
- identical imports, exports, dynamic imports and `import.meta` uses;
- no decoder, table or decoder alphabet left;
- the same file set in both trees;
- `manifest.json` hashes that match both trees. A mismatch means the mirror gained or changed a chunk
  (regenerate) or someone edited the readable tree by hand.

`server/tests/readable-client.test.cjs` runs all of these checks, plus negative cases (a changed
string, a corrupted table, a kept decoder, a stale tree).

### Serving

The static handler in `server/src/app.cjs` serves the readable files for
`/cdn/v/7c1bebf98598/src/**.js` by default. `CLIENT_READABLE=0` serves the obfuscated mirror instead,
as a rollback. URLs, file names, the 185 preloads in `choi/index.html`, the workers and the worklet
are unchanged.

- **Keys:** client patches and mobtalk tables are still keyed by the mirror path. Only the bytes read
  change.
- **Fallback:** a chunk with no readable copy is served from the mirror, with one warning. An example
  is a chunk fetched from the CDN on a miss; run `npm run client:readable` to cover it.
- **Register link:** the swap to `/dang-ky/` matches the plain literal `"https://id.tpl.vn/register?utm_source=MCT"`
  in the readable chunk, and the encoded table entry in the obfuscated one.
- **Cache headers:** every text response (`.js`, `.html`, `.css`, `.json`) gets `Cache-Control: no-cache`
  and a strong ETag of the bytes actually served. Readable JS is tagged `"vlcm-r-…"` and obfuscated JS
  `"vlcm-o-…"`, so a browser never mixes the two forms. `If-None-Match` (weak tags included, as nginx
  gzip sends them) answers 304.
- **Readable strings:** the domain rewrites now see readable JS strings. No readable file contains
  `https://cdn-mct.tepaylink.vn/h5` or `https://h5.mongchiton.vn`, and the test serves every file and
  compares it byte for byte with the disk.

Consequences to know:

- The served `main.js` is 2.2 MB instead of 1.9 MB before gzip.
- The client's anticheat source hashes (`main.js`) change with the source text. The server ignores
  those reports.
- Behind a caching proxy or CDN, purge `/cdn/v/7c1bebf98598/src/*` when switching forms.

## Decoding a chunk's string table (the obfuscated mirror)

Only needed for a chunk that is not in `client-readable/` yet, or to check one by hand;
`server/scripts/decode-chunk.cjs <chunk.js>` prints a whole table. Every chunk carries its own table. Identifiers appear as `b(0x327)`, where `b` is a decoder over an
array returned by `a()`, offset by a per-chunk base (`c = c - 0x1e7` in the example below). Both
functions are self-contained, so they can be lifted out and run:

```js
const fs = require('node:fs'), vm = require('node:vm');
const t = fs.readFileSync('src/m-binh-khi-OSM3ITLS.js', 'utf8');
// Takes one whole `function name(...) { ... }` by matching braces.
function grab(start) {
  let depth = 0;
  for (let j = t.indexOf('{', start); j < t.length; j++) {
    if (t[j] === '{') depth++;
    else if (t[j] === '}' && --depth === 0) return t.slice(start, j + 1);
  }
  throw Error('unbalanced');
}
const ctx = vm.createContext({});
vm.runInContext([grab(t.indexOf('function a(')), grab(t.indexOf('function b('))].join('\n'), ctx);
// Base is the subtraction in b(): `c = c - 0x1e7`.
for (let i = 0x1e7; i < 0x1e7 + 700; i++) {
  try { console.log('0x' + i.toString(16), JSON.stringify(ctx.b(i))); } catch {}
}
```

Some chunks also rotate the table with an IIFE ending in `}(a, 0x<checksum>))`. When present, run it
after the two functions; when the decode already yields readable strings, it is not needed.

## Where a system's pieces live

Chunks split by role, so a feature spans several:

- `m-<feature>-<hash>.js` is the panel. Decoding it yields the model's field names (`grade`,
  `mastery`, `upGoodsId`, `hiddenById`, ...) and the UI's own class names, but no packet ids.
- The shared `chunk-*.js` it imports holds the store and the message plumbing. Packet ids and body
  layouts are there.
- `art/program526/skin/ui.tse/` holds the matching art, and its names are a good index of which
  systems a build actually ships (`ui.anqi.*`, `ui.dongxiao.*`, `ui.zhanhun.*`).

Worked example, Binh khí: `m-binh-khi-OSM3ITLS.js` decodes to 412 strings naming the three
subsystems (`anqi`, `bow`, `xiao`) and their upgrade fields, which line up one-to-one with
`resolved-data/client-data/weapon.json`. Its packet layer is in `chunk-X7RXBXQZ.js`, which is the
next thing to decode before a server module can be written.

## Decrypted data tables

`server/scripts/client-data.cjs` decrypts the `.vres` tables into `resolved-data/client-data/`, with
`_index.json` recording which source file each came from. 27 tables are decoded today, including
`weapon.json` (Binh khí), `tuteng.json` (Đồ Đằng), `prestige.json` (Danh vọng), `mentor.json`
(Sư đồ), `wedding.json` (Kết hôn) and `arena.json` (Đấu trường). A table being decoded means the
balance data exists; it does not mean the protocol is known.
