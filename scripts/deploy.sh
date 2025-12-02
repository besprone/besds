#!/bin/bash

# Script de deployment para servidor propio
# Configura las variables en deploy.config.sh o como variables de entorno

set -e  # Salir si hay algún error

# Cargar configuración si existe
if [ -f "deploy.config.sh" ]; then
  source deploy.config.sh
fi

# Variables de configuración (pueden ser sobrescritas por deploy.config.sh o env vars)
SERVER_USER=${SERVER_USER:-"tu-usuario"}
SERVER_HOST=${SERVER_HOST:-"tu-servidor.com"}
SERVER_PATH=${SERVER_PATH:-"/var/www/design-system"}
SERVER_PORT=${SERVER_PORT:-22}
PM2_APP_NAME=${PM2_APP_NAME:-"besprone-design-system"}
NODE_ENV=${NODE_ENV:-"production"}

echo "🚀 Iniciando deployment a $SERVER_USER@$SERVER_HOST:$SERVER_PATH"

# Verificar que las variables estén configuradas
if [ "$SERVER_USER" = "tu-usuario" ] || [ "$SERVER_HOST" = "tu-servidor.com" ]; then
  echo "⚠️  Advertencia: Usa variables de entorno o crea deploy.config.sh"
  echo "   Ejemplo:"
  echo "   export SERVER_USER=usuario"
  echo "   export SERVER_HOST=servidor.com"
  echo "   export SERVER_PATH=/var/www/design-system"
fi

# Construir el proyecto
echo "📦 Construyendo proyecto..."
npm ci
npm run build

if [ $? -ne 0 ]; then
  echo "❌ Error al construir el proyecto"
  exit 1
fi

# Crear directorio temporal para deployment
TEMP_DIR=$(mktemp -d)
echo "📁 Preparando archivos en $TEMP_DIR"

# Copiar archivos necesarios
cp -r .next $TEMP_DIR/
cp -r public $TEMP_DIR/ 2>/dev/null || true
cp package.json $TEMP_DIR/
cp package-lock.json $TEMP_DIR/ 2>/dev/null || true
cp next.config.ts $TEMP_DIR/
cp tsconfig.json $TEMP_DIR/

# Crear script de inicio para el servidor
cat > $TEMP_DIR/start.sh << 'EOF'
#!/bin/bash
cd "$(dirname "$0")"
npm ci --production
npm start
EOF
chmod +x $TEMP_DIR/start.sh

# Sincronizar archivos con el servidor
echo "📤 Subiendo archivos al servidor..."
rsync -avz --delete \
  -e "ssh -p $SERVER_PORT" \
  --exclude 'node_modules' \
  --exclude '.git' \
  --exclude '.next/cache' \
  $TEMP_DIR/ $SERVER_USER@$SERVER_HOST:$SERVER_PATH/

if [ $? -ne 0 ]; then
  echo "❌ Error durante la sincronización"
  rm -rf $TEMP_DIR
  exit 1
fi

# Limpiar directorio temporal
rm -rf $TEMP_DIR

# Ejecutar comandos en el servidor
echo "🔄 Configurando servidor..."
ssh -p $SERVER_PORT $SERVER_USER@$SERVER_HOST << EOF
  cd $SERVER_PATH
  npm ci --production
  
  # Reiniciar con PM2 si está disponible
  if command -v pm2 &> /dev/null; then
    pm2 restart $PM2_APP_NAME || pm2 start start.sh --name "$PM2_APP_NAME" --interpreter bash
    pm2 save
    echo "✅ Aplicación reiniciada con PM2"
  else
    echo "⚠️  PM2 no está instalado. Reinicia manualmente el servicio."
  fi
EOF

echo "✅ Deployment completado exitosamente"
echo "🌐 Tu sistema de diseño está disponible en: http://$SERVER_HOST"


