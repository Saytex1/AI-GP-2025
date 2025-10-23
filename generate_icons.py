#!/usr/bin/env python3
"""
Script pour générer les icônes de l'extension
Nécessite: pip install pillow
"""

from PIL import Image, ImageDraw, ImageFont
import os

def create_icon(size, output_path):
    """Créer une icône avec un gradient et un emoji"""
    # Créer une nouvelle image avec un fond transparent
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Dessiner un cercle avec un gradient (simplifié)
    # Couleur de fond: gradient violet-bleu (#667eea à #764ba2)
    for i in range(size):
        # Gradient radial simplifié
        ratio = i / size
        r = int(102 + (118 - 102) * ratio)  # 667eea -> 764ba2
        g = int(126 + (75 - 126) * ratio)
        b = int(234 + (162 - 234) * ratio)
        
        # Dessiner des cercles concentriques pour simuler un gradient
        if i < size // 2:
            draw.ellipse([i, i, size-i, size-i], fill=(r, g, b, 255))
    
    # Ajouter un cercle blanc au centre pour le contraste
    margin = size // 4
    draw.ellipse([margin, margin, size-margin, size-margin], 
                 fill=(255, 255, 255, 255))
    
    # Dessiner un symbole de document au centre
    center_margin = size // 3
    # Rectangle pour le document
    draw.rounded_rectangle(
        [center_margin, center_margin, size-center_margin, size-center_margin],
        radius=size//20,
        fill=(102, 126, 234, 255),
        outline=(118, 75, 162, 255),
        width=max(1, size//64)
    )
    
    # Lignes pour simuler du texte
    line_margin = center_margin + size // 16
    line_spacing = size // 16
    line_width = max(1, size // 32)
    
    for i in range(3):
        y = line_margin + i * line_spacing
        draw.line(
            [(line_margin + size//32, y), (size - center_margin - size//16, y)],
            fill=(255, 255, 255, 255),
            width=line_width
        )
    
    # Sauvegarder l'image
    img.save(output_path, 'PNG')
    print(f"✓ Icône créée: {output_path}")

def main():
    """Générer toutes les icônes nécessaires"""
    icons_dir = os.path.join(os.path.dirname(__file__), 'icons')
    os.makedirs(icons_dir, exist_ok=True)
    
    sizes = [16, 48, 128]
    
    for size in sizes:
        output_path = os.path.join(icons_dir, f'icon{size}.png')
        create_icon(size, output_path)
    
    print("\n✅ Toutes les icônes ont été générées avec succès!")

if __name__ == '__main__':
    main()

