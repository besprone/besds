# ✅ Próximos Pasos

Tu sistema de diseño está listo. Aquí están los pasos siguientes:

## 🎯 Paso 1: Verificar que todo funciona

```bash
# Ejecutar en desarrollo
npm run dev

# Abre http://localhost:3000 en tu navegador
# Deberías ver la página de demostración del sistema de diseño
```

## 📦 Paso 2: Preparar el Repositorio Git

```bash
# 1. Agregar todos los archivos
git add .

# 2. Hacer commit inicial
git commit -m "feat: sistema de diseño Besprone completo

- Componentes UI: Button, Card, Input, Typography, Badge, Container, Separator, Avatar, Spinner, Link
- Tokens de diseño: colores, tipografía, espaciado, sombras, bordes
- Documentación completa
- Scripts de deployment
- Configuración para servidor propio y Vercel"

# 3. Crear repositorio en GitHub/GitLab/Bitbucket
#    - Ve a tu plataforma preferida
#    - Crea un nuevo repositorio (ej: besprone-design-system)
#    - NO inicialices con README (ya lo tenemos)

# 4. Conectar con el remoto
git remote add origin https://github.com/TU-USUARIO/besprone-design-system.git
# O con SSH:
# git remote add origin git@github.com:TU-USUARIO/besprone-design-system.git

# 5. Subir código
git push -u origin main
```

## 🚀 Paso 3: Deployment

### Opción A: Vercel (Más Fácil - Recomendado)

1. Ve a [vercel.com](https://vercel.com)
2. Conecta tu repositorio de GitHub
3. Vercel detectará automáticamente Next.js
4. ¡Deploy automático en cada push!

### Opción B: Servidor Propio

```bash
# 1. Configurar credenciales
cp deploy.config.sh.example deploy.config.sh
# Edita deploy.config.sh con tus datos:
# - SERVER_USER
# - SERVER_HOST
# - SERVER_PATH
# - SERVER_PORT

# 2. Deploy
./scripts/deploy.sh
```

**Requisitos en el servidor:**
- Node.js 20+
- PM2 (opcional, recomendado): `npm install -g pm2`
- Nginx (opcional, para proxy reverso)

## 📚 Paso 4: Integrar con tu Book

```bash
# Desde el directorio del sistema de diseño
cd /Users/Marco_De_Castilla_V/besprone\ DS

# Copiar tokens y componentes a tu book
cp -r tokens/ ~/Documents/book-ts/
cp -r components/ui/ ~/Documents/book-ts/components/
cp lib/utils.ts ~/Documents/book-ts/lib/

# En tu book-ts, instalar dependencias adicionales
cd ~/Documents/book-ts
npm install clsx tailwind-merge

# Actualizar tailwind.config.ts en tu book
# (Ver INTEGRATION.md para detalles)
```

## 🎨 Paso 5: Personalizar (Opcional)

1. **Cambiar colores**: Edita `tokens/colors.ts`
2. **Agregar componentes**: Crea en `components/ui/` y exporta desde `index.ts`
3. **Modificar tipografía**: Edita `tokens/typography.ts`

## 📝 Checklist Final

- [ ] Proyecto se ejecuta en desarrollo (`npm run dev`)
- [ ] Build funciona (`npm run build`)
- [ ] Repositorio Git inicializado y conectado
- [ ] Código subido a GitHub/GitLab
- [ ] Deployment configurado (Vercel o servidor propio)
- [ ] Sistema integrado en tu book (opcional)

## 🔗 Enlaces Útiles

- [README.md](./README.md) - Documentación principal
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Guía completa de deployment
- [SETUP_REPOSITORY.md](./SETUP_REPOSITORY.md) - Configuración de Git
- [QUICK_START.md](./QUICK_START.md) - Inicio rápido
- [INTEGRATION.md](./INTEGRATION.md) - Integración con tu book

## 🆘 ¿Necesitas Ayuda?

1. Revisa la documentación en los archivos `.md`
2. Verifica que Node.js >= 20
3. Reinstala dependencias: `rm -rf node_modules && npm install`
4. Abre un issue en el repositorio

---

¡Tu sistema de diseño está listo para usar! 🎉

