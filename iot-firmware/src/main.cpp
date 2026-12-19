#include <Adafruit_INA219.h>
#include <ArduinoJson.h>
#include <HTTPClient.h>
#include <WiFi.h>
#include <Wire.h>

#include "config.h"

Adafruit_INA219 ina219;

const unsigned long READING_INTERVAL_MS = 30000;
unsigned long lastReadingAt = 0;

void connectWifi() {
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nWiFi connected: " + WiFi.localIP().toString());
}

void postReading(float powerW, float generatedWh, float consumedWh) {
  if (WiFi.status() != WL_CONNECTED) return;

  HTTPClient http;
  http.begin(String(API_BASE_URL) + "/api/iot/readings/");
  http.addHeader("Content-Type", "application/json");
  http.addHeader("X-Device-Key", DEVICE_API_KEY);

  JsonDocument doc;
  doc["device_name"] = DEVICE_NAME;
  doc["username"] = HOUSEHOLD_USERNAME;
  doc["power_w"] = powerW;
  doc["generated_wh"] = generatedWh;
  doc["consumed_wh"] = consumedWh;
  doc["battery_reserve_wh"] = BATTERY_RESERVE_WH;

  String body;
  serializeJson(doc, body);

  int statusCode = http.POST(body);
  Serial.printf("POST /api/iot/readings/ -> %d\n", statusCode);
  http.end();
}

void setup() {
  Serial.begin(115200);
  Wire.begin();

  if (!ina219.begin()) {
    Serial.println("Failed to find INA219 sensor.");
  }

  connectWifi();
}

void loop() {
  unsigned long now = millis();
  if (now - lastReadingAt < READING_INTERVAL_MS) return;
  lastReadingAt = now;

  float busVoltage = ina219.getBusVoltage_V();
  float current_mA = ina219.getCurrent_mA();
  float powerW = busVoltage * (current_mA / 1000.0);

  // Accumulate Wh for this interval. A real deployment should integrate
  // power over time rather than treat each sample as a fixed interval.
  float intervalHours = READING_INTERVAL_MS / 3600000.0;
  float generatedWh = powerW > 0 ? powerW * intervalHours : 0;
  float consumedWh = powerW < 0 ? -powerW * intervalHours : 0;

  Serial.printf("V=%.2f I=%.2fmA P=%.2fW\n", busVoltage, current_mA, powerW);
  postReading(powerW, generatedWh, consumedWh);
}
