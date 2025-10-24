# Yollr Mobile Testing - Troubleshooting Guide

## ✅ Server Status: RUNNING
- Port: 5000
- Local IP: 192.168.1.252
- Status: Server confirmed running and responding

## 🔴 Common Error: Wrong Port Number

**You used:** `http://192.168.1.252:500` ❌
**Correct URL:** `http://192.168.1.252:5000` ✅

**Notice the extra "0"** - It's port **5000**, not 500!

---

## 📱 Mobile Access Checklist

### Step 1: Verify Correct URL
```
✅ CORRECT: http://192.168.1.252:5000
❌ WRONG:   http://192.168.1.252:500
❌ WRONG:   https://192.168.1.252:5000 (no HTTPS)
❌ WRONG:   http://localhost:5000 (won't work on mobile)
```

### Step 2: Network Requirements
- [ ] Mobile device on **same WiFi** as computer
- [ ] Both devices on **same network** (not guest WiFi)
- [ ] Server is **running** (you should see "Server running on port 5000")

### Step 3: Test from Computer First
Open on your computer's browser:
- `http://localhost:5000` - Should work ✅
- `http://192.168.1.252:5000` - Should work ✅

If these don't work on your computer, the mobile won't work either.

### Step 4: Windows Firewall Configuration

**Option A: Quick Test (Temporary)**
```
1. Open Windows Defender Firewall
2. Click "Turn Windows Defender Firewall on or off"
3. Temporarily disable for Private networks
4. Test mobile connection
5. RE-ENABLE after testing
```

**Option B: Permanent Solution (Recommended)**
```
1. Open Windows Defender Firewall
2. Click "Advanced settings"
3. Click "Inbound Rules"
4. Click "New Rule..."
5. Select "Port" → Next
6. Select "TCP" → Specific local ports: 5000 → Next
7. Select "Allow the connection" → Next
8. Check all (Domain, Private, Public) → Next
9. Name: "Yollr Server" → Finish
```

**Option C: Allow Node.js Through Firewall**
```
1. Windows Defender Firewall → "Allow an app through firewall"
2. Click "Change settings"
3. Click "Allow another app..."
4. Browse to Node.js (usually C:\Program Files\nodejs\node.exe)
5. Add → Check both Private and Public → OK
```

---

## 🧪 Testing Steps

### Test 1: Server Running?
```bash
# Should see: "Server running on port 5000"
# If not, run: npm start
```

### Test 2: Local Access Works?
Open browser on your **computer**:
- `http://localhost:5000` ✅
- `http://192.168.1.252:5000` ✅

### Test 3: Same WiFi Network?
**On Computer:**
- Settings → Network → WiFi → Check network name

**On Mobile:**
- Settings → WiFi → Check network name
- **Must be identical!**

### Test 4: Firewall Allowing?
```bash
# Run this to test firewall
curl http://192.168.1.252:5000
# Should get HTML response
```

### Test 5: Mobile Browser Access
**On Mobile Device:**
1. Open Chrome or Safari
2. Type EXACTLY: `http://192.168.1.252:5000`
3. Press Enter
4. Grant camera permissions when asked

---

## 🚨 Specific Error Solutions

### Error: "Can't reach this page" / "Site can't be reached"

**Check:**
1. ✅ Server running? (see "Server running on port 5000")
2. ✅ Correct URL? `http://192.168.1.252:5000` (note port 5000)
3. ✅ Same WiFi network?
4. ✅ Firewall configured?

**Try:**
```bash
# Restart server
Ctrl+C (to stop)
npm start
```

### Error: "Connection refused"

**Cause:** Firewall blocking port 5000

**Solution:** Configure Windows Firewall (see Step 4 above)

### Error: "This site can't provide a secure connection"

**Cause:** Browser trying HTTPS instead of HTTP

**Solution:** Make sure URL starts with `http://` not `https://`

### Error: "ERR_CONNECTION_TIMED_OUT"

**Causes:**
1. Different WiFi networks
2. VPN active on computer or mobile
3. Corporate/school network blocking

**Solutions:**
- Connect both to same WiFi
- Disable VPN
- Try mobile hotspot instead

---

## 🔧 Advanced Troubleshooting

### Method 1: Test with Computer's Browser
1. On your computer, open: `http://192.168.1.252:5000`
2. If this works, firewall is OK
3. If this fails, firewall is blocking

### Method 2: Verify IP Address
```bash
ipconfig
# Look for "IPv4 Address"
# Should be: 192.168.1.252
```

If IP changed, update URL to new IP.

### Method 3: Use Different Port
Edit `server.js` to use port 3000:
```javascript
const PORT = process.env.PORT || 3000;
```
Then access: `http://192.168.1.252:3000`

### Method 4: Use ngrok (Bypass Network Issues)
```bash
# Install ngrok from https://ngrok.com
npx ngrok http 5000

# Will give you URL like: https://abc123.ngrok.io
# Use this URL on mobile - works from anywhere!
```

---

## ✅ Success Checklist

When everything works correctly, you should see:

**On Computer Terminal:**
```
Server running on port 5000
```

**On Mobile Browser:**
- Yollr app loads
- Camera permission popup appears
- UI displays correctly

---

## 📞 Quick Reference

**Correct URL:** `http://192.168.1.252:5000`
**Server Command:** `npm start` or double-click `START_MOBILE_TEST.bat`
**Server Running:** Should see "Server running on port 5000"
**Network:** Same WiFi on both devices
**Firewall:** Allow Node.js or port 5000

---

## 🎯 Most Common Issue: PORT NUMBER

**Double-check you're using:**
```
5000 (FIVE THOUSAND - four zeros)
NOT
500 (FIVE HUNDRED - two zeros)
```

The correct URL is: **http://192.168.1.252:5000**

---

**Still not working?** Try ngrok method or create a mobile hotspot and connect both devices to it.
