# Yollr Two-Cycle System - Complete Design

## 🎯 Vision: Two Separate Daily Cycles

### **Cycle 1: Anonymous Voting (Morning)**
- **Time:** Fixed daily time (e.g., 10:00 AM)
- **Duration:** 24 hours to complete
- **Feature:** Anonymous polls/voting
- **Privacy:** FULLY ANONYMOUS - no photos, no identity reveals

### **Cycle 2: BeReal Moments (Random Afternoon/Evening)**
- **Time:** Random daily notification (12 PM - 11 PM)
- **Duration:** 2-minute timer
- **Feature:** Photo moments with selfie
- **Privacy:** WITH selfie, but NOT CONNECTED to voting

**KEY:** These are completely separate - voting never reveals identity, moments are optional sharing

---

## 📊 BeReal Research Findings

### **Exact Mechanics:**

1. **Random Notification:**
   - Sent once daily at random time
   - Window: 9 AM - 11:59 PM (87% come 12 PM - 11 PM)
   - Same time for all users in time zone
   - Completely unpredictable

2. **2-Minute Timer:**
   - Starts when you open notification
   - Can take photo anytime within 2 minutes
   - After 2 minutes = marked "LATE"
   - Timer does NOT reset for retakes

3. **Retakes:**
   - Unlimited retakes WITHIN the 2-minute window
   - Retake count visible to friends (transparency)
   - After 2 minutes, can still post but marked late

4. **Late Posts:**
   - Can post after 2 minutes
   - Marked "Posted X hours late"
   - Friends see late notification
   - Against app spirit but allowed

5. **Camera:**
   - Front + back cameras simultaneously
   - Both photos required
   - No filters/editing

---

## 🔄 Yollr Two-Cycle Implementation

### **Cycle 1: Anonymous Voting** ⚖️

**Timing:**
```
Daily at 10:00 AM (consistent time)
- Notification: "🔥 Time to Vote!"
- Duration: 24 hours to complete
- Next day: New polls at 10:00 AM
```

**Flow:**
```
1. Receive notification at 10:00 AM
2. Open app
3. Answer 10 poll questions (anonymous)
4. Submit votes
5. Wait for results/flames
```

**Privacy:**
- ✅ Votes are ALWAYS anonymous
- ✅ Never see who voted for you by name
- ✅ Only see HINTS (not names)
- ✅ No connection to photos
- ✅ No way to identify voters

**Reveals (Premium):**
```
Free: 2 hint reveals per day
Trial: Unlimited hints for 3 days
Premium: Unlimited hints forever

IMPORTANT: Always show HINTS only, NEVER names!
Example: "💡 Sits behind you in Bio class"
NOT: "💡 Emma S. voted for you"
```

---

### **Cycle 2: BeReal Moments** 📸

**Timing:**
```
Random daily notification (12 PM - 11 PM)
- Notification: "⚠️ Time to be YOLLR! ⚠️"
- Timer: 2 minutes to capture
- Late window: Unlimited but flagged
```

**Flow:**
```
1. Receive random notification (e.g., 3:47 PM)
2. Open app → 2-minute timer starts
3. Take back camera photo
4. Take front camera (selfie) photo
5. Add emoji + caption
6. Post within 2 minutes = ✅ ON TIME
7. Post after 2 minutes = ⚠️ LATE (flagged)
```

**Timer Rules:**
```
✅ Unlimited retakes WITHIN 2 minutes
✅ Timer visible at all times
✅ Retake count shown to friends (transparency)
❌ Timer does NOT reset when retaking
❌ No more retakes after posting
⚠️ Can post late but marked as such
```

**Privacy:**
- ✅ Moments WITH selfie
- ✅ NOT connected to voting
- ✅ Can see who posted moment
- ✅ Optional - don't have to post
- ❌ Moments never reveal voting behavior

---

## 🔐 Complete Anonymity Architecture

### **Separation of Concerns:**

**Voting System (Anonymous):**
```javascript
{
    pollId: "poll_123",
    voterId: "anonymous_hash_xyz", // NO USER ID
    selectedOption: "Emma S.",
    timestamp: "2024-10-18T10:15:00Z"
}
```
- ❌ Never store user identity with votes
- ❌ Never connect votes to moments
- ✅ Only store anonymous hashes
- ✅ Only reveal hints (not names)

**Moments System (With Identity):**
```javascript
{
    momentId: "moment_456",
    userId: "user_789",           // HAS USER ID
    mainPhoto: "...",
    selfiePhoto: "...",
    caption: "Study session!",
    timestamp: "2024-10-18T15:47:00Z",
    postedLate: false,
    retakeCount: 2
}
```
- ✅ Store user ID for moments
- ✅ Show who posted
- ❌ Never connect to voting data

**No Cross-Contamination:**
```
Voting DB ←→ NO CONNECTION ←→ Moments DB

User can:
- Vote anonymously
- Post moments with face
- No way to connect the two
```

---

## 📅 Daily Schedule Example

**10:00 AM - Voting Time:**
```
Notification: "🔥 Time to Vote!"
→ Open app
→ Answer 10 poll questions
→ Submit (anonymous)
→ See flames throughout the day
```

**3:47 PM - Random BeReal Moment:**
```
Notification: "⚠️ Time to be YOLLR! ⚠️"
→ Open app (timer starts: 2:00)
→ Take back camera photo (1:45 left)
→ Take selfie (1:30 left)
→ Add caption + emoji (1:00 left)
→ Post! ✅ ON TIME
```

**Throughout Day:**
```
- View your flames (from votes)
- Use reveals (hints only, 2 free/day)
- Browse moments feed (see friends' posts)
- React to moments (emoji reactions)
```

**Next Day:**
```
10:00 AM - New voting cycle
Random PM time - New BeReal moment
```

---

## 🎨 BeReal Moment Implementation Details

### **Notification System:**

**Random Time Selection:**
```javascript
function getRandomBeRealTime() {
    // Random time between 12 PM - 11 PM
    const minHour = 12;  // 12 PM
    const maxHour = 23;  // 11 PM

    const randomHour = Math.floor(Math.random() * (maxHour - minHour + 1)) + minHour;
    const randomMinute = Math.floor(Math.random() * 60);

    // Create time for today
    const today = new Date();
    today.setHours(randomHour, randomMinute, 0, 0);

    return today;
}

// Store for tomorrow
localStorage.setItem('yollr_next_bereal_time', nextTime.toISOString());
```

**Daily Schedule:**
```javascript
// Each day at midnight, generate next BeReal time
function scheduleNextBeReal() {
    const nextTime = getRandomBeRealTime();
    localStorage.setItem('yollr_next_bereal_time', nextTime.toISOString());

    // In production, use Push Notifications API
    // For prototype, check on app open
}
```

---

### **2-Minute Timer:**

**Timer Display:**
```javascript
class BeRealTimer {
    constructor() {
        this.startTime = Date.now();
        this.duration = 2 * 60 * 1000; // 2 minutes in ms
        this.retakeCount = 0;
    }

    getTimeRemaining() {
        const elapsed = Date.now() - this.startTime;
        const remaining = Math.max(0, this.duration - elapsed);

        const minutes = Math.floor(remaining / 60000);
        const seconds = Math.floor((remaining % 60000) / 1000);

        return { minutes, seconds, expired: remaining === 0 };
    }

    isLate() {
        return Date.now() > this.startTime + this.duration;
    }
}
```

**Visual Timer:**
```html
<div class="bereal-timer">
    <div class="timer-circle">
        <span id="timer-text">1:45</span>
    </div>
    <div class="timer-warning" id="timer-warning" style="display:none">
        ⚠️ TIME'S UP - Posting Late
    </div>
</div>
```

---

### **Retake System:**

**Retake Flow:**
```javascript
function retakePhoto() {
    if (!this.posted) {
        this.retakeCount++;

        // Clear captured photos
        this.capturedMainPhoto = null;
        this.capturedSelfiePhoto = null;

        // Restart camera (timer keeps running!)
        this.restartCamera();

        // Show retake count
        this.updateRetakeDisplay();
    }
}

function updateRetakeDisplay() {
    const retakeEl = document.getElementById('retake-count');
    if (this.retakeCount > 0) {
        retakeEl.textContent = `${this.retakeCount} retake${this.retakeCount > 1 ? 's' : ''}`;
        retakeEl.style.display = 'block';
    }
}
```

**Retake Transparency:**
```javascript
// Save with moment
const momentData = {
    mainPhoto: this.capturedMainPhoto,
    selfiePhoto: this.capturedSelfiePhoto,
    caption: caption,
    timestamp: new Date().toISOString(),
    postedLate: this.timer.isLate(),
    retakeCount: this.retakeCount,  // Visible to friends!
    lateBy: this.getLateMinutes()
};
```

---

### **Late Posting:**

**Late Badge:**
```html
<div class="moment-card">
    <img src="photo.jpg" />

    <!-- Late indicator if posted late -->
    <div class="late-badge" *ngIf="moment.postedLate">
        ⚠️ Posted 23m late
    </div>

    <!-- Retake count -->
    <div class="retake-badge" *ngIf="moment.retakeCount > 0">
        🔄 ${moment.retakeCount} retake${moment.retakeCount > 1 ? 's' : ''}
    </div>
</div>
```

**Calculate Late Time:**
```javascript
function getLateMinutes() {
    if (!this.timer.isLate()) return 0;

    const lateMs = Date.now() - (this.timer.startTime + this.timer.duration);
    return Math.floor(lateMs / 60000); // Minutes late
}
```

---

## 🔒 Privacy & Anonymity Rules

### **What Users CAN'T Do:**

❌ See who voted for them (by name)
❌ Connect votes to moment posts
❌ Identify voters from photos
❌ See voting patterns by person
❌ Link voting behavior to identity

### **What Users CAN Do:**

✅ See hints about voters (not names)
✅ Post moments with selfie
✅ See who posted moments
✅ React to moments
✅ View moment feed

### **Hint System (Not Names!):**

**CORRECT Reveal:**
```
"💡 Sits behind you in Bio class"
"💡 On the soccer team with you"
"💡 Your lab partner from Chemistry"
```

**WRONG Reveal (Never show!):**
```
❌ "Emma S. voted for you"
❌ "Jake M. selected you"
❌ "@emma_s thinks you're cool"
```

---

## 📱 User Experience Flow

### **Morning (10:00 AM):**

```
📲 Notification: "🔥 Time to Vote!"

→ Open Yollr app
→ See 10 poll questions
→ Vote for classmates (anonymous)
→ Submit
→ See message: "Thanks! Check back for flames 🔥"
→ Close app
```

### **Afternoon (Random - e.g., 3:47 PM):**

```
📲 Notification: "⚠️ Time to be YOLLR! ⚠️"

→ Open Yollr app
→ Timer starts: 2:00
→ Camera opens (back camera first)
→ Capture back photo (1:45 left)
→ Switch to selfie (1:40 left)
→ Capture selfie (1:35 left)
→ Add caption "Study grind 📚" (1:20 left)
→ Tap emoji 😎 (1:15 left)
→ Review photos (1:00 left)
→ Don't like it? Retake! (0:45 left, retake count: 1)
→ Recapture both (0:30 left)
→ Happy with it! (0:25 left)
→ Post! ✅ ON TIME
→ See in feed with: "Posted on time • 1 retake"
```

### **Late Posting Example:**

```
📲 Notification received at 3:47 PM
→ User busy, doesn't open until 4:15 PM (28 minutes late)

→ Open app
→ See: "⚠️ TIME'S UP - You can still post but it will be marked late"
→ Timer shows: "--:--" (expired)
→ Take photos anyway
→ Post
→ Marked as: "⚠️ Posted 28m late • 0 retakes"
```

---

## 🎯 Implementation Priority

### **Phase 1: Fix Reveals (Hints Only)**
- [ ] Remove name reveals
- [ ] Show only hints
- [ ] Update reveal messaging
- [ ] Test anonymity

### **Phase 2: Separate Voting Cycle**
- [ ] Fixed 10 AM notification
- [ ] 24-hour voting window
- [ ] Anonymous vote storage
- [ ] Flame calculation

### **Phase 3: BeReal Moment Cycle**
- [ ] Random time generation (12 PM - 11 PM)
- [ ] 2-minute countdown timer
- [ ] Late post detection
- [ ] Retake counter

### **Phase 4: Timer & Retakes**
- [ ] Visual timer display
- [ ] Retake functionality (no timer reset)
- [ ] Retake count transparency
- [ ] Late badge display

### **Phase 5: Notifications**
- [ ] Push notification setup
- [ ] Voting reminder (10 AM)
- [ ] Random BeReal notification
- [ ] Late post alerts

---

## 💡 Key Differences from Current System

### **Current System:**
- Single cycle (polls + photos together)
- Names revealed with premium
- No timer on photos
- Unlimited retakes anytime
- No late flagging

### **New Two-Cycle System:**
- **Cycle 1:** Voting only (10 AM daily, anonymous, hints only)
- **Cycle 2:** Moments only (random PM, 2-min timer, with selfie)
- Completely separate
- Full anonymity for voting
- BeReal-style mechanics for moments

---

## 🚀 Expected User Behavior

**Voting Cycle:**
- Quick engagement (5 minutes)
- Done in morning
- Check flames throughout day
- Use reveals (hints only)

**Moment Cycle:**
- Spontaneous reaction to notification
- 2-minute rush (FOMO)
- Authentic capture
- Share real moment
- View friends' moments

**Separation:**
- Vote anonymously (no identity)
- Share moments openly (with face)
- No connection between the two
- Best of both worlds

---

**Ready to implement?** This creates a truly unique app:
- **Anonymous voting** like GAS (privacy-first)
- **BeReal moments** with perfect mechanics (authenticity)
- **Complete separation** (no privacy compromise)
- **FOMO-driven engagement** (two daily cycles)

Should I start implementing Phase 1 (Hints-only reveals)?
