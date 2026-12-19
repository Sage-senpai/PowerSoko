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

## API surface (prefix `/api/`)

| Method | Path | Auth | Purpose |
|---|---|---|---|
| POST | `/auth/register/` | none | Create household account, returns token |
| POST | `/auth/login/` | none | Returns token |
| GET | `/users/me/` | token | Current user |
| GET | `/energy/summary/` | token | Generated/consumed/surplus Wh + token balance |
| GET/POST | `/marketplace/listings/` | token | List or create surplus energy offers |
| POST | `/marketplace/listings/<id>/purchase/` | token | Buy a listing, moves tokens between wallets |
| GET | `/wallet/` | token | Token balance |
| GET | `/wallet/transactions/` | token | Transaction history |
| GET | `/iot/devices/` | token | Devices belonging to the current user |
| POST | `/iot/readings/` | `X-Device-Key` header | ESP32 posts a sensor sample here |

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
   -> (future) authorises MOSFET distribution for the buyer's branch
```

## Not yet implemented

- MOSFET distribution authorisation after a purchase (currently accounting-only).
- Weather API integration for pricing (`WEATHER_API_KEY` is already wired into settings).
- Device registration flow (devices are currently created implicitly on first reading).
