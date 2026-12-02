# Web de normas · NORDICAL Network

Estructura: `index.html`, `style.css`, `script.js`, `data/normas.json` (todo el contenido), `img/logo.png` y `admin/` (el panel).

## Puesta en marcha (una sola vez)

1. **GitHub:** creá un repositorio nuevo y subí todo el contenido de esta carpeta.
2. **Editá `admin/config.yml`:** en `repo:` poné `tu-usuario/nombre-del-repo`.
3. **Netlify:** *Add new site → Import an existing project* y elegí ese repositorio (sin comando de build, carpeta de publicación `/`).
4. **Login con GitHub:**
   - En GitHub: *Settings → Developer settings → OAuth Apps → New OAuth App*. Homepage URL: la URL de tu sitio de Netlify. Authorization callback URL: `https://api.netlify.com/auth/done`.
   - En Netlify: *Project configuration → Access & security → OAuth → Authentication providers → Install provider* (GitHub) y pegá el Client ID y el Client Secret.
5. Entrá a `https://tu-sitio.netlify.app/admin/`, iniciá sesión con GitHub y ya podés editar.

Cada vez que apretás **Publicar** en el panel, se guarda un cambio en GitHub y Netlify actualiza la web en un minuto.

## Notas
- Para que otra persona del staff edite, dale acceso de escritura al repositorio en GitHub.
- Los colores de las sanciones salen del texto: “permanente” rojo, “Mute” azul, “Aviso/Advertencia” gris, el resto dorado.
- Los colores y el diseño se cambian en `style.css`.
