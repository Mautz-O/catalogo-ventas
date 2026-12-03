# Estudio del login

Este documento explica como junior trainee el diseño, el CSS, el comportamiento de React y las mejoras pendientes de la pantalla de login.

## 1. Objetivo del cambio

La pantalla conserva su estructura y funcionalidad originales, pero mejora su presentación visual.

Los cambios se concentran principalmente en:

- [page.tsx](./frontend/ecommerce-frontend/app/[locale]/login/page.tsx): marcado y estado de React.
- [login.module.css](./frontend/ecommerce-frontend/app/[locale]/login/login.module.css): presentación visual.

No se añadió una estructura completamente nueva ni se modificaron rutas o layouts.

## 2. CSS Modules

En `page.tsx` se importa la hoja de estilos:

```tsx
import styles from "./login.module.css";
```

Después se usa una clase mediante:

```tsx
<main className={styles.loginPage}>
```

Esto permite aislar los estilos. Next.js genera un identificador único para cada clase, evitando que el CSS de esta pantalla cambie otros formularios de la aplicación.

Por ejemplo:

```css
form {
    /* Podría afectar a todos los formularios del proyecto */
}
```

Mientras que:

```css
.loginPage form {
    /* Solo afecta al formulario dentro de loginPage */
}
```

## 3. Contenedor principal

El contenedor principal ocupa toda la pantalla visible:

```css
.loginPage {
    width: 100%;
    min-height: 100vh;
}
```

- `width: 100%` ocupa el ancho disponible.
- `min-height: 100vh` ocupa al menos toda la altura visible del navegador.
- `vh` significa *viewport height*, es decir, altura de la ventana visible.
- `min-height` permite que el contenedor crezca si el contenido supera esa altura.

El contenedor usa Flexbox:

```css
display: flex;
flex-direction: column;
align-items: center;
justify-content: center;
```

- `display: flex` activa Flexbox.
- `flex-direction: column` apila los elementos verticalmente.
- `align-items: center` centra horizontalmente.
- `justify-content: center` centra verticalmente.

## 4. Fondo visual

El fondo utiliza varias capas:

```css
background:
    radial-gradient(circle at 12% 18%, rgb(182 109 61 / 10%), transparent 260px),
    radial-gradient(circle at 88% 82%, rgb(46 68 62 / 12%), transparent 300px),
    #f7f4ed;
```

Las capas se dibujan en este orden:

1. Primera luz cálida.
2. Segunda luz verde.
3. Fondo base crema.

`rgb(182 109 61 / 10%)` representa el color con 10% de opacidad.

Este enfoque genera profundidad visual sin utilizar imágenes externas.

## 5. Distribución de los elementos

El título, el párrafo y el formulario comparten un ancho máximo:

```css
.loginPage h1,
.loginPage p,
.loginPage form {
    width: min(100%, 420px);
}
```

`min()` selecciona el menor de los dos valores:

- El 100% disponible en pantallas pequeñas.
- 420 píxeles como máximo.

Así, los elementos se adaptan sin desbordarse.

## 6. Tamaño adaptable del título

```css
font-size: clamp(38px, 7vw, 52px);
```

`clamp()` tiene tres partes:

```css
clamp(minimo, preferido, maximo);
```

En este caso:

- El tamaño mínimo es 38 px.
- El valor preferido usa el 7% del ancho visible.
- El tamaño máximo es 52 px.

Esto permite adaptar el título sin crear varias media queries.

## 7. La tarjeta del formulario

El formulario está presentado como una tarjeta elevada:

```css
.loginPage form {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    border: 1px solid rgb(47 68 62 / 8%);
    border-radius: 12px;
    padding: 34px;
    background: rgb(255 255 255 / 92%);
    box-shadow: 0 24px 70px rgb(36 57 52 / 10%);
}
```

- `border-radius` suaviza las esquinas.
- `padding` separa el contenido de los bordes.
- `background` usa blanco ligeramente transparente.
- `box-shadow` genera elevación visual.

El valor de `box-shadow` significa:

```text
desplazamiento-x desplazamiento-y desenfoque color
```

`border-box` garantiza que el ancho total incluya padding y borde:

```css
box-sizing: border-box;
```

## 8. Etiquetas

Las etiquetas tienen jerarquía visual clara:

```css
.loginPage label {
    margin-bottom: 8px;
    color: #343833;
    font-size: 12px;
    font-weight: 700;
}
```

El peso `700` hace que las etiquetas destaquen sin competir visualmente con el título.

La asociación semántica se conserva en el JSX:

```tsx
<label htmlFor="email">
<input id="email">
```

Pulsar la etiqueta coloca el foco en el campo correspondiente.

## 9. Campos de entrada

Los inputs están configurados así:

```css
.loginPage input {
    width: 100%;
    height: 52px;
    box-sizing: border-box;
    border: 1px solid #ddd8cf;
    border-radius: 6px;
    outline: none;
    background: #fff;
    color: #262521;
    padding: 0 15px;
}
```

Un input de 52 px proporciona una zona de interacción adecuada para teclado, ratón y pantalla táctil.

### Estado de foco

```css
.loginPage input:focus {
    border-color: #a66d48;
    box-shadow: 0 0 0 3px rgb(182 109 61 / 10%);
}
```

Este estado indica visualmente qué campo está activo.

Eliminar el `outline` predeterminado puede ser válido solamente si se proporciona un reemplazo visible, como el borde y la sombra usados aquí.

## 10. Botones

Todos los botones tienen una altura consistente:

```css
.loginPage button {
    height: 52px;
    border: 0;
    border-radius: 6px;
    font: inherit;
    cursor: pointer;
}
```

### Botón secundario

El botón de mostrar contraseña usa una variante visual:

```css
.loginPage button[type="button"] {
    height: auto;
    align-self: flex-end;
    background: transparent;
    color: #9a5d38;
}
```

El selector `[type="button"]` evita que este botón herede el estilo del botón principal.

El atributo `type="button"` también indica que no debe enviar el formulario.

### Botón principal

```css
.loginPage button[type="submit"] {
    background: #2e443e;
    color: #fff;
    font-size: 13px;
    font-weight: 700;
}
```

El verde oscuro proporciona contraste y establece una jerarquía clara frente al botón secundario.

Al pasar el ratón:

```css
.loginPage button[type="submit"]:hover {
    background: #243934;
    transform: translateY(-1px);
}
```

El movimiento de un píxel produce una respuesta visual discreta.

## 11. Transiciones

Los cambios visuales usan transiciones breves:

```css
transition: border-color 160ms ease, box-shadow 160ms ease;
```

Esto suaviza el cambio de estado sin volver lenta la interfaz.

Una duración entre 150 y 200 ms suele ser apropiada para controles pequeños.

## 12. Diseño responsive

La media query está al final del CSS:

```css
@media (max-width: 520px) {
    .loginPage {
        justify-content: flex-start;
        padding-top: 14vh;
    }

    .loginPage form {
        padding: 24px 20px;
    }
}
```

En pantallas menores o iguales a 520 px:

- El contenedor deja de centrar verticalmente.
- El contenido comienza cerca del 14% superior.
- La tarjeta reduce su padding.
- El formulario permanece dentro del ancho disponible.

Esto ayuda a evitar una interfaz demasiado comprimida en móviles.

## 13. Comportamiento de React

El componente mantiene el estado del correo:

```tsx
const [email, setEmail] = useState("");
```

El campo está controlado por React:

```tsx
value={email}
onChange={(event) => setEmail(event.target.value)}
```

React guarda el valor actual y decide qué mostrar en el input.

Lo mismo ocurre con la contraseña.

### Estado visible u oculto

```tsx
const [showPassword, setShowPassword] = useState(false);
```

Al pulsar el botón:

```tsx
setShowPassword((current) => !current)
```

React invierte el estado anterior.

El input cambia su tipo dinámicamente:

```tsx
type={showPassword ? "text" : "password"}
```

- `false`: `password`, oculta los caracteres.
- `true`: `text`, muestra los caracteres.

Usar `current => !current` es más robusto porque React recibe el estado más reciente, especialmente si varias actualizaciones ocurren seguidas.

## 14. Semántica y accesibilidad

El componente usa elementos semánticamente adecuados:

- `<main>` representa el contenido principal.
- `<h1>` representa el título principal.
- `<form>` agrupa los controles de envío.
- `<label>` describe cada campo.
- `required` activa la validación nativa.
- `type="email"` permite la validación básica del correo.

La asociación entre label e input mejora la navegación y permite que los lectores de pantalla identifiquen correctamente el campo.

## 15. Mejoras pendientes antes de considerarlo terminado

### Manejo del envío

Actualmente el formulario no tiene `onSubmit`.

Se debe implementar:

```tsx
const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
};
```

`preventDefault()` evita que el navegador recargue la página.

### Estado de carga

Se debe agregar un estado como:

```tsx
const [isLoading, setIsLoading] = useState(false);
```

Durante la solicitud:

- El botón debe mostrar “Iniciando sesión...”.
- El botón debe deshabilitarse.
- Los campos deben evitar nuevos envíos.

Ejemplo conceptual:

```tsx
<button type="submit" disabled={isLoading}>
    {isLoading ? "Iniciando sesión..." : "Iniciar sesión"}
</button>
```

### Errores del servidor

La interfaz debe mostrar un mensaje claro cuando:

- Las credenciales sean incorrectas.
- El servidor no esté disponible.
- El servicio tarde demasiado en responder.
- El correo o la contraseña no tengan el formato esperado.

Los mensajes deben asociarse al formulario o al campo correspondiente.

### Mensajes accesibles

Para errores dinámicos puede utilizarse:

```tsx
<p role="alert">
    Mensaje de error
</p>
```

O:

```tsx
<p aria-live="polite">
    Mensaje informativo
</p>
```

Esto permite que las tecnologías de asistencia anuncien el resultado.

### Estados de interacción adicionales

Conviene agregar:

- `:hover` para todos los controles.
- `:active` para confirmar pulsaciones.
- `:focus-visible` para navegación con teclado.
- `:disabled` para estados bloqueados.
- `:invalid` para validación visual.

Ejemplo:

```css
.loginPage button:focus-visible {
    outline: 3px solid rgb(182 109 61 / 30%);
    outline-offset: 3px;
}

.loginPage button:disabled {
    cursor: wait;
    opacity: 0.65;
}
```

### Alto visible móvil

En móvil conviene considerar `100svh` además de `100vh`:

```css
min-height: 100svh;
```

`svh` representa la altura segura visible y puede manejar mejor las barras dinámicas del navegador móvil.

### Movimiento reducido

El usuario puede solicitar menos movimiento desde el sistema operativo.

La interfaz puede respetarlo así:

```css
@media (prefers-reduced-motion: reduce) {
    .loginPage button,
    .loginPage input {
        transition: none;
    }
}
```

Esto evita movimiento innecesario para personas sensibles a las animaciones.

### Seguridad

Antes de conectar la autenticación real:

- Usar HTTPS.
- Gestionar las sesiones mediante el mecanismo seguro elegido por el backend.
- Evitar almacenar contraseñas o tokens sensibles en `localStorage`.
- Implementar protección CSRF si la aplicación utiliza cookies.
- Limitar intentos de acceso.
- Mostrar errores sin revelar si el correo existe.
- No incluir información sensible en URLs o logs.
- Usar `autocomplete` apropiado:
  - `email` para el correo.
  - `current-password` para la contraseña.

## 16. Criterios para considerar terminado

La pantalla estará completa visual y funcionalmente cuando:

1. Se pueda enviar el formulario sin recargar innecesariamente.
2. Se pueda mostrar un estado de carga.
3. Se pueda mostrar un mensaje de error.
4. Se pueda deshabilitar el envío repetido.
5. Todos los controles sean accesibles desde teclado.
6. Los estados tengan buen contraste.
7. La interfaz funcione en móvil y escritorio.
8. Se manejen las respuestas positivas y negativas del servidor.
9. La contraseña pueda mostrarse y ocultarse sin afectar su validación.
10. El flujo real de autenticación sea seguro.
