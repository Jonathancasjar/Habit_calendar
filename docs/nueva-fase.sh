#!/bin/bash

# 🚀 Script para crear documentación de nueva fase
# Uso: ./docs/nueva-fase.sh [numero] [nombre-fase]
# Ejemplo: ./docs/nueva-fase.sh 4 "API-Routes-Backend"

set -e  # Exit on error

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Función para imprimir mensajes con color
print_message() {
    local color=$1
    local message=$2
    echo -e "${color}${message}${NC}"
}

# Validar argumentos
if [ $# -ne 2 ]; then
    print_message $RED "❌ Error: Se requieren exactamente 2 argumentos"
    echo ""
    echo "Uso: $0 [numero] [nombre-fase]"
    echo "Ejemplo: $0 4 API-Routes-Backend"
    echo "Ejemplo: $0 5 Interfaz-Calendario"
    exit 1
fi

NUMERO_FASE=$1
NOMBRE_FASE=$2
FECHA_ACTUAL=$(date +"%d %B %Y")

# Validar que el número sea realmente un número
if ! [[ "$NUMERO_FASE" =~ ^[0-9]+$ ]]; then
    print_message $RED "❌ Error: El número de fase debe ser un número entero"
    exit 1
fi

# Generar nombre de archivo
ARCHIVO_DESTINO="docs/FASE-${NUMERO_FASE}-${NOMBRE_FASE}.md"

# Verificar que no existe el archivo
if [ -f "$ARCHIVO_DESTINO" ]; then
    print_message $YELLOW "⚠️  El archivo $ARCHIVO_DESTINO ya existe."
    read -p "¿Deseas sobrescribirlo? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        print_message $BLUE "✋ Operación cancelada"
        exit 0
    fi
fi

# Verificar que existe el template
TEMPLATE_SOURCE="docs/templates-documentacion/TEMPLATE-DOCUMENTO-FASE.md"
if [ ! -f "$TEMPLATE_SOURCE" ]; then
    print_message $RED "❌ Error: No se encuentra el template en $TEMPLATE_SOURCE"
    exit 1
fi

print_message $BLUE "🚀 Creando documentación para Fase $NUMERO_FASE: $NOMBRE_FASE..."

# Copiar template y personalizar
cp "$TEMPLATE_SOURCE" "$ARCHIVO_DESTINO"

# Personalizar el template con valores específicos
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    sed -i '' "s/Fase X: \[NOMBRE DE LA FASE\]/Fase $NUMERO_FASE: $NOMBRE_FASE/g" "$ARCHIVO_DESTINO"
    sed -i '' "s/\[DD Mes YYYY\]/$FECHA_ACTUAL/g" "$ARCHIVO_DESTINO"
    sed -i '' "s/🔄 EN PROGRESO/🔄 EN PROGRESO/g" "$ARCHIVO_DESTINO"
else
    # Linux/Windows WSL
    sed -i "s/Fase X: \[NOMBRE DE LA FASE\]/Fase $NUMERO_FASE: $NOMBRE_FASE/g" "$ARCHIVO_DESTINO"
    sed -i "s/\[DD Mes YYYY\]/$FECHA_ACTUAL/g" "$ARCHIVO_DESTINO"
    sed -i "s/🔄 EN PROGRESO/🔄 EN PROGRESO/g" "$ARCHIVO_DESTINO"
fi

print_message $GREEN "✅ ¡Archivo creado exitosamente!"
echo ""
print_message $BLUE "📍 Ubicación: $ARCHIVO_DESTINO"
echo ""
print_message $YELLOW "📋 Próximos pasos:"
echo "1. Edita el archivo y completa la metadata en el header"
echo "2. Durante el desarrollo: captura outputs y errores reales"
echo "3. Post-desarrollo: llena todas las secciones del template"
echo "4. Antes de publicar: usa docs/templates-documentacion/CHECKLIST-CALIDAD-DOCUMENTACION.md"
echo ""
print_message $BLUE "💡 Tips:"
echo "• Usa 'code $ARCHIVO_DESTINO' para abrir en VS Code"
echo "• Consulta docs/FASE-3-SISTEMA-AUTENTICACION.md como ejemplo de referencia"
echo "• Lee docs/templates-documentacion/GUIA-CREACION-DOCUMENTOS-FASE.md para metodología completa"
echo ""
print_message $GREEN "🎯 ¡Happy documenting!"