# ⚡ Despliegue Rápido - 5 Minutos

## 🎯 Resumen Ultra Rápido

### Backend en Render (GRATIS)
1. Ve a https://render.com → Crea cuenta
2. "New +" → "Web Service" → Conecta GitHub
3. Configura:
   - **Build Command**: `pip install -r requirements.txt && python manage.py migrate`
   - **Start Command**: `gunicorn ecommerce.wsgi:application`
   - **Plan**: Free
4. Variables de entorno:
   - `SECRET_KEY`: Genera con: `python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"`
   - `DEBUG`: `False`
5. Copia la URL que te da Render (ej: `https://ecommerce-backend-xxxx.onrender.com`)

### Frontend en Vercel (GRATIS)
1. Ve a https://vercel.com → Crea cuenta
2. "New Project" → Conecta GitHub
3. Configura:
   - **Root Directory**: `frontend`
   - **Framework**: Vite
4. Variables de entorno:
   - `VITE_API_URL`: `https://tu-backend.onrender.com/api/` (la URL de Render)
5. Deploy → ¡Listo!

### Actualizar CORS
1. Una vez tengas la URL de Vercel
2. En Render, agrega variable de entorno:
   - `CORS_ALLOW_ALL_ORIGINS`: `False`
   - `CORS_ALLOWED_ORIGINS`: `https://tu-proyecto.vercel.app`
3. Haz commit y push (Render se actualiza automáticamente)

## 📖 Guía Completa
Lee `DESPLIEGUE.md` para instrucciones detalladas paso a paso.

## ✅ Checklist
- [ ] Backend desplegado en Render
- [ ] Frontend desplegado en Vercel
- [ ] Variable `VITE_API_URL` configurada en Vercel
- [ ] CORS configurado en Render
- [ ] Probar login/productos en el frontend

¡Listo para exponer en clases! 🚀

