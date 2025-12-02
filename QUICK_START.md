# ⚡ Inicio Rápido

Guía rápida para empezar a usar el sistema de diseño Besprone.

## 🚀 Para Desarrollo Local

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar en desarrollo
npm run dev

# 3. Abrir en navegador
# http://localhost:3000
```

## 📦 Para Usar en tu Book

### Opción 1: Copiar Componentes

```bash
# Desde el directorio del sistema de diseño
cp -r tokens/ /ruta/a/tu/book-ts/
cp -r components/ui/ /ruta/a/tu/book-ts/components/
cp lib/utils.ts /ruta/a/tu/book-ts/lib/
```

### Opción 2: Instalar como Paquete (Futuro)

```bash
npm install besprone-design-system
```

## 🎨 Uso Básico

```tsx
import { Button, Card, Typography, Container } from '@/components/ui';

export default function Page() {
  return (
    <Container size="lg">
      <Typography variant="h1">Mi Book</Typography>
      <Card variant="elevated">
        <CardContent>
          <Button variant="primary">Contáctame</Button>
        </CardContent>
      </Card>
    </Container>
  );
}
```

## 📤 Para Deployment

### Vercel (Más Fácil)

1. Conecta tu repo en [vercel.com](https://vercel.com)
2. ¡Listo! Deploy automático

### Servidor Propio

```bash
# 1. Configurar
cp deploy.config.sh.example deploy.config.sh
# Edita deploy.config.sh

# 2. Deploy
./scripts/deploy.sh
```

## 📚 Documentación Completa

- [README.md](./README.md) - Documentación general
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Guía de deployment
- [SETUP_REPOSITORY.md](./SETUP_REPOSITORY.md) - Configuración de Git
- [DOCUMENTATION.md](./DOCUMENTATION.md) - Detalles de componentes
- [INTEGRATION.md](./INTEGRATION.md) - Integración con tu book

## 🆘 ¿Problemas?

1. Verifica que Node.js >= 20
2. Reinstala dependencias: `rm -rf node_modules && npm install`
3. Revisa la documentación completa
4. Abre un issue en el repositorio

---

¡Listo para empezar! 🎉

