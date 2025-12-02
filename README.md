# Besprone Design System

Sistema de diseño completo para Besprone Book. Incluye tokens de diseño, componentes reutilizables y documentación.

## 🚀 Tecnologías

- **Next.js 16** - Framework React con SSR
- **TypeScript** - Tipado estático
- **Tailwind CSS 4** - Estilos utility-first
- **React 19** - Biblioteca UI

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Construir para producción
npm run build

# Iniciar servidor de producción
npm start
```

## 📁 Estructura del Proyecto

```
besprone-design-system/
├── app/                    # App Router de Next.js
│   └── globals.css        # Estilos globales
├── components/             # Componentes React
│   └── ui/                # Componentes UI reutilizables
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Input.tsx
│       ├── Typography.tsx
│       ├── Badge.tsx
│       ├── Container.tsx
│       ├── Separator.tsx
│       ├── Avatar.tsx
│       ├── Spinner.tsx
│       └── Link.tsx
├── tokens/                 # Tokens de diseño
│   ├── colors.ts          # Paleta de colores
│   ├── typography.ts      # Tipografía
│   ├── spacing.ts         # Espaciado
│   ├── shadows.ts         # Sombras
│   └── borders.ts         # Bordes
├── lib/                    # Utilidades
│   └── utils.ts           # Funciones helper
└── tailwind.config.ts      # Configuración de Tailwind
```

## 🎨 Tokens de Diseño

### Colores

El sistema incluye una paleta completa de colores:

- **Primary**: Violeta (#8b5cf6)
- **Secondary**: Azul (#0ea5e9)
- **Neutral**: Escala de grises
- **Semánticos**: Success, Warning, Error, Info

### Tipografía

Escalas tipográficas predefinidas:
- Display, H1-H6
- Body, Body Small
- Caption, Label

### Espaciado

Sistema basado en múltiplos de 4px (0.25rem)

## 🧩 Componentes

### Button

```tsx
import { Button } from '@/components/ui';

<Button variant="primary" size="md" href="/contacto">
  Contáctame
</Button>
```

Variantes: `primary`, `secondary`, `ghost`, `outline`, `danger`
Tamaños: `sm`, `md`, `lg`

### Card

```tsx
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui';

<Card variant="elevated">
  <CardHeader>
    <h3>Título</h3>
  </CardHeader>
  <CardContent>
    Contenido de la tarjeta
  </CardContent>
  <CardFooter>
    Acciones
  </CardFooter>
</Card>
```

### Input

```tsx
import { Input } from '@/components/ui';

<Input
  label="Email"
  type="email"
  placeholder="tu@email.com"
  error="Campo requerido"
/>
```

### Typography

```tsx
import { Typography } from '@/components/ui';

<Typography variant="h1">Título Principal</Typography>
<Typography variant="body">Texto de cuerpo</Typography>
```

### Container

```tsx
import { Container } from '@/components/ui';

<Container size="lg">
  Contenido centrado con ancho máximo
</Container>
```

Tamaños: `sm`, `md`, `lg`, `xl`, `full`

### Separator

```tsx
import { Separator } from '@/components/ui';

<Separator orientation="horizontal" />
```

### Avatar

```tsx
import { Avatar } from '@/components/ui';

<Avatar src="/profile.jpg" alt="Perfil" size="lg" fallback="MD" />
```

### Spinner

```tsx
import { Spinner } from '@/components/ui';

<Spinner size="md" variant="primary" />
```

### Link

```tsx
import { Link } from '@/components/ui';

<Link href="/about" variant="primary" external>
  Enlace externo
</Link>
```

## 🌙 Modo Oscuro

El sistema soporta modo oscuro/claro automáticamente usando la clase `dark`:

```tsx
// En tu layout o ThemeProvider
<html className="dark">
```

## 📤 Deployment

Consulta la [guía completa de deployment](./DEPLOYMENT.md) para instrucciones detalladas.

### Opciones de Deployment

- **Vercel** (Recomendado para inicio rápido)
- **Netlify** (Alternativa fácil)
- **Servidor Propio** (Control total)
- **GitHub Actions** (CI/CD automático)

### Inicio Rápido

```bash
# Para servidor propio
cp deploy.config.sh.example deploy.config.sh
# Edita deploy.config.sh con tus credenciales
./scripts/deploy.sh
```

Ver [DEPLOYMENT.md](./DEPLOYMENT.md) para más detalles.

## 🔧 Configuración para tu Book

Para usar este sistema de diseño en tu book:

1. Copia la carpeta `tokens/` a tu proyecto book-ts
2. Copia los componentes de `components/ui/` que necesites
3. Actualiza `tailwind.config.ts` con los tokens
4. Importa los componentes donde los necesites

## 📝 Licencia

MIT

## 👤 Autor

Marco De Castilla

