# Guía de Integración con tu Book

Esta guía te ayudará a integrar el sistema de diseño Besprone en tu proyecto book-ts.

## Paso 1: Copiar archivos necesarios

### Opción A: Copiar todo el sistema
```bash
# Desde el directorio del sistema de diseño
cp -r tokens/ /ruta/a/tu/book-ts/
cp -r components/ui/ /ruta/a/tu/book-ts/components/
cp lib/utils.ts /ruta/a/tu/book-ts/lib/
```

### Opción B: Copiar solo lo que necesitas
```bash
# Solo tokens
cp -r tokens/ /ruta/a/tu/book-ts/

# Solo componentes específicos
cp components/ui/Button.tsx /ruta/a/tu/book-ts/components/ui/
cp components/ui/Card.tsx /ruta/a/tu/book-ts/components/ui/
```

## Paso 2: Instalar dependencias

```bash
cd /ruta/a/tu/book-ts
npm install clsx tailwind-merge
```

## Paso 3: Actualizar Tailwind Config

Edita `tailwind.config.js` en tu book-ts:

```javascript
const { colors, fontSizes, fontWeights, spacing, borderRadius, shadows } = require('./tokens');

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: colors.primary,
        secondary: colors.secondary,
        neutral: colors.neutral,
        success: colors.success,
        warning: colors.warning,
        error: colors.error,
        info: colors.info,
      },
      fontSize: fontSizes,
      fontWeight: fontWeights,
      spacing: spacing,
      borderRadius: borderRadius,
      boxShadow: shadows,
    },
  },
  plugins: [],
};
```

## Paso 4: Actualizar tsconfig.json

Asegúrate de que tu `tsconfig.json` tenga el path alias:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

## Paso 5: Usar los componentes

### Ejemplo: Actualizar tu Button existente

Si ya tienes un componente Button, puedes reemplazarlo:

```tsx
// Antes
import Button from "@/components/ui/Button";

// Después (si copiaste el nuevo)
import { Button } from "@/components/ui";
```

### Ejemplo: Usar nuevos componentes

```tsx
import { Card, CardContent, CardHeader, Badge } from '@/components/ui';

export default function ProjectCard({ project }) {
  return (
    <Card variant="elevated">
      <CardHeader>
        <h3>{project.title}</h3>
        <Badge variant="primary">{project.category}</Badge>
      </CardHeader>
      <CardContent>
        <p>{project.description}</p>
      </CardContent>
    </Card>
  );
}
```

## Paso 6: Actualizar estilos globales (opcional)

Si quieres usar los estilos globales del sistema de diseño:

```css
/* En tu app/globals.css */
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

/* Agrega los estilos personalizados del sistema */
```

## Migración gradual

No necesitas cambiar todo de una vez. Puedes:

1. **Empezar con los tokens**: Usa los colores y espaciados en tus componentes existentes
2. **Reemplazar componentes uno por uno**: Empieza con Button, luego Card, etc.
3. **Mantener compatibilidad**: Los componentes nuevos funcionan junto con los antiguos

## Ejemplo completo de migración

### Antes:
```tsx
<div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900/60 p-6">
  <h3 className="text-lg font-semibold mb-4">Título</h3>
  <p className="text-sm text-slate-700 dark:text-slate-300">Contenido</p>
</div>
```

### Después:
```tsx
<Card variant="filled">
  <CardHeader>
    <Typography variant="h5">Título</Typography>
  </CardHeader>
  <CardContent>
    <Typography variant="bodySmall">Contenido</Typography>
  </CardContent>
</Card>
```

## Troubleshooting

### Error: Cannot find module '@/tokens'
- Verifica que copiaste la carpeta `tokens/`
- Verifica que `tsconfig.json` tiene el path alias `@/*`

### Error: Module not found 'clsx'
- Ejecuta `npm install clsx tailwind-merge`

### Los colores no se aplican
- Verifica que `tailwind.config.js` importa y extiende los tokens
- Reinicia el servidor de desarrollo

### Los componentes no tienen estilos
- Verifica que Tailwind está procesando los archivos correctos en `content`
- Verifica que `globals.css` importa Tailwind

## Próximos pasos

1. Revisa la [documentación completa](./DOCUMENTATION.md)
2. Explora los [ejemplos de componentes](./app/page.tsx)
3. Personaliza los tokens según tus necesidades
4. Agrega nuevos componentes según los necesites

