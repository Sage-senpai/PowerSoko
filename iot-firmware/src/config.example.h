#pragma once

// Copy this file to config.h (gitignored) and fill in real values.

#define WIFI_SSID "your-wifi-ssid"
#define WIFI_PASSWORD "your-wifi-password"

// Backend base URL, e.g. http://192.168.1.50:8000
#define API_BASE_URL "http://192.168.1.50:8000"

// Must match IOT_DEVICE_API_KEY in backend/.env
#define DEVICE_API_KEY "change-me-device-key"

#define DEVICE_NAME "esp32-household-a"
#define HOUSEHOLD_USERNAME "alice"

// Reserve kept in the battery before surplus can be sold, in Wh.
#define BATTERY_RESERVE_WH 5.0
