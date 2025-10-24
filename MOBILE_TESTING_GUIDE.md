# Yollr Mobile Testing Guide

## Setup Complete ✅

All CampusCheers references have been updated to **Yollr**:
- ✅ [package.json](package.json) - Updated app name and description
- ✅ HTML file renamed: `campuscheers_mvp_prototype.html` → `yolr_app.html`
- ✅ [server.js](server.js) - Updated to serve new filename

## Mobile Testing Instructions

### 1. Start the Server

```bash
cd "C:\Users\New User\dev\Campus1014"
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

### 2. Find Your Local IP Address

Your computer's local IP address (check output above or run):
```bash
ipconfig
```

Look for "IPv4 Address" under your active network connection (WiFi or Ethernet).

### 3. Configure Firewall (Windows)

Allow Node.js through Windows Firewall:
1. Open Windows Defender Firewall
2. Click "Allow an app through firewall"
3. Find "Node.js" or click "Allow another app"
4. Add Node.js and enable both Private and Public networks

### 4. Access on Mobile Device

**Requirements:**
- Mobile device on same WiFi network as your computer
- Server running on port 5000 (default)

**Access URL:**
```
http://192.168.1.252:5000
```

Open this URL on your mobile device's browser (Chrome/Safari).

### 5. Mobile Testing Checklist

**Camera Functionality:**
- [ ] Front camera (selfie) access works
- [ ] Back camera access works
- [ ] Camera switching works
- [ ] Photo capture works
- [ ] Countdown timer displays correctly

**UI/UX:**
- [ ] Touch interactions work smoothly
- [ ] Buttons are properly sized for mobile
- [ ] Text is readable on mobile screen
- [ ] Layout is responsive
- [ ] No horizontal scrolling issues

**Features:**
- [ ] Login/signup flows work
- [ ] Post creation works
- [ ] Feed displays correctly
- [ ] Images load properly
- [ ] Reactions work

**Performance:**
- [ ] App loads quickly
- [ ] Camera feeds smoothly
- [ ] No lag during interactions
- [ ] Images upload successfully

### 6. Troubleshooting

**Can't access from mobile:**
- Verify both devices on same WiFi network
- Check Windows Firewall settings
- Confirm server is running (`Server running on port 5000`)
- Try disabling VPN if active
- Use exact IP address (not localhost)

**Camera not working:**
- Grant camera permissions in mobile browser
- Try HTTPS if HTTP blocked (may need SSL certificate)
- Test in different browsers (Chrome, Safari)

**Performance issues:**
- Reduce image quality/size
- Check network speed
- Clear browser cache
- Close other apps

### 7. Alternative Testing Options

**Using ngrok (for easier access):**
```bash
# Install ngrok: https://ngrok.com/download
ngrok http 5000
```
This provides a public URL for testing without network configuration.

**Using local tunnel:**
```bash
npx localtunnel --port 5000
```

## Environment Variables

Create a `.env` file if needed:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

## Next Steps

1. Start server with `npm start`
2. Get your local IP from command output
3. Open browser on mobile: `http://[YOUR_IP]:5000`
4. Test all features using checklist above
5. Document any issues or bugs found

## Notes

- App uses BeReal-style camera interface with PIP (Picture-in-Picture)
- Requires camera permissions on mobile device
- Best tested on actual mobile devices (not just browser DevTools)
- iOS Safari may have different camera behavior than Android Chrome
