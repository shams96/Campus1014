# ✅ MVP Update: 4 Questions Per Round (GAS App Model)

## 🔄 Changes Made:

### **Reduced Polls from 10 → 4 Questions**

**File**: `yolr_app.html` (lines 2436-2456)

**Before**: 10 questions per round
**After**: 4 questions per round (GAS app standard)

---

## 📊 New Poll Questions:

1. **"Who has the best smile?"**
2. **"Who's most likely to brighten your day?"**
3. **"Who's your biggest crush?"**
4. **"Who would you want as your study buddy?"**

All positive, compliment-focused questions to prevent cyberbullying.

---

## 🎯 Updated Flow:

```
Landing Screen
    ↓
Question 1 of 4: "Who has the best smile?"
    ↓
Question 2 of 4: "Who's most likely to brighten your day?"
    ↓
Question 3 of 4: "Who's your biggest crush?"
    ↓
Question 4 of 4: "Who would you want as your study buddy?"
    ↓
Results Screen (Your Flames 🔥)
```

---

## ⏱️ Time to Complete:

- **10 questions**: ~3-4 minutes
- **4 questions**: ~60-90 seconds ✅

**Benefits**:
- ✅ Less overwhelming for users
- ✅ Faster engagement loop
- ✅ Encourages hourly returns (not exhausting)
- ✅ Matches GAS app model exactly

---

## 🚀 Test NOW:

### **URL**: http://192.168.1.252:5000/yolr_app.html

### **Complete Flow Test**:

1. **Auth** (if not logged in):
   - Phone: `555-123-4567`
   - Code: `123456`
   - School: Select any
   - Grade: Select any
   - Tap "Let's Go!"

2. **Landing Screen**:
   - Tap "Let's see 👀"

3. **Polls** (4 questions):
   - Answer each question
   - Progress bar shows 25%, 50%, 75%, 100%
   - Takes ~60 seconds

4. **Results**:
   - See your flames 🔥
   - Tap flame → See hint (gender/grade)

---

## 🔄 Reset for Testing:

```javascript
// Browser console:
localStorage.clear()
location.reload()
```

---

## 📈 Progress Tracking:

**Poll Counter**: "Question 1 of 4" → "Question 2 of 4" → "Question 3 of 4" → "Question 4 of 4"

**Progress Bar**: 25% → 50% → 75% → 100%

---

## ✅ What's Working:

- [x] Auth flow (phone → code → school → grade)
- [x] 4 questions per round (GAS model)
- [x] Progress tracking (1 of 4, 2 of 4, etc.)
- [x] Results screen (flames)
- [x] Hint reveals (gender/grade only, no names)
- [x] Session persistence

---

## 🎯 Next Steps:

### **Immediate** (Phase 2):
- [ ] Hourly poll refresh (7:30 AM + 3-11 PM)
- [ ] Cooldown timer ("Next poll in 45 minutes")
- [ ] Skip poll option

### **Soon** (Phase 3):
- [ ] Real classmate data (replace mock names)
- [ ] Gender/grade detection
- [ ] $6.99/week Admirer Mode
- [ ] Shine currency

### **Core Feature** (Phase 4):
- [ ] BeReal moments (daily random time)
- [ ] 2-minute timer
- [ ] Late post flagging

---

**Status**: ✅ READY TO TEST
**Time per round**: ~60-90 seconds (down from 3-4 minutes)
**User experience**: Much better, less overwhelming!
