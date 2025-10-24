# 📱 Yollr - Social Media App

BeReal-style social app with polls and dual-camera photo sharing.

---

## 🚀 Quick Start

### **Just Testing UI? (No Camera)**
```bash
npm start
```
Then open on mobile: `http://192.168.1.252:5000`

### **Testing with Camera?**
Double-click: **`START_WITH_CAMERA.bat`**

Or manually:
```bash
npm start                # Terminal 1
npx ngrok http 5000      # Terminal 2
```
Use the `https://` URL on mobile.

---

## ✨ What's New

- ✅ **2x2 Grid Layout** - Names in compact square grid
- ✅ **Auto-Advance** - No "Next" button needed
- ✅ **Mobile-Responsive Camera** - Fits all screens perfectly
- ✅ **Better Errors** - Clear camera permission messages

---

## 📚 Documentation

| Guide | Purpose |
|-------|---------|
| [QUICK_START_CAMERA.md](QUICK_START_CAMERA.md) | Enable camera in 2 steps |
| [UPDATES_SUMMARY.md](UPDATES_SUMMARY.md) | What changed & why |
| [CAMERA_SETUP_GUIDE.md](CAMERA_SETUP_GUIDE.md) | Complete camera setup (4 options) |
| [MOBILE_TESTING_GUIDE.md](MOBILE_TESTING_GUIDE.md) | Full testing checklist |
| [TROUBLESHOOTING.md](TROUBLESHOOTING.md) | Connection issues |

---

## 🎯 Features

- **Anonymous Polls** - 10 questions about your friends
- **Dual Camera** - BeReal-style simultaneous front/back photos
- **Flames System** - See who's talking about you
- **Social Feed** - Share moments with friends

---

## ⚙️ Tech Stack

- **Frontend:** Vanilla HTML/CSS/JavaScript
- **Backend:** Node.js + Express
- **Database:** MongoDB (optional)
- **Camera:** WebRTC getUserMedia API

---

## 📱 Browser Support

| Browser | HTTP | HTTPS (Camera) |
|---------|------|----------------|
| Chrome Mobile | ✅ | ✅ |
| Safari iOS | ✅ | ✅ |
| Firefox Mobile | ✅ | ✅ |
| Samsung Internet | ✅ | ✅ |

**Note:** Camera requires HTTPS on mobile browsers.

---

## 🔧 Development

### Project Structure
```
Campus1014/
├── yolr_app.html           # Main app
├── server.js               # Express server
├── package.json            # Dependencies
├── models/                 # Database models
│   ├── User.js
│   └── Post.js
├── routes/                 # API routes
│   ├── users.js
│   └── posts.js
└── docs/                   # Documentation
```

### Scripts
```bash
npm start              # Start server
npm run dev            # Start with nodemon
```

### Batch Files
- `START_MOBILE_TEST.bat` - HTTP server
- `START_WITH_CAMERA.bat` - HTTPS via ngrok

---

## 🐛 Troubleshooting

### Can't Access on Mobile
1. Check same WiFi network
2. Verify correct port (5000, not 500)
3. See [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

### Camera Not Working
1. Make sure using HTTPS
2. Grant camera permissions
3. See [CAMERA_SETUP_GUIDE.md](CAMERA_SETUP_GUIDE.md)

---

## 📸 Camera Requirements

**Why HTTPS?**
Modern browsers require secure connections for camera access (security/privacy).

**Solutions:**
1. **ngrok** (easiest) - `npx ngrok http 5000`
2. **localtunnel** (free) - `npx localtunnel --port 5000`
3. **Self-signed cert** (advanced) - See camera guide
4. **Chrome DevTools** (USB debugging) - See camera guide

---

## 🎨 UI Flow

```
Landing Page
    ↓
Poll Questions (1-10)
    ↓ (auto-advance)
Results/Flames
    ↓
Camera Screen
    ↓
Photo Sharing
    ↓
Social Feed
```

---

## 💻 System Requirements

- **Node.js:** v14+ (tested on v22.17.0)
- **npm:** v6+ (tested on 10.9.2)
- **Browsers:** Chrome, Safari, Firefox (mobile & desktop)
- **Network:** Same WiFi for HTTP, any for HTTPS (ngrok)

---

## 📦 Dependencies

```json
{
  "express": "^4.21.2",
  "mongoose": "^7.5.0",
  "cors": "^2.8.5",
  "dotenv": "^16.6.1",
  "bcryptjs": "^2.4.3",
  "jsonwebtoken": "^9.0.1",
  "multer": "^1.4.5-lts.1"
}
```

---

## 🚀 Deployment

For production (automatic HTTPS):
- **Vercel:** Free, automatic HTTPS
- **Netlify:** Free, automatic HTTPS
- **Heroku:** Free tier, automatic HTTPS
- **Railway:** Easy deploy, automatic HTTPS

See hosting provider docs for deployment.

---

## 🤝 Contributing

This is a prototype/MVP. Feel free to:
- Report bugs
- Suggest features
- Improve documentation
- Submit pull requests

---

## 📄 License

ISC

---

## 📞 Support

- **Quick Start:** [QUICK_START_CAMERA.md](QUICK_START_CAMERA.md)
- **Full Updates:** [UPDATES_SUMMARY.md](UPDATES_SUMMARY.md)
- **Troubleshooting:** [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
- **Camera Setup:** [CAMERA_SETUP_GUIDE.md](CAMERA_SETUP_GUIDE.md)

---

## ✅ Testing Checklist

### HTTP Testing (UI Only)
- [ ] Run `npm start`
- [ ] Open `http://192.168.1.252:5000` on mobile
- [ ] Test poll grid layout
- [ ] Test auto-advance feature
- [ ] Verify responsive design

### HTTPS Testing (Full App)
- [ ] Run `START_WITH_CAMERA.bat`
- [ ] Copy HTTPS URL from ngrok
- [ ] Open on mobile browser
- [ ] Complete poll questions
- [ ] Grant camera permissions
- [ ] Test photo capture
- [ ] Verify both cameras work

---

**Ready to test?**

- **UI only:** `npm start` → `http://192.168.1.252:5000`
- **With camera:** Double-click `START_WITH_CAMERA.bat`

🎉 Enjoy Yollr!
