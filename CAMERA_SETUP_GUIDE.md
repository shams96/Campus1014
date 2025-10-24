# Yollr Camera Setup Guide

## 🔴 Camera Access Issue on Mobile

**Problem:** Modern browsers require **HTTPS** for camera access on mobile devices for security reasons.
**Your current setup:** HTTP only (`http://192.168.1.252:5000`)

---

## ✅ Solution Options

### **Option 1: ngrok (Easiest - Recommended)**

ngrok creates an HTTPS tunnel to your local server.

**Steps:**

1. **Install ngrok** (if not already installed):
   ```bash
   # Download from: https://ngrok.com/download
   # Or use npm:
   npm install -g ngrok
   ```

2. **Start your Yollr server** (in one terminal):
   ```bash
   cd "C:\Users\New User\dev\Campus1014"
   npm start
   ```

3. **Start ngrok** (in another terminal):
   ```bash
   ngrok http 5000
   ```

4. **Use the HTTPS URL** on mobile:
   ```
   ngrok will show something like:
   https://abc123.ngrok-free.app
   ```

5. **Access on mobile:** Open the `https://` URL in your mobile browser

**Pros:**
- ✅ Easy setup (2 commands)
- ✅ Works from anywhere (not just local network)
- ✅ Automatic HTTPS
- ✅ Free tier available

**Cons:**
- ⚠️ URL changes each time you restart ngrok (free tier)
- ⚠️ Requires internet connection

---

### **Option 2: localtunnel (Free Alternative)**

Similar to ngrok but completely free with static URLs.

**Steps:**

1. **Start your server**:
   ```bash
   npm start
   ```

2. **In another terminal**:
   ```bash
   npx localtunnel --port 5000
   ```

3. **Use the HTTPS URL** shown on your mobile device

**Pros:**
- ✅ Completely free
- ✅ No account needed
- ✅ Simple setup

**Cons:**
- ⚠️ Sometimes slower than ngrok
- ⚠️ May show warning page first

---

### **Option 3: Self-Signed SSL Certificate (Advanced)**

Create HTTPS directly on your local server.

**Steps:**

1. **Install mkcert**:
   ```bash
   # Windows (using Chocolatey):
   choco install mkcert

   # Or download from: https://github.com/FiloSottile/mkcert
   ```

2. **Create local certificate**:
   ```bash
   mkcert -install
   mkcert localhost 192.168.1.252
   ```

3. **Update server.js** to use HTTPS:
   ```javascript
   const https = require('https');
   const fs = require('fs');

   const options = {
     key: fs.readFileSync('./localhost+1-key.pem'),
     cert: fs.readFileSync('./localhost+1.pem')
   };

   https.createServer(options, app).listen(5000, () => {
     console.log('HTTPS Server running on port 5000');
   });
   ```

4. **Access via**: `https://192.168.1.252:5000`

**Pros:**
- ✅ Full control
- ✅ Works on local network
- ✅ No external services

**Cons:**
- ⚠️ More complex setup
- ⚠️ Need to trust certificate on mobile device
- ⚠️ Requires code changes

---

### **Option 4: Chrome DevTools Remote Debugging (Developer Option)**

Use Chrome's remote debugging to access localhost.

**Steps:**

1. **Enable USB Debugging** on Android:
   - Settings → Developer Options → USB Debugging

2. **Connect phone to computer via USB**

3. **Open Chrome** on computer:
   ```
   chrome://inspect
   ```

4. **Enable Port Forwarding**:
   - Click "Port forwarding"
   - Add: 5000 → localhost:5000

5. **Access on mobile**: `http://localhost:5000`

**Pros:**
- ✅ No HTTPS needed
- ✅ Direct connection
- ✅ Good for debugging

**Cons:**
- ⚠️ Requires USB cable
- ⚠️ Android only
- ⚠️ More complex setup

---

## 🚀 Quick Start (Recommended)

**Fastest way to test camera right now:**

```bash
# Terminal 1: Start server
npm start

# Terminal 2: Start ngrok
npx ngrok http 5000

# Copy the https:// URL from ngrok
# Paste it in your mobile browser
# Camera should work! 📸
```

---

## 🎯 What Changed in the App

### 1. **Camera Interface - Now Mobile Responsive**
   - ✅ Fixed viewport height (100dvh)
   - ✅ Full-screen camera view
   - ✅ Properly sized selfie PIP (100px on small screens, 120px on larger)
   - ✅ Better positioning to avoid notches/nav bars

### 2. **Better Error Messages**
   - ✅ Detects HTTP vs HTTPS issue
   - ✅ Shows specific error types:
     - Permission denied
     - Camera not found
     - Camera already in use
   - ✅ Provides solution guidance

### 3. **Graceful Fallback**
   - ✅ Auto-returns to previous screen on error
   - ✅ Clear instructions on how to fix

---

## 📱 Mobile Browser Compatibility

| Browser | HTTP Camera | HTTPS Camera |
|---------|-------------|--------------|
| Chrome Mobile | ❌ Blocked | ✅ Works |
| Safari iOS | ❌ Blocked | ✅ Works |
| Firefox Mobile | ❌ Blocked | ✅ Works |
| Samsung Internet | ❌ Blocked | ✅ Works |

**All modern mobile browsers require HTTPS for camera access.**

---

## 🧪 Testing Checklist

Once you have HTTPS working:

- [ ] App loads via HTTPS URL
- [ ] Reach camera screen (after completing polls)
- [ ] Browser asks for camera permission
- [ ] Grant camera permission
- [ ] Main (back) camera shows video
- [ ] Selfie (front) camera shows in PIP
- [ ] Camera fits screen properly (no overflow)
- [ ] Capture button works
- [ ] Both photos captured simultaneously

---

## 💡 Recommended Development Workflow

**For testing:**
1. Use **ngrok** for quick mobile camera testing
2. Restart ngrok when needed, share new URL

**For production:**
1. Deploy to a hosting service with automatic HTTPS
2. Services like Vercel, Netlify, Heroku provide free HTTPS

---

## 🔧 Troubleshooting

### "Camera permission denied"
- Go to browser settings
- Find site permissions
- Enable camera access
- Reload page

### "Camera already in use"
- Close other apps using camera
- Close other browser tabs
- Restart browser
- Restart phone if needed

### "No camera found"
- Check if device has cameras
- Try different browser
- Check camera app works

### ngrok "tunnel not found"
- Restart ngrok
- Use new URL provided
- Check internet connection

---

## 📚 Additional Resources

- **ngrok docs**: https://ngrok.com/docs
- **localtunnel**: https://github.com/localtunnel/localtunnel
- **mkcert**: https://github.com/FiloSottile/mkcert
- **Web Camera API**: https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia

---

**Next Step:** Choose one of the options above and set up HTTPS to enable camera access! 📸
