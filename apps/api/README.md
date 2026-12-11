# apps/api (reservado)

Aquí irá el backend cuando haga falta (idea: ASP.NET Core Web API en C#).
Usos previstos: QR dinámicos (enlaces cortos + conteo de escaneos), cuentas, pagos.

Conexión con el front:
1. Publicar la API en su propio dominio, p. ej. https://api.tudominio.com
2. Permitir CORS solo desde el dominio del sitio.
3. Poner PUBLIC_API_URL en apps/web/.env y usar `api()` de src/lib/api/client.ts.
