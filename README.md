# K-Ohjus Automation

Yrityssivusto ja yhteydenottojen hallintajärjestelmä K-Ohjus Automationille.

## Ominaisuudet

### Julkinen sivusto

- Etusivu
- Palvelut
- Referenssit
- Yhteydenottolomake

### Yhteydenotot

- Lomake tallentaa tiedot PostgreSQL-tietokantaan
- Yhteydenotot näkyvät admin-paneelissa
- Yhteydenotto voidaan merkitä käsitellyksi
- Käsitelty tila voidaan palauttaa
- Käsitellyt yhteydenotot voidaan poistaa

### Admin-paneeli

- JWT-autentikointi
- Kirjautuminen ja uloskirjautuminen
- Dashboard
  - Yhteensä
  - Käsittelemättömät
  - Käsitellyt
- Suodatus:
  - Kaikki
  - Käsittelemättömät
  - Käsitellyt

## Teknologiat

### Frontend

- React
- TypeScript
- React Router
- Axios
- CSS

### Backend

- Node.js
- Express
- TypeScript

### Tietokanta

- PostgreSQL

### Autentikointi

- JWT (JSON Web Token)
- bcrypt

### Pilvipalvelut

- Render
- PostgreSQL Render Database

## Projektin rakenne

Frontend:

```text
src/
├── pages/
├── components/
├── services/
└── assets/
```

Backend:

```text
src/
├── controllers/
├── routes/
├── middleware/
├── db/
└── index.ts
```

## API

### Login

```http
POST /api/login
```

### Yhteydenotot

```http
POST /api/contact
GET /api/contact
PATCH /api/contact/:id
DELETE /api/contact/:id
```

### Suojatut reitit

Seuraavat endpointit vaativat JWT-tokenin:

```http
GET /api/contact
PATCH /api/contact/:id
DELETE /api/contact/:id
```

Authorization-header:

```http
Authorization: Bearer <token>
```

## Ympäristömuuttujat

Frontend:

```env
VITE_API_URL=http://localhost:3001/api
```

Backend:

```env
DATABASE_URL=...
JWT_SECRET=...
```

## Kehitys

Frontend:

```bash
npm install
npm run dev
```

Backend:

```bash
npm install
npm run dev
```

## Tuotanto

Frontend ja backend on julkaistu Renderissä.

## Tulevat ominaisuudet

- Sähköposti-ilmoitus uusista yhteydenotoista
- Yhteydenottojen vienti CSV-muotoon
- Admin-tilastot
- Docker-kontitus
- GitHub Actions CI/CD