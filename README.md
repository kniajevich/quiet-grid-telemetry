# quiet-grid-telemetry

Vendor-neutral telemetry schema and anomaly analyzer for residential power conditioning, EMI/RFI filters, inverters, and line sensors.

## Goals
- Standardize frame logs from MCU sensors (ESP32, voltage/current modules, thermal probes) before faults turn into hardware damage.
- Separate steady-state ripple from sags, swells, high-frequency noise, and thermal stress.
- Keep payloads compact enough for edge buffers, mailboxes, and offline audit logs.

## License
GNU GPLv3 (see `LICENSE`).
