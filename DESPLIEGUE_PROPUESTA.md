# 🚀 Guía de Despliegue - Propuesta Interactiva

## ✅ Estado Actual

✅ Archivos compilados en: `assets/propuesta/`
✅ URL de acceso: `https://ruta-digital.uk/propuesta/`
✅ Configuración Cloudflare Pages lista

---

## 📋 Pasos de Despliegue

### Paso 1: Hacer Push a GitHub

```bash
cd "C:\Users\Acer\Proyectos\ruta-digital\ruta-digital-web"

# Ver cambios
git status

# Agregar archivos
git add assets/propuesta/ DESPLIEGUE_PROPUESTA.md

# Commit
git commit -m "🚀 Agregar herramienta interactiva de propuestas"

# Push a main
git push origin main
```

### Paso 2: Verificar en Cloudflare Dashboard

1. Ve a: https://dash.cloudflare.com
2. Selecciona tu sitio
3. **Pages** → Verifica que el deploy se inició
4. Espera 1-2 minutos a que compile

### Paso 3: Probar en tu navegador

```
https://ruta-digital.uk/propuesta/
```

Deberías ver:
- Logo RUTA DIGITAL
- Botón "Descubrir propuesta"
- Interfaz oscura con colores cyan/verde

---

## 🔗 Links para Compartir

### Link Directo
```
https://ruta-digital.uk/propuesta/
```

### Con Email Pre-llenado (Cliente)
```
https://ruta-digital.uk/propuesta/?email=cliente@example.com
```

### En Email a Cliente
```
Hola [Nombre],

Hemos preparado una propuesta personalizada para tu negocio.

👉 Accede aquí: https://ruta-digital.uk/propuesta/

Responde 9 preguntas rápidas y obtén tu propuesta exclusiva.

⏱️ Tarda solo 5 minutos

---
RUTA DIGITAL
Tu éxito es nuestro éxito
```

---

## ⚙️ Configuración Cloudflare

**Verificar que esté habilitado:**

1. **Cloudflare Dashboard**
2. **Pages** → Tu sitio
3. **Settings** → **General**
4. Verificar que `pages_build_output_dir = "."` está correcto

**Si falta algo:**
```toml
# En wrangler.toml
name = "ruta-digital-web"
pages_build_output_dir = "."
```

---

## 🔄 Actualizar Propuesta

Cuando cambies servicios, precios o casos de éxito:

```bash
# 1. Edita en plantilla-para-propuesta/src/data/services.ts
# 2. Compila
cd plantilla-para-propuesta
npm run build

# 3. Copia archivos nuevos
Copy-Item "dist\*" "..\ruta-digital-web\assets\propuesta\" -Recurse -Force

# 4. Push a GitHub
cd ../ruta-digital-web
git add assets/propuesta/
git commit -m "🔄 Actualizar propuesta"
git push origin main

# 5. Espera 1-2 minutos a que Cloudflare redeploy
```

---

## ✨ Funcionalidades Incluidas

✅ **Cuestionario dinámico** - 9 preguntas  
✅ **Propuesta personalizada** - Generada al instante  
✅ **Sin valores visibles** - Más profesional, invita a contactar  
✅ **Botón WhatsApp** - Conecta directo con cliente  
✅ **Botón Teléfono** - Llamada directa  
✅ **Exportar PDF** - Cliente descarga propuesta  
✅ **Diseño responsivo** - Funciona en móvil/desktop  

---

## 🆘 Troubleshooting

### "Veo 404 cuando acceso"
- Espera 2-3 minutos a que Cloudflare compile
- Limpia cache del navegador: `Ctrl+Shift+R`

### "Veo pantalla en blanco"
- Abre consola: `F12`
- Revisa si hay errores rojo
- Copia el error y envíame

### "WhatsApp no funciona"
- Verifica que el número esté correcto en el código
- Prueba directamente: `https://wa.me/TUNUMERO`

### "PDF no descarga"
- Intenta desde Firefox en lugar de Chrome
- Verifica que no haya bloqueador de pop-ups

---

## 📊 Monitoreo

### Métricas Importantes
- **Visitantes únicos** → Cloudflare Analytics
- **Cuestionarios completados** → Google Analytics (si agregado)
- **PDFs descargados** → Revisar en correo

### Para Agregar Analytics (Opcional)

En `assets/propuesta/index.html`, después de `<head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

---

## 🎯 Próximos Pasos

1. **Confirma número WhatsApp** ☎️
2. **Prueba en producción** 🧪
3. **Comparte link en redes** 📱
4. **Monitorea conversiones** 📊
5. **Actualiza casos de éxito** 📈

---

**¿Dudas?** 
📞 +56 2 2914 4248
💬 https://wa.me/56229144248
