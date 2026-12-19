# POWER SOKO 
### IoT-Based Smart Peer-to-Peer Energy Trading System

**Connecting Energy Producers and Consumers Through Smart Energy Trading**

---

## 1. About the Project

Power Soko is an IoT-based peer-to-peer (P2P) energy trading platform designed to enable households to share and trade surplus electricity through a small, independent shared DC microgrid.

The system allows households that generate electricity, for example through solar panels, to make their excess energy available to other households that need it.

Through IoT devices, energy sensors and a digital marketplace, Power Soko monitors electricity generation and consumption, identifies available surplus energy, facilitates transactions and controls the distribution of electricity.

Unlike conventional prepaid electricity systems, where consumers purchase electricity units from a central provider, Power Soko introduces a decentralised model in which energy producers can offer their surplus electricity directly to consumers.

**The main idea:** If one household has more electricity than it needs, another household can purchase and use that available energy.

---

## 2. The Problem We Are Addressing

Many households with small-scale renewable energy systems may generate more electricity than they immediately consume, while nearby households may have an energy shortage.

However, there is limited infrastructure for these households to directly share and trade their available energy.

Power Soko explores how IoT and software technologies can facilitate local energy sharing by:

- Monitoring electricity generation and consumption.
- Identifying available surplus energy.
- Connecting energy producers with consumers.
- Managing energy purchases through digital tokens.
- Controlling and monitoring electricity distribution.
- Recording energy transactions transparently.

---

## 3. How Power Soko Works

The prototype demonstrates two participating households:

- **Household A – Producer:** Generates electricity using a solar panel and offers available surplus energy.
- **Household B – Consumer:** Purchases available energy through the Power Soko platform.

### Energy Generation and Distribution

1. A solar panel generates DC electricity.
2. A charge controller regulates the electricity and charges the rechargeable battery.
3. The battery stores electricity for later use.
4. IoT sensors measure electricity generation and consumption.
5. An ESP32 microcontroller collects the sensor readings.
6. The system calculates how much energy is available for sharing after accounting for consumption and the required battery reserve.
7. Available surplus energy is published on the Power Soko marketplace.
8. Another household purchases the available energy using digital tokens.
9. The system authorises the consumer's electrical connection through a controlled MOSFET switching module.
10. Electricity flows through the shared DC distribution network to the consumer.
11. Sensors measure the delivered energy, and the platform confirms the transaction and updates the token balances.

### Understanding the Energy Flow

**Solar Panel → Charge Controller → Battery → Shared DC Bus → Consumer's Branch → DC LED Load**

The electricity physically travels through the electrical network. The Power Soko application manages the marketplace, authorisation, energy records and digital transactions.

---

## 4. System Architecture

Power Soko consists of three main layers:

### A. Physical Energy Layer
Responsible for generating, storing, measuring and distributing electricity.

Components:
- Solar panel
- Solar charge controller
- Rechargeable battery
- DC distribution bus
- DC LED loads
- Circuit protection

### B. IoT and Monitoring Layer
Responsible for collecting energy measurements and controlling electricity distribution.

Components:
- ESP32 microcontroller
- INA219 energy sensor
- MOSFET switching module
- Wi-Fi communication

### C. Application and Management Layer
Responsible for managing users, energy listings, transactions and digital tokens.

Components:
- React frontend
- Django REST Framework backend
- PostgreSQL database
- Digital token wallet
- Energy marketplace

---

## 5. Technologies and Tools

### Hardware

| Component | Purpose |
|---|---|
| Solar panel | Generates electricity |
| Charge controller | Regulates solar charging |
| Rechargeable battery | Stores generated electricity |
| ESP32 | Controls and monitors the IoT system |
| INA219 sensor | Measures voltage and current |
| MOSFET module | Controls electricity flow to a load |
| DC LED bulbs | Demonstrate energy consumption |
| Wires and protection | Connect and protect the circuit |

### Software

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend development server and build tool |
| Tailwind CSS | User interface styling |
| Axios | Communication with backend APIs |
| Python | Backend programming |
| Django REST Framework | Backend logic and API development |
| PostgreSQL / Supabase | Database management |
| C++ (Arduino Framework) | ESP32 programming |
| Weather API | Provides weather information for pricing calculations |
| Git and GitHub | Version control and collaboration |

---

## 6. Key System Features

### User Management
- User registration and authentication.
- Household account management.
- Producer and consumer participation.

### Energy Monitoring
- Monitoring electricity generation.
- Monitoring electricity consumption.
- Calculating available surplus energy.
- Tracking energy delivery.

### Energy Marketplace
- Listing available surplus energy.
- Viewing available energy offers.
- Purchasing energy from other participants.
- Managing energy transactions.

### Digital Token Wallet
- Maintaining user token balances.
- Deducting tokens when energy is purchased.
- Crediting producers after successful energy delivery.
- Maintaining transaction records.

### Automated Energy Distribution
- Authorising electricity distribution after a purchase.
- Controlling electrical connections using MOSFET modules.
- Measuring delivered energy.
- Confirming successful energy transactions.

### Virtual Capacitor
The Virtual Capacitor is a software-based energy accounting mechanism.

It keeps track of:
- Energy generated.
- Energy consumed.
- Energy available for trading.
- Energy reserved for purchases.
- Energy successfully delivered.

It helps prevent the same available energy from being listed or sold more than once.

It is not a physical capacitor or battery.

---

## 7. Understanding the Digital Tokens

Power Soko uses digital tokens to represent the value exchanged during energy transactions.

For example:

1. Household A makes 40 Wh of surplus energy available.
2. Household B views the offer on the marketplace.
3. Household B purchases the available energy using tokens.
4. The system authorises the electricity connection.
5. The receiving sensor measures the energy delivered.
6. The transaction is confirmed, and the token balances are updated.

These tokens are an internal prototype accounting mechanism. They are not KPLC electricity units, Kenyan shillings or automatically recognised legal tender.

---

## 8. Weather-Based Energy Pricing

Power Soko can incorporate weather information into its energy pricing mechanism.

A Weather API provides information such as:
- Solar radiation or sunlight forecasts, where available.
- Cloud conditions.
- Temperature.
- Weather forecasts.

This information can help inform estimated energy availability and pricing decisions.

However, actual electricity generation and delivery are determined by sensor measurements, not weather forecasts.

---

## 9. Prototype Scope

The initial prototype focuses on demonstrating peer-to-peer energy sharing between two participants.

| Participant | Role |
|---|---|
| Household A | Generates and offers surplus energy |
| Household B | Purchases and consumes available energy |

The prototype uses:
- A small solar energy source.
- A rechargeable battery.
- Low-voltage DC distribution.
- IoT-based monitoring.
- DC LED bulbs as demonstration loads.
- A digital marketplace and token system.

**Important:** This is a small independent DC microgrid demonstration. It does not connect to the KPLC electricity network or use household mains electricity. An inverter is not required for the DC LED demonstration.

---

## 10. Getting Started

### Requirements

For software development:
- Python
- Node.js and npm
- Git
- PostgreSQL or Supabase account
- Code editor such as VS Code

For hardware development:
- ESP32 development board
- Compatible solar charging setup
- Energy measurement sensor
- Switching module
- DC LED load
- Suitable wiring and circuit protection

### Repository Layout

```
powersoko/
├── frontend/       React + Vite + Tailwind marketplace UI
├── backend/        Django REST Framework API
├── iot-firmware/   ESP32 firmware (PlatformIO)
└── docs/           Architecture notes and API reference
```

See [docs/architecture.md](docs/architecture.md) for the full API surface and data flow.

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/Scripts/activate   # Windows Git Bash; use `venv\Scripts\activate` in cmd/PowerShell
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py createsuperuser   # optional, for /admin/
python manage.py runserver
```

API runs at `http://localhost:8000/api/`. Uses SQLite by default; set `DATABASE_NAME` and friends in `.env` to point at Postgres/Supabase instead.

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Runs at `http://localhost:5173` and proxies `/api` requests to the backend.

### IoT Firmware Setup

```bash
cd iot-firmware
cp src/config.example.h src/config.h   # fill in WiFi + backend details
# Open in PlatformIO (VS Code extension) and upload to the ESP32
```

### Development Process

The project is developed in separate areas:

1. **Frontend** (`frontend/`): User interface — dashboard, marketplace, wallet, device views.
2. **Backend** (`backend/`): APIs for users, energy readings, marketplace listings, wallet transactions.
3. **Database:** Managed through Django models/migrations; see each app's `models.py`.
4. **IoT** (`iot-firmware/`): ESP32 firmware collecting sensor readings and posting them to the backend.
5. **Integration:** Connecting the hardware, backend and frontend end to end.

Pick a folder, read its code, and open a PR. The backend already has working register/login, energy summary, marketplace listing/purchase, wallet and device-reading-ingestion endpoints to build against.

---

## 11. Project Collaboration

Power Soko is developed through collaboration across different technical areas.

Contributors can participate in:

- **Frontend Development:** React components, dashboards and marketplace interfaces.
- **Backend Development:** Django APIs, authentication and transaction management.
- **IoT Development:** ESP32 programming and sensor integration.
- **Hardware Development:** Circuit assembly, electrical connections and testing.
- **Database Management:** Database design and energy transaction records.
- **Research and Documentation:** Technical research, testing and project documentation.

Contributions, ideas and improvements are welcome.

---

## 12. Future Improvements

Potential improvements include:

- Supporting more participating households.
- Introducing more advanced energy monitoring.
- Improving automated energy distribution.
- Developing more accurate pricing mechanisms.
- Adding transaction analytics and reporting.
- Exploring communication between multiple independent energy networks.
- Improving system security and reliability.

---

## 13. Project Goal

The goal of Power Soko is to demonstrate how Internet of Things technology and software engineering can facilitate peer-to-peer energy trading.

By connecting energy producers and consumers through a digital marketplace and a shared electricity distribution network, Power Soko explores an alternative approach to local energy sharing.

**POWER SOKO – Connecting Energy Producers and Consumers Through Smart Energy Trading.**
