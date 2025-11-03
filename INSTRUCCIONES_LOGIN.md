# EduRA - Página de Login
## Plataforma de Aprendizaje con Realidad Aumentada

### ✅ Funcionalidades Implementadas

#### 1. **Cabecera**
- ✅ Logo de EduRA con imagen personalizada
- ✅ Selector de idioma (Español/English)
- ✅ Botón de cambio de tema (Light/Dark mode)

#### 2. **Inicio de Sesión (Login)**
- ✅ Campo de correo electrónico con validación en tiempo real
- ✅ Campo de contraseña con opción de mostrar/ocultar
- ✅ Checkbox "Recordar sesión"
- ✅ Enlace "¿Olvidaste tu contraseña?"
- ✅ Validación de email (@, dominio válido)
- ✅ Feedback visual inmediato (bordes verdes cuando los datos son correctos)
- ✅ Bloqueo temporal después de 3 intentos fallidos (60 segundos)
- ✅ Mensajes de éxito/error con notificaciones toast

#### 3. **Registro de Nuevo Usuario**
- ✅ Campo: Nombre completo (validación > 2 caracteres)
- ✅ Campo: Correo electrónico (validación con @)
- ✅ Campo: Contraseña con requisitos en tiempo real:
  - Mínimo 8 caracteres
  - 1 letra mayúscula
  - 1 número
  - 1 símbolo especial
- ✅ Campo: Confirmar contraseña (coincidencia en tiempo real)
- ✅ Selector de Rol (Usuario normal / Invitado)
- ✅ Indicadores visuales con checkmarks verdes/rojos
- ✅ Panel de requisitos de contraseña con estados dinámicos
- ✅ Mensaje "Contraseña segura" cuando cumple todos los requisitos

#### 4. **Recuperar Contraseña**
- ✅ Campo de correo electrónico
- ✅ Validación de formato de email
- ✅ Mensaje de confirmación: "Te hemos enviado un correo..."
- ✅ Botón para volver al login

#### 5. **Seguridad**
- ✅ Bloqueo temporal después de 3 intentos fallidos
- ✅ Contador regresivo de 60 segundos visible
- ✅ Deshabilita formulario durante el bloqueo
- ✅ Alerta visual con ícono y mensaje en rojo

#### 6. **Notificaciones y Feedback**
- ✅ Mensajes de éxito (verde)
- ✅ Mensajes de error (rojo)
- ✅ Mensajes informativos
- ✅ Validación en tiempo real con checkmarks
- ✅ Indicadores de "Datos ingresados correctamente"

#### 7. **Ayuda Contextual**
- ✅ Ícono "?" con tooltips informativos
- ✅ Ayuda específica para cada vista (Login, Registro, Recuperación)

#### 8. **Pie de Página**
- ✅ Política de privacidad
- ✅ Términos de uso
- ✅ Contacto
- ✅ Soporte técnico
- ✅ Copyright "© 2025 EduRA. Todos los derechos reservados."

---

### 🎨 Características de Diseño

- **Tema por defecto**: Light mode
- **Idioma por defecto**: Español
- **Colores**: Tonos azules (educativos, confiables)
- **Gradientes**: De azul a cyan en encabezados y botones
- **Animaciones**: Transiciones suaves en todos los elementos
- **Responsive**: Diseño adaptable
- **Accesibilidad**: Componentes de Shadcn UI

---

### 🧪 Cómo Probar

#### Validación de Email:
1. Escribe "invalidemail" - verás que NO aparece el checkmark verde
2. Escribe "test@ejemplo.com" - verás checkmark verde y mensaje "Datos ingresados correctamente"

#### Validación de Contraseña (en Registro):
1. Escribe "test" - verás requisitos en rojo (incompletos)
2. Escribe "Test@1234" - verás todos los checkmarks verdes y "Contraseña segura"

#### Bloqueo de Cuenta (en Login):
1. Ingresa cualquier email y contraseña
2. Haz clic en "Iniciar sesión" 3 veces
3. En el 3er intento (o antes si falla), verás el bloqueo de 60 segundos
4. El formulario se deshabilitará y aparecerá un contador

#### Confirmación de Contraseña (en Registro):
1. Ingresa contraseña: "Test@1234"
2. Ingresa confirmación: "Test@123" - verás error en rojo
3. Ingresa confirmación: "Test@1234" - verás checkmark verde

#### Cambio de Idioma:
1. Haz clic en el selector "Español"
2. Selecciona "English"
3. Toda la interfaz cambiará al inglés

#### Cambio de Tema:
1. Haz clic en el ícono de Luna/Sol en la cabecera
2. La página cambiará entre modo claro y oscuro

---

### 📝 Notas Importantes

- **Sin Base de Datos**: Esta versión NO guarda datos en base de datos
- **Simulación**: Los datos se muestran en consola del navegador (F12)
- **Validaciones**: Todas las validaciones funcionan en tiempo real
- **Feedback Visual**: Cada acción muestra retroalimentación inmediata
- **Tiempo de Registro**: < 1 minuto (como requerido)
- **Tiempo de Login**: < 40 segundos (como requerido)
- **Recuperación**: Simulación de envío de correo con mensaje de confirmación

---

### 🎯 Próximos Pasos

Cuando estés listo para conectar con backend:
1. Crear endpoints de API en FastAPI
2. Integrar con base de datos MongoDB
3. Implementar autenticación JWT
4. Envío real de correos de recuperación
5. Conexión con tu página principal

---

### 🔍 Consola del Navegador

Para ver los datos ingresados:
1. Abre las DevTools (F12)
2. Ve a la pestaña "Console"
3. Completa y envía cualquier formulario
4. Verás los datos impresos en consola

Ejemplo:
```
Login data: { email: "test@ejemplo.com", password: "****", rememberMe: true }
Register data: { fullName: "Juan Pérez", email: "juan@ejemplo.com", ... }
```
