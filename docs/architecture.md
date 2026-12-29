# Architecture

## Repository layout

| Path | Layer | Owns |
|---|---|---|
| `frontend/` | Application | React + Vite + Tailwind marketplace UI |
| `backend/` | Application | Django REST Framework API |
| `iot-firmware/` | IoT | ESP32 (PlatformIO) sensor + control firmware |
| `docs/` | Docs | Architecture notes, API reference |

## Backend apps

| App | Responsibility |
|---|---|
| `accounts` | Custom user model (household, role), registration, token auth |
| `energy` | Energy readings from devices, generation/consumption/surplus summary |
| `marketplace` | Surplus energy listings and purchases |
| `wallet` | Token balances and transaction history |
| `iot` | Registered devices, device-key-authenticated reading ingestion |
| `pricing` | Weather-based suggested price for new marketplace listings |

## API surface (prefix `/api/`)

| Method | Path | Auth | Purpose |
|---|---|---|---|
| POST | `/auth/register/` | none | Create household account, returns token |
| POST | `/auth/login/` | none | Returns token |
| GET | `/users/me/` | token | Current user |
| GET | `/energy/summary/` | token | Generated/consumed/surplus Wh + token balance |
| GET/POST | `/marketplace/listings/` | token | List available offers, or create one as a producer |
| POST | `/marketplace/listings/<id>/purchase/` | token | Buy a listing: moves tokens, sets status `authorized` |
| POST | `/marketplace/listings/<id>/confirm-delivery/` | `X-Device-Key` header | Consumer's sensor confirms delivered Wh, sets status `delivered` |
| GET | `/wallet/` | token | Token balance |
| GET | `/wallet/transactions/` | token | Transaction history |
| GET/POST | `/iot/devices/` | token | List, or register, devices belonging to the current user |
| POST | `/iot/readings/` | `X-Device-Key` header | ESP32 posts a sensor sample here |
| GET | `/pricing/suggested-price/?energy_wh=<n>` | token | Suggested `price_tokens` for `energy_wh`, based on current weather |

A listing moves through `available -> authorized -> delivered` (or `cancelled`). `authorized` means
the buyer has paid and the consumer's branch should be live; `delivered` means the consumer's sensor
confirmed the energy actually flowed. `X-Device-Key` endpoints require the header on every request —
a missing or wrong key is rejected (403), it is never treated as "no credentials supplied."

`pricing.suggested-price` calls OpenWeatherMap for the prototype's fixed location (`LOCATION_LAT`/
`LOCATION_LON`, default Kiambu), caches the response for 10 minutes, and multiplies
`PRICING_BASE_TOKENS_PER_WH` by a multiplier derived from cloud cover — clear skies (abundant solar
supply) push the suggestion toward `PRICING_MIN_MULTIPLIER`, heavy cloud cover toward
`PRICING_MAX_MULTIPLIER`. It's only a suggestion: `price_tokens` on `POST /marketplace/listings/` is
still whatever the seller sets. If `WEATHER_API_KEY` isn't configured or the API call fails, it
returns 400 with a message telling the seller to set their own price, rather than erroring out.

## Data flow

```
ESP32 (INA219 sensor)
   -> POST /api/iot/readings/   (X-Device-Key)
   -> energy.EnergyReading created, iot.Device updated
   -> energy.EnergySummaryView aggregates surplus for the dashboard

Producer lists surplus
   -> POST /api/marketplace/listings/

Consumer buys it
   -> POST /api/marketplace/listings/<id>/purchase/
   -> wallet.Transaction created for both sides, balances updated
   -> listing status -> authorized (consumer's branch should now be live)

Consumer's ESP32/MOSFET node confirms the sensor-measured delivery
   -> POST /api/marketplace/listings/<id>/confirm-delivery/   (X-Device-Key)
   -> listing status -> delivered, delivered_wh recorded
```

## Not yet implemented

- The firmware doesn't yet drive a MOSFET or call `confirm-delivery/` itself — `iot-firmware/` only
  posts readings. Wiring the actual switching + confirmation call is still open.
