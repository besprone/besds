# 🚀 Guía de Deployment

Esta guía te ayudará a desplegar el sistema de diseño Besprone en diferentes plataformas.

## 📋 Tabla de Contenidos

- [Requisitos Previos](#requisitos-previos)
- [Deployment en Vercel](#deployment-en-vercel)
- [Deployment en Netlify](#deployment-en-netlify)
- [Deployment en Servidor Propio](#deployment-en-servidor-propio)
- [Deployment con GitHub Actions](#deployment-con-github-actions)
- [Configuración de Dominio](#configuración-de-dominio)
- [Troubleshooting](#troubleshooting)

## 🔧 Requisitos Previos

- Node.js 20 o superior
- npm o yarn
- Git
- (Opcional) PM2 para gestión de procesos en servidor propio

## ☁️ Deployment en Vercel (Recomendado)

Vercel es la plataforma más sencilla para desplegar Next.js.

### Pasos:

1. **Instala Vercel CLI** (opcional):
   ```bash
   npm i -g vercel
   ```

2. **Conecta tu repositorio**:
   - Ve a [vercel.com](https://vercel.com)
   - Importa tu repositorio de GitHub/GitLab/Bitbucket
   - Vercel detectará automáticamente Next.js

3. **O despliega desde CLI**:
   ```bash
   vercel
   ```

4. **Configuración automática**:
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm ci`

### Variables de Entorno (si las necesitas):

En el dashboard de Vercel, agrega variables de entorno en Settings → Environment Variables.

## 🌐 Deployment en Netlify

### Pasos:

1. **Conecta tu repositorio** en [netlify.com](https://netlify.com)

2. **Configuración de build**:
   - Build command: `npm run build`
   - Publish directory: `.next`

3. **Para export estático**, modifica `next.config.ts`:
   ```typescript
   output: 'export',
   ```

## 🖥️ Deployment en Servidor Propio

### Opción 1: Usando el Script de Deployment

1. **Configura las variables**:
   ```bash
   cp deploy.config.sh.example deploy.config.sh
   # Edita deploy.config.sh con tus credenciales
   ```

2. **Ejecuta el script**:
   ```bash
   chmod +x scripts/deploy.sh
   ./scripts/deploy.sh
   ```

### Opción 2: Deployment Manual

1. **Construye el proyecto**:
   ```bash
   npm ci
   npm run build
   ```

2. **Sube los archivos al servidor**:
   ```bash
   rsync -avz --delete \
     --exclude 'node_modules' \
     --exclude '.git' \
     .next/ usuario@servidor.com:/var/www/design-system/
   ```

3. **En el servidor, instala dependencias y ejecuta**:
   ```bash
   cd /var/www/design-system
   npm ci --production
   npm start
   ```

### Configuración con PM2 (Recomendado)

PM2 mantiene tu aplicación corriendo y la reinicia automáticamente.

1. **Instala PM2**:
   ```bash
   npm install -g pm2
   ```

2. **Inicia la aplicación**:
   ```bash
   cd /var/www/design-system
   pm2 start npm --name "besprone-design-system" -- start
   pm2 save
   pm2 startup  # Para iniciar automáticamente al reiniciar el servidor
   ```

3. **Comandos útiles de PM2**:
   ```bash
   pm2 list              # Ver aplicaciones
   pm2 logs              # Ver logs
   pm2 restart all       # Reiniciar todas
   pm2 stop all          # Detener todas
   ```

### Configuración con Nginx (Recomendado)

Crea un archivo de configuración de Nginx:

```nginx
server {
    listen 80;
    server_name design-system.tu-dominio.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Luego recarga Nginx:
```bash
sudo nginx -t
sudo systemctl reload nginx
```

### Configuración con SSL (Let's Encrypt)

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d design-system.tu-dominio.com
```

## 🔄 Deployment con GitHub Actions

El proyecto incluye un workflow de GitHub Actions que:

1. Construye el proyecto en cada push
2. Ejecuta tests y linters
3. (Opcional) Despliega automáticamente al servidor

### Configuración:

1. **Agrega secrets en GitHub**:
   - Ve a Settings → Secrets and variables → Actions
   - Agrega:
     - `SERVER_HOST`: IP o dominio de tu servidor
     - `SERVER_USER`: Usuario SSH
     - `SERVER_SSH_KEY`: Clave privada SSH
     - `SERVER_DEPLOY_PATH`: Ruta en el servidor

2. **El workflow se ejecutará automáticamente** en cada push a `main`

## 🌍 Configuración de Dominio

### 1. Configura DNS

Agrega un registro A o CNAME apuntando a tu servidor:

```
A     design-system    tu-ip-servidor
# o
CNAME design-system    tu-servidor.com
```

### 2. Configura Next.js (si está en subdirectorio)

Si tu aplicación está en un subdirectorio (ej: `/design-system`), actualiza `next.config.ts`:

```typescript
basePath: '/design-system',
```

### 3. Verifica el deployment

```bash
curl http://tu-dominio.com
```

## 🔍 Troubleshooting

### Error: "Port 3000 already in use"

```bash
# Encuentra el proceso
lsof -i :3000
# Mata el proceso
kill -9 <PID>
```

### Error: "Cannot find module"

```bash
# Reinstala dependencias
rm -rf node_modules package-lock.json
npm install
```

### La aplicación no se actualiza

1. Limpia la caché de Next.js:
   ```bash
   rm -rf .next
   npm run build
   ```

2. Reinicia PM2:
   ```bash
   pm2 restart besprone-design-system
   ```

### Problemas con permisos

```bash
# Asegúrate de que el usuario tenga permisos
sudo chown -R $USER:$USER /var/www/design-system
```

## 📝 Checklist de Deployment

- [ ] Repositorio configurado en GitHub/GitLab
- [ ] Variables de entorno configuradas (si aplica)
- [ ] Dominio configurado (si aplica)
- [ ] SSL/HTTPS configurado (recomendado)
- [ ] PM2 configurado (servidor propio)
- [ ] Nginx configurado (servidor propio)
- [ ] Monitoreo configurado (opcional)
- [ ] Backups configurados (recomendado)

## 🔗 Enlaces Útiles

- [Documentación de Next.js Deployment](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [PM2 Documentation](https://pm2.keymetrics.io/docs/)
- [Nginx Documentation](https://nginx.org/en/docs/)

## 💡 Tips

1. **Usa variables de entorno** para configuración sensible
2. **Configura CI/CD** para deployments automáticos
3. **Monitorea tu aplicación** con herramientas como PM2 Plus o Sentry
4. **Haz backups regulares** de tu configuración
5. **Usa HTTPS** siempre en producción

---

¿Necesitas ayuda? Abre un issue en el repositorio.

