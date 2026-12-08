# El Tiempo Que Nos Debemos · 14 de Febrero 2027
**Grupo Orgánico Hoteles Boutique** — Plataforma Web de Campaña & Conversión (CRO)

Aplicación web construida en **Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Drizzle ORM y Neon Postgres**.

## Concepto de Campaña y Proceso
Escapar de la prisa del **12 al 14 de febrero de 2027** en cualquiera de las 5 propiedades de Grupo Orgánico para vivir una experiencia privada:
1. **Al confirmar su reserva:** Reciben un link con su invitación digital personalizada para su estancia.
2. **Al llegar el día de su reserva:** Firman en recepción su hoja personalizada, dejando pactada su cita para el próximo año.
3. **Al regresar en febrero de 2028:** El hotel resguarda las hojas firmadas y, si regresan en febrero de 2028, reciben un **25% de tarifa preferencial y brindis de bienvenida**.

## Propiedades y Experiencias Incluidas
1. **Ajusco** (`/hoteles/ajusco`) — *Escapada Romántica en la Montaña* · *Refugio Máster · Tiempo para Dos* · *Día de Pareja entre Bosque y Fuego*
2. **Valle de Bravo** (`/hoteles/valle-de-bravo`) — *Velada Máster a la Luz de las Velas* · *Noche en Fogatero · Suite Premium* · *Horizonte en Kayak y Fogatada Orgánica* · *Cena de los Sentidos · Pacto Privado*
3. **Tepoztlán** (`/hoteles/tepoztlan`) — *Ritual de Presente y Futuro* · *Jardín de las Promesas*
4. **Frontera 49** (`/hoteles/frontera-49`) — *Pausa Urbana de Autor*
5. **Centro Cultural Quinta Soledad** (`/hoteles/quinta-soledad`) — *Velada Privada Bajo las Velas* · *Picnic del Tiempo al Aire Libre* · *Boda Petit · Pacto para Siempre*

## Invitaciones Digitales Personalizadas (Neon Postgres + Respaldo en URL)
- **Generador de Concierge (`/generador`):** Protegido con PIN validado en servidor (`CONCIERGE_PIN`), historial en Neon Postgres, edición sin cambiar el enlace corto, selección múltiple de fechas, Modo Sorpresa con revelación programable y envío directo por WhatsApp.
- **Invitación Digital (`/pase/[token]`):** Enlaces cortos desde Neon (`src/db/schema.ts`, `src/lib/passRepository.ts`) con respaldo retrocompatible en Base64 URL-safe (`src/lib/passCodec.ts`), apertura animada sobre sello borgoña `GO`, mapa directo cuando no es sorpresa y guardado directo en **Google Calendar** (`src/lib/calendarIcs.ts`).

## Comandos de Desarrollo y Producción

```bash
# Instalar dependencias
npm install

# Aplicar migraciones en Neon Postgres
npm run db:migrate

# Servidor local de desarrollo
npm run dev

# Verificación de tipos TypeScript y ESLint
npm run typecheck
npm run lint

# Build para Vercel (aplica migraciones si existe DATABASE_URL)
npm run vercel-build
```
