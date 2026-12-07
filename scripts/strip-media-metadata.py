#!/usr/bin/env python3
"""Entfernt beschreibende Metadaten ohne Neukodierung der Bild-/Videodaten.

Aufruf: python3 scripts/strip-media-metadata.py DATEI ...
Videos benötigen ffmpeg; JPEG/PNG verwenden nur die Python-Standardbibliothek.
Farbprofile und für die Wiedergabe erforderliche Containerinformationen bleiben.
"""
import argparse
from pathlib import Path
import struct
import subprocess
import tempfile


def clean_image(data, suffix):
    if suffix in ('.jpg', '.jpeg'):
        if data[:2] != b'\xff\xd8':
            raise ValueError('Kein JPEG')
        output = bytearray(data[:2])
        pos = 2
        while pos < len(data):
            start = pos
            if data[pos] != 255:
                raise ValueError('Ungültiger JPEG-Marker')
            while data[pos] == 255:
                pos += 1
            marker = data[pos]
            pos += 1
            if marker in (0xDA, 0xD9):
                output.extend(data[start:])
                break
            length = int.from_bytes(data[pos:pos+2], 'big')
            if length < 2 or pos + length > len(data):
                raise ValueError('Ungültige JPEG-Segmentlänge')
            # EXIF/XMP, IPTC/Photoshop und Kommentare. APP2-ICC bleibt erhalten.
            if marker not in (0xE1, 0xED, 0xFE):
                output.extend(data[start:pos+length])
            pos += length
        return bytes(output)
    if data[:8] != b'\x89PNG\r\n\x1a\n':
        raise ValueError('Kein PNG')
    output = bytearray(data[:8])
    pos = 8
    while pos < len(data):
        length = struct.unpack('>I', data[pos:pos+4])[0]
        kind = data[pos+4:pos+8]
        end = pos + length + 12
        if end > len(data):
            raise ValueError('Ungültige PNG-Chunklänge')
        if kind not in (b'eXIf', b'tEXt', b'zTXt', b'iTXt', b'tIME'):
            output.extend(data[pos:end])
        pos = end
    return bytes(output)


def strip_file(path):
    path = Path(path)
    suffix = path.suffix.lower()
    if suffix in ('.png', '.jpg', '.jpeg'):
        original = path.read_bytes()
        cleaned = clean_image(original, suffix)
        if original != cleaned:
            path.write_bytes(cleaned)
    elif suffix in ('.mp4', '.mov', '.webm'):
        with tempfile.TemporaryDirectory(prefix='talk-metadata-') as folder:
            output = Path(folder) / path.name
            subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path),
                            '-map', '0:v?', '-map', '0:a?', '-c', 'copy',
                            '-map_metadata', '-1', '-map_metadata:s', '-1',
                            '-map_chapters', '-1', '-fflags', '+bitexact',
                            '-movflags', '+faststart', str(output)], check=True)
            path.write_bytes(output.read_bytes())
    else:
        raise ValueError(f'Nicht unterstütztes Format: {suffix}')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('files', nargs='+', type=Path)
    for file in parser.parse_args().files:
        strip_file(file)
        print(file)
