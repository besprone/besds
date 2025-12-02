# 📦 Guía de Configuración del Repositorio

Esta guía te ayudará a configurar el repositorio Git para tu sistema de diseño.

## 🚀 Inicializar Repositorio

### 1. Inicializar Git (si no está inicializado)

```bash
git init
```

### 2. Agregar archivos

```bash
git add .
git commit -m "Initial commit: Besprone Design System"
```

### 3. Crear repositorio en GitHub/GitLab/Bitbucket

1. Ve a tu plataforma preferida
2. Crea un nuevo repositorio (ej: `besprone-design-system`)
3. **NO** inicialices con README, .gitignore o licencia (ya los tenemos)

### 4. Conectar repositorio local con remoto

```bash
# Reemplaza con tu URL
git remote add origin https://github.com/tu-usuario/besprone-design-system.git

# O con SSH
git remote add origin git@github.com:tu-usuario/besprone-design-system.git
```

### 5. Subir código

```bash
git branch -M main
git push -u origin main
```

## 🌿 Estructura de Ramas Recomendada

```bash
# Rama principal (producción)
main

# Rama de desarrollo
develop

# Ramas de features
feature/nombre-feature
```

### Crear y trabajar con ramas

```bash
# Crear rama de desarrollo
git checkout -b develop
git push -u origin develop

# Crear rama de feature
git checkout -b feature/nuevo-componente
# ... hacer cambios ...
git add .
git commit -m "feat: agregar nuevo componente"
git push -u origin feature/nuevo-componente
```

## 📝 Convenciones de Commits

Usa [Conventional Commits](https://www.conventionalcommits.org/):

```bash
feat: agregar componente Avatar
fix: corregir estilos del Button
docs: actualizar documentación
style: formatear código
refactor: reorganizar estructura
test: agregar tests
chore: actualizar dependencias
```

## 🔐 Configuración de Secrets (GitHub Actions)

Si usas GitHub Actions para deployment automático:

1. Ve a Settings → Secrets and variables → Actions
2. Agrega los siguientes secrets:

```
SERVER_HOST          # IP o dominio de tu servidor
SERVER_USER          # Usuario SSH
SERVER_SSH_KEY       # Clave privada SSH
SERVER_DEPLOY_PATH   # Ruta en el servidor (ej: /var/www/design-system)
```

### Generar clave SSH (si no tienes)

```bash
ssh-keygen -t ed25519 -C "tu-email@ejemplo.com"
# Guarda la clave en ~/.ssh/id_ed25519

# Copia la clave pública al servidor
ssh-copy-id usuario@tu-servidor.com

# Copia la clave privada a GitHub Secrets
cat ~/.ssh/id_ed25519
```

## 📋 Checklist Pre-Deployment

Antes de hacer push a producción:

- [ ] Todos los tests pasan
- [ ] No hay errores de linting
- [ ] Documentación actualizada
- [ ] Variables de entorno configuradas
- [ ] Secrets configurados (si usas CI/CD)
- [ ] README actualizado
- [ ] Changelog actualizado (opcional)

## 🔄 Workflow Recomendado

### Desarrollo Diario

```bash
# 1. Actualizar desde remoto
git checkout develop
git pull origin develop

# 2. Crear rama de feature
git checkout -b feature/mi-feature

# 3. Hacer cambios y commits
git add .
git commit -m "feat: descripción"

# 4. Push y crear Pull Request
git push -u origin feature/mi-feature
```

### Release a Producción

```bash
# 1. Merge a develop
git checkout develop
git merge feature/mi-feature
git push origin develop

# 2. Merge a main (después de revisión)
git checkout main
git merge develop
git push origin main

# 3. Crear tag de versión
git tag -a v1.0.0 -m "Release v1.0.0"
git push origin v1.0.0
```

## 🏷️ Versionado

El proyecto usa [Semantic Versioning](https://semver.org/):

- **MAJOR** (1.0.0): Cambios incompatibles
- **MINOR** (0.1.0): Nuevas funcionalidades compatibles
- **PATCH** (0.0.1): Correcciones de bugs

Actualiza la versión en `package.json`:

```json
{
  "version": "1.0.0"
}
```

## 📚 Recursos Adicionales

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Flow](https://guides.github.com/introduction/flow/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Semantic Versioning](https://semver.org/)

## 🆘 Troubleshooting

### Error: "remote origin already exists"

```bash
git remote remove origin
git remote add origin tu-url
```

### Error: "failed to push some refs"

```bash
git pull origin main --rebase
git push origin main
```

### Deshacer último commit (sin push)

```bash
git reset --soft HEAD~1
```

### Ver historial

```bash
git log --oneline --graph --all
```

---

¿Necesitas ayuda? Abre un issue en el repositorio.

