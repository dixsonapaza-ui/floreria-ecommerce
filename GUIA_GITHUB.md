# 📦 Guía para Subir Proyecto a GitHub

## ✅ Paso 1: Verificar Configuración de Git

Si aún no has configurado tu nombre y email en Git, ejecuta estos comandos:

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu-email@ejemplo.com"
```

**Nota**: Ya hemos hecho el commit inicial, así que si no tienes configurado Git, hazlo ahora antes de continuar.

---

## 🚀 Paso 2: Crear Repositorio en GitHub

1. **Ve a GitHub**: Abre https://github.com en tu navegador
2. **Inicia sesión** (o crea una cuenta si no tienes una)
3. **Crea un nuevo repositorio**:
   - Click en el botón **"+"** (arriba a la derecha) → **"New repository"**
   - O ve directamente a: https://github.com/new

4. **Configura el repositorio**:
   - **Repository name**: `ecommerce-full` (o el nombre que prefieras)
   - **Description**: "Ecommerce full stack project - React + Django" (opcional)
   - **Visibility**: 
     - ✅ **Public** (recomendado para proyectos de demostración)
     - O **Private** (si prefieres mantenerlo privado)
   - ⚠️ **NO marques** "Add a README file" (ya tenemos archivos)
   - ⚠️ **NO marques** "Add .gitignore" (ya tenemos uno)
   - ⚠️ **NO marques** "Choose a license" (a menos que quieras)

5. **Click en "Create repository"**

---

## 📤 Paso 3: Conectar y Subir el Código

GitHub te mostrará instrucciones, pero aquí están los comandos que debes ejecutar:

### Opción A: Si es la primera vez (recomendado)

Abre PowerShell o Terminal en la carpeta del proyecto y ejecuta:

```bash
cd "C:\Users\Usuario\Desktop\ecommerce-full\ecommerce-full\ecommerce-full"

# Agregar el repositorio remoto (REEMPLAZA TU_USUARIO y TU_REPOSITORIO)
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git

# Cambiar a la rama main (si no estás ya en ella)
git branch -M main

# Subir el código
git push -u origin main
```

**Ejemplo real**:
Si tu usuario es `juanperez` y tu repositorio es `ecommerce-full`, el comando sería:
```bash
git remote add origin https://github.com/juanperez/ecommerce-full.git
git branch -M main
git push -u origin main
```

### Opción B: Si GitHub te da una URL diferente

GitHub puede sugerirte usar SSH o HTTPS. Si prefieres HTTPS (más fácil), usa:
```bash
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
```

---

## 🔐 Paso 4: Autenticación

Cuando ejecutes `git push`, GitHub te pedirá autenticarte:

### Si usas HTTPS:
- **Usuario**: Tu nombre de usuario de GitHub
- **Contraseña**: **NO uses tu contraseña normal**
  - Si tienes **2FA activado** (recomendado), necesitas un **Personal Access Token**
  - Si no tienes 2FA, usa tu contraseña normal

### Crear Personal Access Token (si es necesario):
1. Ve a: https://github.com/settings/tokens
2. Click en **"Generate new token"** → **"Generate new token (classic)"**
3. Dale un nombre: `ecommerce-project`
4. Selecciona el scope: **`repo`** (marca la casilla completa)
5. Click en **"Generate token"**
6. **Copia el token** (solo se muestra una vez)
7. Cuando Git te pida la contraseña, **pega el token** en lugar de la contraseña

---

## ✅ Paso 5: Verificar

1. Ve a tu repositorio en GitHub: `https://github.com/TU_USUARIO/TU_REPOSITORIO`
2. Deberías ver todos tus archivos
3. ¡Listo! 🎉

---

## 🔄 Para Futuros Cambios

Cada vez que hagas cambios y quieras subirlos:

```bash
# Ver qué archivos cambiaron
git status

# Agregar los cambios
git add .

# Hacer commit
git commit -m "Descripción de los cambios"

# Subir a GitHub
git push
```

---

## 🆘 Solución de Problemas

### Error: "remote origin already exists"
```bash
# Elimina el remoto existente
git remote remove origin
# Luego vuelve a agregarlo con el comando correcto
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
```

### Error: "authentication failed"
- Verifica que tu usuario y token/contraseña sean correctos
- Si usas 2FA, asegúrate de usar un Personal Access Token, no tu contraseña

### Error: "failed to push some refs"
```bash
# Primero haz pull (por si hay cambios en GitHub)
git pull origin main --allow-unrelated-histories
# Luego push
git push -u origin main
```

---

## 📝 Nota Importante

Una vez que tengas el código en GitHub, podrás:
- ✅ Conectarlo con Vercel para el frontend
- ✅ Conectarlo con Render para el backend
- ✅ Tener un respaldo de tu código
- ✅ Compartir el proyecto fácilmente

¡Sigue con la guía de despliegue (`DESPLIEGUE.md`) una vez que tengas el código en GitHub! 🚀

