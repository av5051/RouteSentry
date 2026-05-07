# RouteSentry 🚧

An intelligent road anomaly detection and monitoring system designed to identify potholes, bumps, and uneven road surfaces in real time using embedded hardware and cloud-based analytics.

## Overview

RouteSentry is a smart mobility and road-safety solution that uses an ESP32-based sensing module mounted underneath a vehicle to detect road anomalies such as potholes, bumps, and rough patches. The collected data is transmitted to the cloud, where it is processed and visualized on a live dashboard.

The project aims to build an open-source road quality mapping system that can help:

* Drivers avoid damaged roads
* Authorities identify road maintenance priorities
* Researchers analyze urban road conditions
* Smart cities improve transportation infrastructure

## Features

* Real-time pothole and bump detection
* ESP32-powered edge device
* Accelerometer and gyroscope-based sensing
* GPS-based location tracking
* Cloud-connected dashboard
* Open-source road condition dataset
* Interactive map visualization
* Lightweight and scalable architecture
* Adaptable for both cars and bikes

## Tech Stack

### Hardware

* ESP32
* MPU6050 Accelerometer & Gyroscope
* GPS Module
* MT3608 Boost Converter
* Power Management Module
* Vehicle-mounted sensor enclosure

### Software

* HTML, CSS, JavaScript
* Node.js / Express
* Firebase / Cloud Database
* REST APIs
* Interactive Maps Integration

## System Architecture

```text
Vehicle Motion
      ↓
Sensors Capture Vibrations & Orientation
      ↓
ESP32 Processes Sensor Data
      ↓
Anomaly Detection Logic
      ↓
GPS Coordinates Attached
      ↓
Data Uploaded to Cloud
      ↓
Dashboard Visualizes Road Conditions
```

## Working Principle

1. The sensing module is mounted at the bottom of a vehicle.
2. Accelerometer and gyroscope data are continuously monitored.
3. Sudden spikes or abnormal vibrations are classified as road anomalies.
4. GPS coordinates are attached to each event.
5. The ESP32 uploads the data to the cloud.
6. The dashboard displays anomaly locations and road condition statistics in real time.

## Hardware Setup

### Circuit Diagram

![Circuit Diagram](assets/circuit-diagram.png)

### Prototype Setup

![Prototype Setup](assets/prototype-setup.png)

## Dashboard

The RouteSentry dashboard provides:

* Live road anomaly visualization
* Interactive map-based monitoring
* Road quality analytics
* Severity-based anomaly categorization
* Cloud-stored historical data

## Applications

* Smart City Infrastructure
* Road Maintenance Monitoring
* Fleet & Logistics Optimization
* Rider & Driver Safety
* Urban Mobility Research
* Autonomous Navigation Assistance

## Future Scope

* AI-based anomaly classification
* Predictive road damage analysis
* Bike-specific calibration system
* LoRa-based long-range communication
* Crowdsourced road condition network
* Mobile application integration

## Repository Structure

```text
RouteSentry/
│
├── dashboard/          # Frontend dashboard
├── hardware/           # Circuit diagrams & hardware files
├── firmware/           # ESP32 firmware
├── backend/            # APIs & cloud services
├── docs/               # Documentation
└── README.md
```

## Installation

### Clone the Repository

```bash
git clone https://github.com/your-username/RouteSentry.git
cd RouteSentry
```

### Run the Dashboard

```bash
cd dashboard
npm install
npm run dev
```

## Contributing

Contributions are welcome.

If you'd like to improve RouteSentry, feel free to fork the repository and submit a pull request.

## License

This project is licensed under the MIT License.

## Team

Developed as an embedded systems and smart mobility project focused on improving urban road infrastructure through real-time sensing and cloud analytics.

---

### "Smarter Roads. Safer Rides."
