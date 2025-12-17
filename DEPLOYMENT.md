# Guía de Deployment - Sistema de Asistencia

Esta guía describe cómo desplegar el frontend del Sistema de Asistencia en Netlify para ambientes de certificación y producción.

## 🎯 Requisitos Previos

1. Cuenta en [Netlify](https://www.netlify.com/)
2. Repositorio en GitHub/GitLab vinculado
3. Backend desplegado en Render con URL accesible
4. Base de datos PostgreSQL en Supabase configurada

## 📦 Preparación del Proyecto

Antes de desplegar, asegúrate de que el proyecto compile correctamente:

```bash
# Instalar dependencias
bun install

# Verificar que el build funciona
bun run build

# Probar el build localmente
bun run preview
```

## 🌐 Deployment en Netlify

### Opción 1: Despliegue desde Git (Recomendado)

#### 1. Conectar Repositorio

1. Ir a [Netlify](https://app.netlify.com/)
2. Click en "Add new site" → "Import an existing project"
3. Conectar con GitHub/GitLab
4. Seleccionar el repositorio `sistema-asistencia-chilcos`
5. Autorizar el acceso

#### 2. Configurar Build Settings

En la sección "Build settings":

- **Branch to deploy**: `main` (o la rama que uses)
- **Base directory**: (dejar vacío)
- **Build command**: `bun run build`
- **Publish directory**: `dist`
- **Functions directory**: (dejar vacío)

#### 3. Configurar Variables de Entorno

En "Site configuration" → "Environment variables", agregar:

**Para Ambiente de Certificación:**
```
VITE_API_URL=https://tu-backend-certificacion.onrender.com
VITE_ENVIRONMENT=certificacion
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=tu-key-publica
```

**Para Ambiente de Producción:**
```
VITE_API_URL=https://tu-backend-produccion.onrender.com
VITE_ENVIRONMENT=produccion
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=tu-key-publica
```

#### 4. Desplegar

Click en "Deploy site" y esperar a que termine el build.

### Opción 2: Despliegue Manual (CLI)

#### 1. Instalar Netlify CLI

```bash
npm install -g netlify-cli
```

#### 2. Login en Netlify

```bash
netlify login
```

#### 3. Build Local

```bash
# Configurar variables de entorno en .env
cp .env.example .env
# Editar .env con los valores de producción

# Construir
bun run build
```

#### 4. Deploy

```bash
# Deploy de prueba
netlify deploy

# Deploy a producción
netlify deploy --prod
```

## 🔧 Configuración de Dominios

### Dominio Personalizado

1. En Netlify: "Site configuration" → "Domain management"
2. Click "Add custom domain"
3. Ingresar tu dominio (ej: `asistencia.tuempresa.cl`)
4. Configurar DNS según instrucciones de Netlify

### Subdominios Recomendados

- **Certificación**: `certificacion.asistencia.tuempresa.cl`
- **Producción**: `asistencia.tuempresa.cl`

## 🔒 Configuración de Seguridad

### HTTPS

Netlify proporciona HTTPS automático con Let's Encrypt. Asegúrate de:

1. Activar "Force HTTPS" en "Domain management"
2. Verificar que el certificado SSL esté activo

### Headers de Seguridad

El archivo `netlify.toml` ya incluye headers de seguridad. Verifica que estén aplicados:

```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    X-XSS-Protection = "1; mode=block"
```

## 🎨 Personalización del Sitio

### Cambiar Nombre del Sitio

1. "Site configuration" → "General" → "Site details"
2. Click "Change site name"
3. Ingresar nombre deseado (ej: `asistencia-chilcos-cert`)

### Configurar Favicon y Metadata

Editar `index.html` en el repositorio:

```html
<link rel="icon" type="image/svg+xml" href="/favicon.ico" />
<title>Sistema de Asistencia - Certificado DT</title>
<meta name="description" content="Sistema de control de asistencia laboral certificado por la Dirección del Trabajo de Chile" />
```

## 📊 Monitoreo y Analytics

### Netlify Analytics (Opcional)

1. "Analytics" → "Enable Analytics"
2. Costo: $9/mes por sitio
3. Incluye: visitas, top pages, fuentes de tráfico

### Google Analytics

Agregar en `index.html` antes del `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

## 🚀 Continuous Deployment

### Configuración Automática

Una vez conectado el repositorio, cada push a la rama principal desplegará automáticamente:

1. Push a `main` → Deploy automático a producción
2. Pull Request → Deploy preview automático

### Deploy Previews

Netlify crea un preview único para cada PR:
- URL: `deploy-preview-{pr-number}--{site-name}.netlify.app`
- Útil para revisar cambios antes de mergear

## 🔄 Rollback

Si un deployment causa problemas:

1. Ir a "Deploys"
2. Encontrar el último deployment estable
3. Click en "..." → "Publish deploy"

## 📝 Checklist de Deployment

### Antes del Primer Deploy

- [ ] Backend desplegado y accesible
- [ ] Base de datos creada y poblada
- [ ] Variables de entorno configuradas
- [ ] Build exitoso localmente (`bun run build`)
- [ ] Tests pasando (si existen)

### Certificación DT

- [ ] Sitio desplegado en ambiente gratuito
- [ ] URL estable y accesible
- [ ] Documentación técnica preparada
- [ ] Manuales de usuario creados
- [ ] Demostración funcional lista

### Producción

- [ ] Dominio personalizado configurado
- [ ] HTTPS activo y forzado
- [ ] Variables de producción configuradas
- [ ] Backup del sitio anterior (si existe)
- [ ] Plan de rollback preparado
- [ ] Monitoreo configurado

## 🆘 Troubleshooting

### Build Failed

```bash
# Verificar localmente
bun run build

# Ver logs detallados en Netlify
# "Deploys" → Click en deploy fallido → "Deploy log"
```

### Error 404 en Rutas

Verificar que `netlify.toml` tenga la configuración de redirects:

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Variables de Entorno No Funcionan

- Deben empezar con `VITE_` para ser accesibles en el frontend
- Verificar que estén configuradas en Netlify UI
- Re-desplegar después de cambiar variables

### API CORS Errors

Verificar que el backend tenga configurado CORS para el dominio de Netlify:

```javascript
// En el backend
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://asistencia-chilcos-cert.netlify.app',
    'https://asistencia-chilcos.netlify.app',
    'https://tudominio.cl'
  ]
}));
```

## 📚 Recursos Adicionales

- [Documentación de Netlify](https://docs.netlify.com/)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html#netlify)
- [React Router con Netlify](https://ui.dev/react-router-cannot-get-url-refresh)

## 📞 Soporte

Para problemas específicos de deployment, contactar al equipo de desarrollo o consultar la documentación oficial de Netlify.
