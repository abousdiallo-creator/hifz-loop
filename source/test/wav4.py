import struct
n=8000*4; WAV=b"RIFF"+struct.pack("<I",36+n)+b"WAVEfmt "+struct.pack("<IHHIIHH",16,1,1,8000,8000,1,8)+b"data"+struct.pack("<I",n)+b"\x80"*n
def audio(rt):
    h=rt.request.headers.get("range"); a=int(h.split("=")[1].split("-")[0]) if h else 0
    rt.fulfill(status=206 if h else 200,headers={"content-type":"audio/wav","accept-ranges":"bytes",**({"content-range":f"bytes {a}-{len(WAV)-1}/{len(WAV)}"} if h else {})},body=WAV[a:])
