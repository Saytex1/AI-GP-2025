#!/bin/bash

# Script de setup pour l'extension CV & Lettre Optimiseur
# Usage: bash setup.sh

echo "======================================"
echo "📄 CV & Lettre Optimiseur - Setup"
echo "======================================"
echo ""

# Vérifier que nous sommes dans le bon répertoire
if [ ! -f "manifest.json" ]; then
    echo "❌ Erreur: manifest.json introuvable"
    echo "Veuillez exécuter ce script depuis le dossier de l'extension"
    exit 1
fi

echo "✅ Répertoire de l'extension trouvé"
echo ""

# Créer le dossier icons s'il n'existe pas
if [ ! -d "icons" ]; then
    echo "📁 Création du dossier icons..."
    mkdir -p icons
    echo "✅ Dossier icons créé"
else
    echo "✅ Dossier icons existe déjà"
fi
echo ""

# Créer le dossier exemples s'il n'existe pas
if [ ! -d "exemples" ]; then
    echo "📁 Création du dossier exemples..."
    mkdir -p exemples
    echo "✅ Dossier exemples créé"
else
    echo "✅ Dossier exemples existe déjà"
fi
echo ""

# Vérifier si Python est installé
if command -v python3 &> /dev/null; then
    echo "🐍 Python 3 détecté: $(python3 --version)"
    
    # Demander si l'utilisateur veut installer Pillow
    echo ""
    echo "Voulez-vous installer Pillow pour générer les icônes avec Python? (y/n)"
    read -r response
    
    if [[ "$response" =~ ^([yY][eE][sS]|[yY])$ ]]; then
        echo "📦 Installation de Pillow..."
        pip3 install --user pillow
        
        if [ $? -eq 0 ]; then
            echo "✅ Pillow installé avec succès"
            echo ""
            echo "🎨 Génération des icônes..."
            python3 generate_icons.py
            
            if [ $? -eq 0 ]; then
                echo "✅ Icônes générées avec succès!"
            else
                echo "⚠️  Erreur lors de la génération des icônes avec Python"
                echo "💡 Utilisez generate_icons.html dans votre navigateur à la place"
            fi
        else
            echo "⚠️  Erreur lors de l'installation de Pillow"
            echo "💡 Utilisez generate_icons.html dans votre navigateur à la place"
        fi
    else
        echo "⏭️  Installation de Pillow ignorée"
        echo "💡 Vous pouvez utiliser generate_icons.html dans votre navigateur"
    fi
else
    echo "⚠️  Python 3 non détecté"
    echo "💡 Utilisez generate_icons.html dans votre navigateur pour générer les icônes"
fi

echo ""
echo "======================================"
echo "📋 Prochaines étapes:"
echo "======================================"
echo ""

# Vérifier si les icônes existent
if [ -f "icons/icon16.png" ] && [ -f "icons/icon48.png" ] && [ -f "icons/icon128.png" ]; then
    echo "✅ Les icônes sont prêtes!"
else
    echo "⚠️  Icônes manquantes. Pour les générer:"
    echo "   1. Ouvrez generate_icons.html dans Chrome"
    echo "   2. Cliquez sur 'Générer les icônes'"
    echo "   3. Téléchargez les 3 icônes"
    echo "   4. Placez-les dans le dossier icons/"
    echo ""
fi

echo "📖 1. Lisez QUICK_START.md pour un guide rapide (5 min)"
echo "🔧 2. Installez l'extension dans Chrome:"
echo "   - Allez sur chrome://extensions/"
echo "   - Activez le Mode développeur"
echo "   - Cliquez sur 'Charger l'extension non empaquetée'"
echo "   - Sélectionnez ce dossier: $(pwd)"
echo ""
echo "🔑 3. Obtenez une clé API Gemini:"
echo "   https://makersuite.google.com/app/apikey"
echo ""
echo "📄 4. Consultez les exemples dans exemples/"
echo ""
echo "======================================"
echo "✨ Bonne chance dans vos recherches!"
echo "======================================"

