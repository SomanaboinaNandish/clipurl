# ClipURL — Offline Text Sharing

A lightweight, offline-first application to share text snippets instantly across your local network using unique URLs and QR codes.

## 🚀 Quick Start (One Command)

To start the entire application (Backend + Frontend):

```bash
npm start
```

Once running:
- **Computer Access**: [http://localhost:5173](http://localhost:5173)
- **Network/Mobile Access**: [http://<YOUR_IP>:5173](http://<YOUR_IP>:5173)

---

## 🔌 Offline Usage

ClipURL works **without internet**. It only requires a local connection (WiFi or Hotspot).

1. Connect your computer and mobile to the **same WiFi**.
2. Run `npm start`.
3. Scan the QR code on the screen with your mobile.

## 🛠️ Troubleshooting (If link won't open on mobile)

1. **Check WiFi**: Ensure both devices are on the exact same network name.
2. **Windows Firewall**: 
   - Go to Windows Settings > Firewall.
   - Allow "Node.js" to communicate on **Private** networks.
3. **Use Hotspot**: If your WiFi router blocks local connections, turn on your mobile's hotspot and connect your computer to it.

## 📦 Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, Framer Motion
- **Backend**: Node.js, Express, SQLite
- **QR Code**: qrcode.react
