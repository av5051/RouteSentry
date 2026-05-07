#include <Arduino.h>
#include <Wire.h>
#include <HardwareSerial.h>

#define MPU_ADDR 0x68

HardwareSerial gps(2);

// ---------- MPU VARIABLES ----------
int16_t ax_raw, ay_raw, az_raw;
float ax, ay, az;
float zOffset = 0;
bool calibrated = false;
unsigned long lastMPU = 0;

// ---------- GPS VARIABLES ----------
String sentence = "";
String fix = "NO";
String sats = "00";
String lat = "NA";
String lon = "NA";
unsigned long lastGPSPrint = 0;

// ---------- READ MPU ----------
void readMPU()
{

  Wire.beginTransmission(MPU_ADDR);
  Wire.write(0x3B);
  Wire.endTransmission(false);

  Wire.requestFrom(MPU_ADDR, 6, true);

  ax_raw = Wire.read() << 8 | Wire.read();
  ay_raw = Wire.read() << 8 | Wire.read();
  az_raw = Wire.read() << 8 | Wire.read();

  ax = ax_raw / 16384.0 * 9.81;
  ay = ay_raw / 16384.0 * 9.81;
  az = az_raw / 16384.0 * 9.81;
}

// ---------- PARSE GPS ----------
void parseGGA(String s)
{

  int c[15], idx = 0;

  for (int i = 0; i < s.length(); i++)
  {
    if (s[i] == ',')
    {
      c[idx++] = i;
      if (idx >= 15)
        break;
    }
  }

  String f = s.substring(c[5] + 1, c[6]);

  if (f == "0")
  {
    fix = "NO";
    return;
  }

  fix = "YES";
  lat = s.substring(c[1] + 1, c[2]);
  lon = s.substring(c[3] + 1, c[4]);
  sats = s.substring(c[6] + 1, c[7]);
}

void setup()
{

  Serial.begin(115200);
  delay(2000);

  // -------- I2C START --------
  Wire.begin(21, 22);
  delay(500);

  // -------- WAKE MPU --------
  Wire.beginTransmission(MPU_ADDR);
  Wire.write(0x6B);
  Wire.write(0);
  Wire.endTransmission();

  // -------- GPS START --------
  gps.begin(9600, SERIAL_8N1, 16, 17);

  Serial.println("SYSTEM STARTED");
}

void loop()
{

  // ---------- GPS NON-BLOCKING READ ----------
  while (gps.available())
  {

    char ch = gps.read();

    if (ch == '\n')
    {

      if (sentence.startsWith("$GPGGA") || sentence.startsWith("$GNGGA"))
        parseGGA(sentence);

      sentence = "";
    }
    else
    {
      sentence += ch;
    }
  }

  // ---------- MPU POLLING EVERY 200 ms ----------
  if (millis() - lastMPU > 200)
  {

    lastMPU = millis();

    readMPU();

    if (!calibrated)
    {
      zOffset = az;
      calibrated = true;
    }
  }

  // ---------- CLEAN OUTPUT EVERY 1 SECOND ----------
  if (millis() - lastGPSPrint > 1000)
  {

    lastGPSPrint = millis();

    float dynamicZ = az - zOffset;

    Serial.println("\n----------------------");

    Serial.print("AX:");
    Serial.print(ax, 2);
    Serial.print("  AY:");
    Serial.print(ay, 2);
    Serial.print("  AZ:");
    Serial.print(dynamicZ, 2);
    Serial.println(" m/s^2");

    Serial.print("GPS Fix:");
    Serial.print(fix);
    Serial.print("  Sats:");
    Serial.println(sats);

    Serial.print("Lat:");
    Serial.println(lat);
    Serial.print("Lon:");
    Serial.println(lon);

    Serial.println("----------------------");
  }
}