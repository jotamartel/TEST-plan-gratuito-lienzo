# Lienzo storefront

Este repo contiene únicamente el storefront: el Worker de Shopify Oxygen (Hydrogen 2026-10 + React Router 7) que renderiza las páginas que publicás en el editor de Lienzo. El editor y la app son compartidos: no se instalan acá.

Las páginas viven en tu tienda de Shopify (archivos JSON en Files + metafields). El Worker lee solo lo publicado; el editor compartido escribe los drafts y marca los publish.

## Poner la tienda online en 5 pasos

No hace falta tocar una terminal ni cargar variables. País e idioma salen del mercado principal de tu tienda.

1. **Instalá la app Lienzo** en tu tienda y elegí tu estilo en "Elegí por dónde empezar". Eso publica tu home.
2. En GitHub, tocá **"Use this template" → "Create a new repository"** arriba a la derecha de este repo y creá tu copia.
3. En el admin de Shopify: **Sales channels → Hydrogen → Create storefront → Set up GitHub continuous deployment now**, conectá tu cuenta de GitHub si te lo pide y elegí el repo que acabás de crear.
4. Shopify abre un pull request en tu repo con el workflow de deploy. Abrilo en GitHub y tocá **"Merge pull request"**.
5. Esperá unos minutos el primer deploy (lo ves en el canal Hydrogen) y abrí la URL de tu storefront. En tiendas de desarrollo la URL es privada: abrila con la sesión del admin iniciada.

Listo: el storefront ya está en producción. Cada vez que hagas push a `main`, GitHub Actions deploya el Worker con la acción oficial de Shopify. El editor compartido actualiza las páginas en la tienda; el storefront las lee en 15–35 segundos.

### Fijar el mercado (opcional)

El Worker usa el mercado principal de tu tienda. Si querés forzar otro país e idioma, abrí el panel **Oxygen → Environment variables** del canal Hydrogen y agregá `LIENZO_COUNTRY` (ISO 2 letras, por ejemplo `MX`) y `LIENZO_LANGUAGE` (`ES`) juntas; `LIENZO_LOCALE` (`es-MX`) es opcional y sólo cambia el formato de precios. Las dos variables van en pareja: con sólo una el Worker toma la que falta del default (`EN`) y no consulta a la tienda; dejá ambas vacías para seguir derivando país e idioma del mercado principal.

## Para desarrolladores

Para correr el Worker localmente contra tu tienda:

```bash
bun install
cp .env.example .env     # completá PUBLIC_STORE_DOMAIN y PRIVATE_STOREFRONT_API_TOKEN
bun run dev              # MiniOxygen en http://localhost:5173
```

El token del canal Hydrogen aparece en el admin: **Sales channels → Hydrogen → tu storefront → Storefront API token**. `@lienzo/core` viene incluido en `vendor/` mientras no esté publicado en npm; `npm install` y `bun install` lo toman de ahí sin token.

### Catálogo de secciones

`lienzo/sections.ts` parte de `baseSections` (las secciones que ya trae `@lienzo/core`). Para sumar una propia, creala en `lienzo/sections/<kebab>.tsx` y agregala a ese array. Las reglas de autoring están en `node_modules/@lienzo/core/AGENTS.md`.

### Deploy manual

El workflow de Shopify ya cubre el deploy automático con `shopify hydrogen deploy` (usa `npm run build`, como requiere la integración de Oxygen). Para un deploy manual desde tu máquina:

```bash
npm run deploy
```

## Licencia

Código bajo `LICENSE` (source-available; sólo para storefronts de tiendas con la app Lienzo instalada o con un engagement con una agencia Lienzo). Ver el archivo `LICENSE` para los términos completos.
