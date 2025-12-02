import { Button, Card, CardContent, CardHeader, Input, Typography, Badge } from '@/components/ui';

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <div className="max-w-6xl mx-auto px-4 py-16 space-y-16">
        {/* Header */}
        <header className="text-center space-y-4">
          <Typography variant="display" className="text-primary-600 dark:text-primary-400">
            Besprone Design System
          </Typography>
          <Typography variant="body" className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            Sistema de diseño completo para tu book. Incluye tokens, componentes reutilizables y documentación.
          </Typography>
        </header>

        {/* Buttons Section */}
        <section className="space-y-6">
          <Typography variant="h2">Botones</Typography>
          <div className="flex flex-wrap gap-4">
            <Button variant="primary" size="md">Primary</Button>
            <Button variant="secondary" size="md">Secondary</Button>
            <Button variant="ghost" size="md">Ghost</Button>
            <Button variant="outline" size="md">Outline</Button>
            <Button variant="danger" size="md">Danger</Button>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button variant="primary" size="sm">Small</Button>
            <Button variant="primary" size="md">Medium</Button>
            <Button variant="primary" size="lg">Large</Button>
          </div>
        </section>

        {/* Cards Section */}
        <section className="space-y-6">
          <Typography variant="h2">Tarjetas</Typography>
          <div className="grid md:grid-cols-3 gap-6">
            <Card variant="default">
              <CardHeader>
                <Typography variant="h4">Card Default</Typography>
              </CardHeader>
              <CardContent>
                <Typography variant="bodySmall">
                  Tarjeta con borde sutil y fondo blanco.
                </Typography>
              </CardContent>
            </Card>

            <Card variant="elevated">
              <CardHeader>
                <Typography variant="h4">Card Elevated</Typography>
              </CardHeader>
              <CardContent>
                <Typography variant="bodySmall">
                  Tarjeta con sombra para mayor elevación.
                </Typography>
              </CardContent>
            </Card>

            <Card variant="outlined">
              <CardHeader>
                <Typography variant="h4">Card Outlined</Typography>
              </CardHeader>
              <CardContent>
                <Typography variant="bodySmall">
                  Tarjeta con borde destacado.
                </Typography>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Inputs Section */}
        <section className="space-y-6">
          <Typography variant="h2">Inputs</Typography>
          <div className="max-w-md space-y-4">
            <Input
              label="Email"
              type="email"
              placeholder="tu@email.com"
            />
            <Input
              label="Contraseña"
              type="password"
              placeholder="••••••••"
            />
            <Input
              label="Con error"
              type="text"
              error="Este campo es requerido"
            />
            <Input
              label="Con ayuda"
              type="text"
              helperText="Este texto te ayudará a completar el campo"
            />
          </div>
        </section>

        {/* Badges Section */}
        <section className="space-y-6">
          <Typography variant="h2">Badges</Typography>
          <div className="flex flex-wrap gap-4">
            <Badge variant="primary">Primary</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="error">Error</Badge>
            <Badge variant="info">Info</Badge>
          </div>
          <div className="flex flex-wrap gap-4">
            <Badge variant="primary" size="sm">Small</Badge>
            <Badge variant="primary" size="md">Medium</Badge>
            <Badge variant="primary" size="lg">Large</Badge>
          </div>
        </section>

        {/* Typography Section */}
        <section className="space-y-6">
          <Typography variant="h2">Tipografía</Typography>
          <div className="space-y-4">
            <Typography variant="display">Display Text</Typography>
            <Typography variant="h1">Heading 1</Typography>
            <Typography variant="h2">Heading 2</Typography>
            <Typography variant="h3">Heading 3</Typography>
            <Typography variant="h4">Heading 4</Typography>
            <Typography variant="body">
              Body text - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </Typography>
            <Typography variant="bodySmall">
              Body Small - Texto más pequeño para información secundaria.
            </Typography>
            <Typography variant="caption">Caption text</Typography>
            <Typography variant="label">Label text</Typography>
          </div>
        </section>

        {/* Colors Section */}
        <section className="space-y-6">
          <Typography variant="h2">Colores</Typography>
          <div className="grid md:grid-cols-5 gap-4">
            {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((shade) => (
              <div key={shade} className="space-y-2">
                <div
                  className={`h-20 rounded-lg bg-primary-${shade} border border-neutral-200 dark:border-neutral-800`}
                />
                <Typography variant="caption" className="text-center block">
                  {shade}
                </Typography>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center space-y-6 py-12">
          <Typography variant="h2">
            ¿Listo para usar este sistema de diseño?
          </Typography>
          <Typography variant="body" className="text-neutral-600 dark:text-neutral-400">
            Revisa la documentación para integrarlo en tu proyecto.
          </Typography>
          <div className="flex justify-center gap-4">
            <Button variant="primary" size="lg" href="#">
              Ver Documentación
            </Button>
            <Button variant="outline" size="lg" href="#">
              GitHub
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}

