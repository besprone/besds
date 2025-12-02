# Documentación del Sistema de Diseño Besprone

## Guía de Uso

### Instalación en tu proyecto Book

1. **Copia los tokens de diseño:**
   ```bash
   cp -r tokens/ /ruta/a/tu/book-ts/
   ```

2. **Copia los componentes que necesites:**
   ```bash
   cp -r components/ui/ /ruta/a/tu/book-ts/components/
   ```

3. **Actualiza tu `tailwind.config.ts`:**
   ```typescript
   import { colors, fontSizes, fontWeights, spacing, borderRadius, shadows } from './tokens';
   
   // Agrega los tokens a tu configuración existente
   ```

4. **Instala dependencias adicionales:**
   ```bash
   npm install clsx tailwind-merge
   ```

## Tokens de Diseño

### Colores

#### Uso en Tailwind
```tsx
<div className="bg-primary-500 text-white">
  Contenido
</div>
```

#### Uso en código TypeScript
```typescript
import { colors } from '@/tokens';

const primaryColor = colors.primary[500];
```

### Tipografía

#### Estilos predefinidos
```tsx
import { Typography } from '@/components/ui';

<Typography variant="h1">Título</Typography>
<Typography variant="body">Texto</Typography>
```

#### Uso directo con Tailwind
```tsx
<h1 className="text-4xl font-bold leading-tight">
  Título
</h1>
```

### Espaciado

```tsx
<div className="p-4 m-6">  {/* 16px padding, 24px margin */}
  Contenido
</div>
```

## Componentes

### Button

**Props:**
- `variant`: 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger'
- `size`: 'sm' | 'md' | 'lg'
- `href`: string (opcional, convierte el botón en link)
- `disabled`: boolean

**Ejemplo:**
```tsx
<Button variant="primary" size="md" href="/contacto">
  Contáctame
</Button>
```

### Card

**Variantes:**
- `default`: Borde sutil
- `elevated`: Con sombra
- `outlined`: Solo borde
- `filled`: Fondo coloreado

**Ejemplo:**
```tsx
<Card variant="elevated">
  <CardHeader>
    <h3>Título</h3>
  </CardHeader>
  <CardContent>
    Contenido
  </CardContent>
</Card>
```

### Input

**Props:**
- `label`: string
- `error`: string (mensaje de error)
- `helperText`: string (texto de ayuda)
- Todos los props nativos de `<input>`

**Ejemplo:**
```tsx
<Input
  label="Email"
  type="email"
  placeholder="tu@email.com"
  error={errors.email}
/>
```

## Mejores Prácticas

1. **Usa los tokens en lugar de valores hardcodeados**
   ```tsx
   // ❌ Mal
   <div className="p-[16px] text-[#8b5cf6]">
   
   // ✅ Bien
   <div className="p-4 text-primary-500">
   ```

2. **Usa componentes del sistema cuando sea posible**
   ```tsx
   // ❌ Mal
   <button className="px-4 py-2 bg-blue-500...">
   
   // ✅ Bien
   <Button variant="primary" size="md">
   ```

3. **Mantén consistencia en espaciado**
   ```tsx
   // Usa múltiplos de 4px
   <div className="space-y-4">  {/* 16px */}
   <div className="space-y-6">  {/* 24px */}
   ```

## Personalización

### Cambiar colores primarios

Edita `tokens/colors.ts`:
```typescript
export const colors = {
  primary: {
    // Cambia estos valores
    500: '#tu-color-principal',
    // ...
  },
};
```

### Agregar nuevos componentes

1. Crea el componente en `components/ui/`
2. Exporta desde `components/ui/index.ts`
3. Documenta su uso

## Integración con tu Book

### Paso 1: Actualizar tailwind.config.ts

```typescript
import { colors, fontSizes, fontWeights, spacing, borderRadius, shadows } from './tokens';

export default {
  theme: {
    extend: {
      colors: {
        primary: colors.primary,
        // ... otros colores
      },
      // ... otros tokens
    },
  },
};
```

### Paso 2: Importar componentes

```tsx
// En tu página o componente
import { Button, Card, CardContent } from '@/components/ui';
```

### Paso 3: Usar en tu código

```tsx
export default function Home() {
  return (
    <div>
      <Card variant="elevated">
        <CardContent>
          <Button variant="primary" href="/contacto">
            Contáctame
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
```

## Troubleshooting

### Los colores no se aplican
- Verifica que `tailwind.config.ts` incluya los tokens
- Asegúrate de que Tailwind esté procesando los archivos correctos

### Los componentes no se renderizan
- Verifica las importaciones
- Asegúrate de que `tsconfig.json` tenga el path alias `@/*` configurado

### Errores de TypeScript
- Ejecuta `npm run type-check`
- Verifica que todas las dependencias estén instaladas

