# Veil VPN client preview

An interactive browser UI for a WireGuard-based VPN client. Open `index.html` in a modern browser.

## Current functionality

- Select among sample server locations.
- Import and locally parse a WireGuard `.conf` file to display its endpoint and address.
- Responsive desktop/mobile interface.

## Important limitation

This is a frontend preview, not a functioning VPN tunnel. Browsers cannot configure the operating system's WireGuard interface or route traffic through it. The Connect control intentionally does not claim to establish a connection. To make this a real VPN client, add a native WireGuard integration (for example, WireGuard's supported userspace/OS tunnel API) and a backend or provider API for provisioning server configs. Treat imported configs and private keys as sensitive; this preview reads the file in the browser and does not upload it.
