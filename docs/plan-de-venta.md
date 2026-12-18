# Plan de venta — Riviera Made

Lo que el sitio ya no puede hacer solo. Ir en orden: cada fase depende de la anterior.

## Fase 0 — Que el sitio dé confianza (antes de escribirle a nadie)

### 1. Fotos reales (lo más importante)
Todas las fotos del sitio son mockups con nombres inventados, menos `studio.jpg`.
Armar **una muestra de cada producto** y fotografiarla con luz de día, en la
mesa de trabajo o en la playa de Puerto Morelos. Reemplazar con el mismo nombre
de archivo en `src/assets/` (no hay que tocar código):

| Archivo | Qué fotografiar |
| --- | --- |
| `tote-beach.jpg` | La Welcome Bag llena, parada en la arena, nombres visibles (hero) |
| `tote-linen.jpg` | La tote acostada sobre lino, nombres hacia arriba |
| `tote-inks.jpg` | Dos totes lado a lado, una y dos tintas |
| `tote-inside.jpg` | La bolsa abierta mostrando el contenido |
| `tote-print.jpg` | Close-up de la impresión |

Además, para el catálogo y para Instagram: la Welcome Box abierta (papel de
seda, sello, productos), la Riviera Bag con mezcal y vainilla, abanicos y
papelería. Los nombres en las muestras: los de ustedes o "Your names here".

### 2. Vercel Web Analytics
Vercel → proyecto rivieramade → Analytics → Enable. El sitio ya trae el script.
Revisar cada semana: visitas por página y de dónde llegan.

### 3. Google Business Profile
- Categoría: "Gift shop" o "Wedding service". Dirección de Puerto Morelos
  (puede ocultarse y marcar área de servicio: Cancún → Tulum).
- Teléfono **exactamente** `+52 999 172 5577` (el mismo del sitio).
- Sitio: `https://www.rivieramade.com`. Subir las fotos reales.
- Pedir reseña a cada cliente (ver Fase 2).

### 4. Instagram `@rivieramade.store`
Bio en inglés: *Welcome bags & boxes for Riviera Maya weddings · Made in
Puerto Morelos · Delivered to your resort · Free drawing on WhatsApp ↓*
Antes de escribir a planners: 9 publicaciones (3 por producto) y 3 historias
destacadas: *Bags · Boxes · Planners*.

### 5. Costear los productos
`docs/costos.csv` ya trae costos de mayoreo encontrados en línea (dic 2026, ~19
MXN/USD) y los precios de `src/config.ts` cumplen costo × 3 / margen ≥ 60 %.
Falta: pedir cotización real a cada proveedor y corregir la fila si cambia.

---

## Fase 1 — Catálogo (hecho en el sitio)
Cuatro productos con precio por volumen, extras, comparación contra la tote de
$12 y estimador que manda el pedido por WhatsApp. Ver `src/config.ts`.

---

## Fase 2 — Vender por wedding planners (enero–abril)

Lista: `~/Documents/rojo-naranja-wedding-planners.csv` (50 planners, por
prioridad). Empezar por los marcados **ALTA**: nuevos y chicos.

**Ritmo:** 10 mensajes por semana, un perfil a la vez. Esperado: de 30 mensajes,
~5 respuestas y 1–2 clientes.

### Mensaje 1 — DM de Instagram o WhatsApp (con 2 fotos)
> Hi [name]! We're Riviera Made, two sisters in Puerto Morelos making welcome
> bags and boxes for weddings from Cancún to Tulum. Everything is made 20
> minutes from your venues, delivered assembled to the resort 3 days ahead, and
> the count can change until 10 days out. Planners get 10% back on every order
> (or 15% off at trade). Could we drop off a free sample with your studio's
> name on it? 🌴 rivieramade.com/planners

### Mensaje 2 — seguimiento a los 5 días, si no contestó
> Hi [name], just following up — happy to bring a sample bag printed with your
> studio's name this week, no strings. Which day works?

### Correo (si solo hay correo)
**Asunto:** A free sample bag for [studio]
> Hello [name],
>
> We're Riviera Made — two sisters in Puerto Morelos making welcome bags,
> welcome boxes and wedding paper for weddings on this coast. We'd love to leave
> a sample at your studio, printed with your name rather than ours.
>
> For your couples: filled bags from $29, rigid welcome boxes from $62,
> delivered assembled to the resort three days ahead, final count ten days out.
> For you: 10% of every order you send, or 15% off at trade.
>
> Terms and prices: https://www.rivieramade.com/planners
>
> Where should we bring it?
> — [nombre], Riviera Made · +52 999 172 5577

### Entrega de muestra en persona
Llevar: 1 Welcome Bag con el nombre del estudio, tarjeta con precios y QR a
`/planners`. Preguntar: ¿cuántas bodas al año?, ¿quién arma hoy las bolsas?,
¿qué resorts usan más?

### Coordinadores de bodas de los resorts
Visitar 5–10 resorts cerca de Puerto Morelos (Playa Mujeres, Cancún zona
hotelera, Puerto Morelos, Playa del Carmen). Llevar muestra y preguntar:
1. ¿Cobran por bolsa para dejarlas en los cuartos? ¿cuánto?
2. ¿Aceptan entregas de proveedores externos y con qué anticipación?
3. ¿Tienen un welcome amenity propio para grupos? (venderles la caja con logo)
Anotar las cuotas: el sitio promete decirle a la pareja cuánto cobra su hotel.

### Grupos de Facebook
Unirse a: *Destination Wedding Directory*, *Brides Destination Weddings Cancun
and Riviera Maya*, *Mexico Weddings – Questions*, *Cancun & Playa del Carmen
Recommendations*. Cada semana buscar "welcome bags" y contestar con una foto
real y el link. Nunca spam: solo cuando alguien pregunta.

### Después de cada boda
- Pedir reseña en Google (link directo de la ficha).
- Pedir 3 fotos de la boda para Instagram.
- Agradecer al planner y pagar su 10 % el mismo día del saldo.

---

## Fase 3 — Corporativo (después de las primeras 3 bodas)
Página `/corporate` ya publicada en la rama. A quién escribir:
- Equipos de *group sales* de los mismos resorts visitados en la Fase 2.
- DMCs y agencias de viajes de incentivo en Cancún.
- Inmobiliarias y desarrolladores de Tulum y Playa (regalo de cierre).

Mensaje:
> Hi [name] — we're Riviera Made in Puerto Morelos. We make welcome boxes and
> team kits with your logo, filled with things made in Quintana Roo, delivered
> to the hotel before the group lands. From $45 a piece, 25 minimum, factura
> available. Could we send you a drawing with your logo? rivieramade.com/corporate
