#!/usr/bin/env python3
"""
Script simple pour générer des icônes PNG sans dépendances
Crée des icônes basiques monochromes
"""

import os
import struct
import zlib

def create_simple_png(size, output_path):
    """Créer une icône PNG simple sans dépendances externes"""
    
    # Créer une image simple avec un cercle coloré
    # Format: RGBA
    pixels = []
    
    center_x = size / 2
    center_y = size / 2
    radius = size / 2
    
    # Couleurs (gradient bleu-violet)
    bg_color = (102, 126, 234, 255)  # #667eea
    
    for y in range(size):
        row = []
        for x in range(size):
            # Calculer la distance du centre
            dx = x - center_x
            dy = y - center_y
            distance = (dx*dx + dy*dy) ** 0.5
            
            if distance <= radius:
                # À l'intérieur du cercle
                if distance <= radius * 0.6:
                    # Centre blanc
                    if distance <= radius * 0.4:
                        # Document icon (rectangle bleu)
                        if (abs(x - center_x) <= radius * 0.3 and 
                            abs(y - center_y) <= radius * 0.35):
                            row.extend([102, 126, 234, 255])  # Bleu
                        else:
                            row.extend([255, 255, 255, 255])  # Blanc
                    else:
                        row.extend([255, 255, 255, 255])  # Blanc
                else:
                    # Bordure dégradée
                    ratio = (distance - radius * 0.6) / (radius * 0.4)
                    r = int(102 + (118 - 102) * ratio)
                    g = int(126 + (75 - 126) * ratio)
                    b = int(234 + (162 - 234) * ratio)
                    row.extend([r, g, b, 255])
            else:
                # Transparent à l'extérieur
                row.extend([0, 0, 0, 0])
        
        pixels.append(bytes(row))
    
    # Créer le fichier PNG
    def png_chunk(chunk_type, data):
        chunk = chunk_type + data
        return struct.pack('>I', len(data)) + chunk + struct.pack('>I', zlib.crc32(chunk) & 0xffffffff)
    
    # PNG signature
    png_data = b'\x89PNG\r\n\x1a\n'
    
    # IHDR chunk
    ihdr_data = struct.pack('>IIBBBBB', size, size, 8, 6, 0, 0, 0)
    png_data += png_chunk(b'IHDR', ihdr_data)
    
    # IDAT chunk
    raw_data = b''.join(b'\x00' + row for row in pixels)
    idat_data = zlib.compress(raw_data, 9)
    png_data += png_chunk(b'IDAT', idat_data)
    
    # IEND chunk
    png_data += png_chunk(b'IEND', b'')
    
    # Écrire le fichier
    with open(output_path, 'wb') as f:
        f.write(png_data)
    
    print(f"✓ Icône créée: {output_path} ({size}x{size})")

def main():
    """Générer toutes les icônes"""
    print("🎨 Génération des icônes PNG...")
    print()
    
    icons_dir = os.path.join(os.path.dirname(__file__), 'icons')
    os.makedirs(icons_dir, exist_ok=True)
    
    sizes = [16, 48, 128]
    
    try:
        for size in sizes:
            output_path = os.path.join(icons_dir, f'icon{size}.png')
            create_simple_png(size, output_path)
        
        print()
        print("✅ Toutes les icônes ont été générées avec succès!")
        print(f"📁 Emplacement: {icons_dir}")
        
    except Exception as e:
        print(f"❌ Erreur: {e}")
        print()
        print("💡 Utilisez generate_icons.html dans votre navigateur à la place")
        return 1
    
    return 0

if __name__ == '__main__':
    exit(main())

