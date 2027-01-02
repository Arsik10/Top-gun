# Recomputes every hash in the finished Mac app the way macOS does before it starts it: python3 macsign.py "/path/to/Pulling Gs.app"
import base64, hashlib, os, plistlib, struct, sys
app = sys.argv[1]; bad = 0
def ok(c, t):
    global bad; bad += not c; print(('ok   ' if c else 'FAIL ') + t)
C = app + '/Contents'; info = open(C + '/Info.plist', 'rb').read(); P = plistlib.loads(info); exe = open(f"{C}/MacOS/{P['CFBundleExecutable']}", 'rb').read(); seal = open(C + '/_CodeSignature/CodeResources', 'rb').read()
ok(os.access(f"{C}/MacOS/{P['CFBundleExecutable']}", os.X_OK), 'the program may be started'); ok(os.path.exists(f"{C}/Resources/{P['CFBundleIconFile']}.icns"), 'icon'); magic, n = struct.unpack('>II', exe[:8]); ok(magic == 0xCAFEBABE and n == 2, 'two kinds of Mac in one file')
for i in range(n):
    cpu, sub, off, size, align = struct.unpack('>IIIII', exe[8 + i * 20:28 + i * 20]); name = {0x01000007: 'Intel', 0x0100000C: 'Apple chip'}[cpu]; d = exe[off:off + size]; ok(off % 16384 == 0, f'{name}: starts on a page'); m, c2, s2, ft, nc, sc, fl, _ = struct.unpack('<IIIIIIII', d[:32]); ok(m == 0xFEEDFACF and ft == 2 and fl & 0x200000, f'{name}: a program that may be placed anywhere')
    p, libs, mn, sig = 32, [], None, None
    for _ in range(nc):
        cmd, cs = struct.unpack('<II', d[p:p + 8])
        if cmd in (0xC, 0x80000018, 0x8000001F): o = struct.unpack('<I', d[p + 8:p + 12])[0]; libs.append(d[p + o:p + cs].split(b'\0')[0].decode())
        if cmd == 0x32: pf, mv, sdk = struct.unpack('<III', d[p + 8:p + 20]); mn = (pf, mv >> 16)
        if cmd == 0x1D: sig = struct.unpack('<II', d[p + 8:p + 16])
        p += cs
    ok(libs == ['/usr/lib/libSystem.B.dylib'], f'{name}: needs only what every Mac has {libs}'); ok(mn == (1, 11), f'{name}: macOS 11 or newer {mn}'); S = d[sig[0]:sig[0] + sig[1]]; mg, ln, cnt = struct.unpack('>III', S[:12]); ok(mg == 0xFADE0CC0, f'{name}: signature found'); blobs = {}
    for k in range(cnt): t, o = struct.unpack('>II', S[12 + k * 8:20 + k * 8]); blobs[t] = S[o:o + struct.unpack('>I', S[o + 4:o + 8])[0]]
    cd = blobs[0]; _, _, ver, flags, ho, io, ns, nco, limit, hs, ht, _, pg = struct.unpack('>IIIIIIIIIBBBB', cd[:40]); H = lambda b: hashlib.sha256(b).digest(); ok(flags & 2 and ht == 2 and hs == 32, f'{name}: local signature, SHA-256'); ok(cd[io:].split(b'\0')[0].decode() == P['CFBundleIdentifier'], f'{name}: made out to this app')
    ps = 1 << pg; ok(limit == sig[0] and nco == -(-limit // ps) and all(H(d[k * ps:min((k + 1) * ps, limit)]) == cd[ho + k * 32:ho + k * 32 + 32] for k in range(nco)), f'{name}: {nco} blocks of the program match'); slot = lambda k: cd[ho - k * 32:ho - k * 32 + 32]; ok(slot(1) == H(info), f'{name}: app information matches'); ok(slot(2) == H(blobs[2]), f'{name}: requirements match'); ok(slot(3) == H(seal), f'{name}: list of files matches')
L = plistlib.loads(seal)['files2']; have = {os.path.relpath(os.path.join(r, f), C) for r, _, fs in os.walk(C) for f in fs} - {'Info.plist', 'PkgInfo', '_CodeSignature/CodeResources', 'MacOS/' + P['CFBundleExecutable']}; ok(have == set(L), f'{len(L)} sealed files, none missing, none extra {have ^ set(L)}')
ok(all((v['hash2'] if isinstance(v, dict) else v) == hashlib.sha256(open(f'{C}/{k}', 'rb').read()).digest() for k, v in L.items()), 'every file matches its seal'); sys.exit(bad > 0)
