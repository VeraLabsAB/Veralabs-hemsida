# Sidkarta – förenklad webbplats

Den här kartan samlar varje kundfråga på en huvudsida. Innehåll flyttas från
gamla undersidor i nästa steg; dubbletter tas bort när flytten är klar.

## Startsida (`/`)

1. Vera Labs och introduktionen till digitala kollegor (befintlig startsida).
2. Problemet för nystartade bolag (befintlig startsida).
3. Vera Finance i korthet med veckokort (befintlig startsida och
   `agenter/bokforing`).
4. Anslut, Förbered, Godkänn (sammanfattning av `sa-fungerar-vera`).
5. Kommande digitala kollegor från en gemensam datalista (ersätter spridda
   produktkort och länkar till agentsidor).
6. Kontroll och godkännande med länk till Säkerhet (sammanfattning av
   `sa-fungerar-vera`).
7. Avslutning och kontakt (`#kontakt`, befintlig startsida).

Detaljer om Vera Finance, priser, FAQ och andra produktförklaringar stryks
som dubbletter och länkar i stället till respektive huvudsida.

## Vera Finance (`/agenter/bokforing`)

1. Produktpresentation, veckorapport och demo (befintlig produkt- och
   startsida).
2. Funktioner som ingår (befintlig produktsida).
3. En vanlig vecka med Vera och den egna regelboken (från
   `sa-fungerar-vera`).
4. Granskat och automatiskt läge med godkännande före skrivning till
   Fortnox (befintlig produkt- och säkerhetstext).
5. Fortnox vid lansering (befintlig produkttext).
6. Kom igång (`#kom-igang`, flyttat från `kom-igang`).
7. Vanliga produktfrågor (`#vanliga-fragor`, flyttat från
   `vanliga-fragor`).
8. Kort pris med länk till Priser (befintlig produktsida).

## Säkerhet (`/sakerhet`)

1. Kontroll och godkännande (`#kontroll`, från `sa-fungerar-vera`).
2. Data och integritet (`#data`, befintlig säkerhetssida och FAQ).
3. Kvalitetskontroller (`#kvalitet`, befintlig säkerhetssida och
   regelbokstext).
4. Ansvar och begränsningar (`#ansvar`, befintlig säkerhetssida och FAQ).

## Priser (`/priser`)

1. Ett priskort för Vera Finance med innehåll och knapp (befintlig pris- och
   produkttext).
2. Kvartalsbetalning, uppsägning och återbetalning (befintlig prissida).
3. Prisfrågor (från `vanliga-fragor` och befintlig frågedel).
4. Besparingskalkylator längst ned (befintlig prissida).

Priser för andra agenter, privatpersoner och mängdrabatt tas bort som
inaktuella dubbletter.

## Om oss (`/om-oss`)

Bakgrund, kiosken där idén föddes, grundarna, värderingarna och visionen
behålls från befintlig sida. Produktförklaringar tas bort; visionen om fler
agenter blir en kort hänvisning till `/#kommande`.

## Borttagna och dolda sidor

| Route | Åtgärd | Mål / sökindex |
| --- | --- | --- |
| `/sa-fungerar-vera` | Fil tas bort efter flytt | 307 till `/agenter/bokforing` |
| `/vanliga-fragor` | Fil tas bort efter flytt | 307 till `/agenter/bokforing#vanliga-fragor` |
| `/kom-igang` | Fil tas bort efter flytt | 307 till `/agenter/bokforing#kom-igang` |
| `/agenter/trendovervakaren` | Behålls utan navigationslänk | `noindex` |
| `/agenter/strategikonsulten` | Behålls utan navigationslänk | `noindex` |
| `/agenter/leverantorsagenten` | Behålls utan navigationslänk | `noindex` |
| `/privatpersoner`, `/privat/*` | Behålls utan navigationslänk | `noindex` |
