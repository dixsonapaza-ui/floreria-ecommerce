# 🔧 Solución de Problemas - Despliegue

## Problema 1: Archivos estáticos no se cargan (CSS/JS del admin)

### Solución aplicada:
1. ✅ WhiteNoise agregado al MIDDLEWARE
2. ✅ STATIC_ROOT cambiado a 'staticfiles'
3. ✅ STATICFILES_STORAGE configurado

### Pasos para aplicar en Render:

1. **Actualizar Build Command en Render:**
   ```
   cd backend && pip install -r requirements.txt && python manage.py collectstatic --noinput && python manage.py migrate
   ```

2. **Hacer commit y push de los cambios:**
   ```bash
   git add .
   git commit -m "Fix: Configurar WhiteNoise para archivos estáticos"
   git push
   ```

3. **Render se actualizará automáticamente**

---

## Problema 2: Frontend no muestra productos

### Posibles causas:
1. Variable de entorno `VITE_API_URL` no está configurada correctamente
2. CORS no está permitiendo las peticiones
3. El backend está "dormido" (plan gratuito)

### Soluciones:

#### Verificar variable de entorno en Vercel:
- Debe ser: `https://floreria-backend-npad.onrender.com/api/`
- Sin barra al final: `/api/` (no `/api//`)

#### Verificar CORS en Render:
- Variable `CORS_ALLOW_ALL_ORIGINS` debe ser `True`

#### Si el backend está dormido:
- La primera petición puede tardar 30-50 segundos
- Espera y recarga la página

---

## Comandos útiles:

### Verificar productos en el backend:
```bash
# En tu máquina local
curl https://floreria-backend-npad.onrender.com/api/products/products/
```

### Ver logs del backend en Render:
- Ve a tu servicio en Render → Logs

### Ver logs del frontend en Vercel:
- Ve a tu proyecto en Vercel → Deployments → Click en el deployment → View Function Logs

---

## Checklist de verificación:

- [ ] Build Command en Render incluye `collectstatic`
- [ ] WhiteNoise está en MIDDLEWARE
- [ ] STATIC_ROOT es 'staticfiles'
- [ ] Variable `VITE_API_URL` en Vercel apunta al backend correcto
- [ ] CORS_ALLOW_ALL_ORIGINS está en True en Render
- [ ] Cambios pusheados a GitHub
- [ ] Render hizo nuevo deploy
- [ ] Vercel hizo nuevo deploy (si cambiaste variables)

