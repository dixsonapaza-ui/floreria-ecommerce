# 🚀 Guía de Despliegue - Ecommerce en Internet (GRATIS)

Esta guía te ayudará a subir tu proyecto a internet de forma **completamente gratuita** para exponerlo en clases.

## 📋 Resumen

- **Frontend (React + Vite)**: Vercel (gratis)
- **Backend (Django)**: Render (gratis)

---

## 🎯 PARTE 1: Desplegar Backend en Render (GRATIS)

### Paso 1: Preparar el Backend

1. **Crear cuenta en Render**: Ve a https://render.com y crea una cuenta gratuita (puedes usar GitHub)

2. **Subir el código a GitHub** (si no lo has hecho):
   ```bash
   # En la raíz del proyecto
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
   git push -u origin main
   ```

### Paso 2: Crear Web Service en Render

1. Ve a tu dashboard de Render: https://dashboard.render.com
2. Click en **"New +"** → **"Web Service"**
3. Conecta tu repositorio de GitHub
4. Configura el servicio:
   - **Name**: `ecommerce-backend` (o el nombre que prefieras)
   - **Environment**: `Python 3`
   - **Build Command**: 
     ```bash
     pip install -r requirements.txt && python manage.py migrate
     ```
   - **Start Command**: 
     ```bash
     gunicorn ecommerce.wsgi:application
     ```
   - **Plan**: Selecciona **"Free"** (gratis)

5. **Variables de Entorno** (en la sección "Environment"):
   - `SECRET_KEY`: Genera una nueva clave secreta (puedes usar: `python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"`)
   - `DEBUG`: `False` (para producción)
   - `ALLOWED_HOSTS`: `tu-backend.onrender.com` (Render te dará la URL)

6. Click en **"Create Web Service"**

7. **Espera a que se despliegue** (puede tardar 5-10 minutos la primera vez)

8. **Copia la URL** que Render te da (algo como: `https://ecommerce-backend-xxxx.onrender.com`)

### Paso 3: Configurar CORS en el Backend

Edita `backend/ecommerce/settings.py` y actualiza:

```python
# Para producción - reemplaza con tu URL de Render
CORS_ALLOWED_ORIGINS = [
    "https://tu-frontend.vercel.app",
    "http://localhost:5173",  # Para desarrollo local
]
CORS_ALLOW_ALL_ORIGINS = False  # Cambiar a False en producción
```

**Nota**: Después de hacer este cambio, haz commit y push a GitHub. Render se actualizará automáticamente.

---

## 🎨 PARTE 2: Desplegar Frontend en Vercel (GRATIS)

### Paso 1: Preparar el Frontend

1. **Crear cuenta en Vercel**: Ve a https://vercel.com y crea una cuenta (puedes usar GitHub)

### Paso 2: Desplegar desde GitHub

1. Ve a https://vercel.com/new
2. Conecta tu repositorio de GitHub
3. Configura el proyecto:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend` (importante: selecciona la carpeta frontend)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

4. **Variables de Entorno**:
   - Click en "Environment Variables"
   - Agrega:
     - **Name**: `VITE_API_URL`
     - **Value**: `https://tu-backend.onrender.com/api/` (la URL de tu backend en Render)
   - Click en "Add"

5. Click en **"Deploy"**

6. **Espera a que se despliegue** (1-2 minutos)

7. **¡Listo!** Vercel te dará una URL como: `https://tu-proyecto.vercel.app`

---

## 🔄 Actualizar CORS del Backend con la URL de Vercel

Una vez que tengas la URL de Vercel:

1. Ve a tu proyecto en Render
2. Ve a "Environment" → Edita las variables
3. Actualiza `CORS_ALLOWED_ORIGINS` en `settings.py` con tu URL de Vercel
4. Haz commit y push a GitHub
5. Render se actualizará automáticamente

---

## ✅ Verificación Final

1. **Frontend**: Abre tu URL de Vercel en el navegador
2. **Backend**: Prueba `https://tu-backend.onrender.com/api/` en el navegador (deberías ver algo de Django REST Framework)
3. **Prueba la conexión**: En el frontend, intenta hacer login o ver productos

---

## 🆘 Solución de Problemas

### El frontend no se conecta al backend
- Verifica que `VITE_API_URL` en Vercel tenga la URL correcta del backend
- Verifica que CORS esté configurado correctamente en el backend
- Revisa la consola del navegador para ver errores

### El backend no inicia en Render
- Verifica que `requirements.txt` tenga todas las dependencias
- Revisa los logs en Render para ver el error específico
- Asegúrate de que `gunicorn` esté en `requirements.txt`

### Error 404 en Vercel
- Verifica que `vercel.json` esté en la carpeta `frontend`
- Asegúrate de que el "Root Directory" en Vercel sea `frontend`

---

## 📝 Notas Importantes

- **Render Free Plan**: El servicio se "duerme" después de 15 minutos de inactividad. La primera petición puede tardar ~30 segundos en despertar.
- **Vercel Free Plan**: Perfecto para proyectos de demostración, muy rápido y confiable.
- **Base de datos**: Si necesitas persistencia de datos, Render ofrece PostgreSQL gratis, pero requiere configuración adicional.

---

## 🎉 ¡Listo!

Tu proyecto estará disponible en:
- **Frontend**: `https://tu-proyecto.vercel.app`
- **Backend API**: `https://tu-backend.onrender.com/api/`
- **Admin Django**: `https://tu-backend.onrender.com/admin/`

¡Perfecto para exponer en clases! 🚀

