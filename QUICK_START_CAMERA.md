# Quick Start - Camera Testing

## 🎯 Enable Camera in 2 Steps

### **Step 1: Double-Click This File**
```
START_WITH_CAMERA.bat
```

### **Step 2: Use HTTPS URL on Mobile**
After the script runs, you'll see:
```
Forwarding  https://abc123.ngrok-free.app -> http://localhost:5000
```

**Copy the `https://` URL and open it on your mobile device!**

---

## ✅ What This Does

1. **Starts Yollr server** on port 5000
2. **Starts ngrok** to create HTTPS tunnel
3. **Provides HTTPS URL** that works with camera

---

## 📱 On Your Mobile Device

1. Open the `https://abc123.ngrok-free.app` URL (your actual URL)
2. Complete the poll questions
3. Tap "Take a BeReal Moment"
4. **Grant camera permission** when prompted
5. Camera should work! 📸

---

## ⚠️ Important Notes

- **URL changes** each time you restart (free ngrok)
- **Server must stay running** in background
- **Refresh mobile page** if camera doesn't load immediately
- **Check browser settings** if permission prompt doesn't appear

---

## 🔧 Alternative: Manual Setup

If the batch file doesn't work:

**Terminal 1:**
```bash
npm start
```

**Terminal 2:**
```bash
npx ngrok http 5000
```

Then use the HTTPS URL on mobile.

---

## 📚 Full Documentation

See [CAMERA_SETUP_GUIDE.md](CAMERA_SETUP_GUIDE.md) for:
- Other HTTPS options (localtunnel, self-signed certs)
- Detailed troubleshooting
- Browser compatibility info
- Production deployment tips

---

**Ready to test camera?** Double-click `START_WITH_CAMERA.bat` now! 🚀
