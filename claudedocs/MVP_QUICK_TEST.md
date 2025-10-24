# 🚀 MVP Quick Test Guide - Simplified Authentication

## ✅ Changes Made (MVP Mode):

### **1. Removed SMS Verification**
- ✅ No real SMS sent
- ✅ Accept any 6 digits as code
- ✅ Instant verification (no waiting)

### **2. Removed GPS Requirement**
- ✅ No Google API key needed
- ✅ All schools shown in dropdown (grouped by state)
- ✅ No location permission required

### **3. Simplified Flow**
```
1. Enter phone number (any 10 digits)
2. Enter any 6 digits as "code"
3. Select school from dropdown
4. Select grade
5. Done! → Main app
```

## 🎯 Test NOW (10 Seconds):

### **Access**: http://192.168.1.252:5000/yolr_app.html

### **Step-by-Step**:

1. **Phone Screen**:
   - Enter: `555-123-4567` (or any 10 digits)
   - Tap "Continue"

2. **Code Screen**:
   - Enter: `123456` (or any 6 digits)
   - Auto-submits when complete

3. **School Screen**:
   - Select school from dropdown (17 schools available)
   - Select grade (9-12 or College)
   - Tap "Let's Go! 🎉"

4. **Result**:
   - Auth screens hide
   - Main Yollr app appears

## 📊 Schools Available:

**New York**:
- Stuyvesant High School
- Bronx High School of Science
- Brooklyn Technical High School
- New York University

**California**:
- Beverly Hills High School
- Hollywood High School
- Lowell High School
- Palo Alto High School
- UCLA
- USC
- Stanford University

**Massachusetts**:
- Boston Latin School
- Harvard University
- MIT

**Illinois**:
- Whitney M. Young Magnet High School
- University of Chicago

## 🔄 Reset for Testing:

```javascript
// Browser console:
localStorage.clear()
// Refresh page
```

## ✅ What Works:

- [x] Phone input with auto-formatting
- [x] Any 6 digits accepted as code
- [x] Auto-advancing between digit inputs
- [x] Auto-submit when 6 digits entered
- [x] School dropdown (all 17 schools)
- [x] Grade selection
- [x] Session persistence (returning users skip auth)
- [x] Smooth animations
- [x] Mobile-responsive

## ❌ What's Bypassed (For MVP):

- [ ] Real SMS sending (Firebase quota issues)
- [ ] Code verification (accepts any 6 digits)
- [ ] GPS location detection (requires Google API key)
- [ ] Nearby school filtering (shows all schools)

## 🎉 Total Time: ~10 Seconds

Much faster than 30-second target!

## 🐛 Troubleshooting:

**Issue**: Auth screens don't show
**Fix**:
```javascript
localStorage.clear()
location.reload()
```

**Issue**: School dropdown empty
**Fix**: Check browser console for JavaScript errors

**Issue**: Can't submit code
**Fix**: Make sure all 6 digits are entered (numbers only)

## 📱 Next Steps:

Once you confirm this works, we can add:
1. Contact Picker API (friend matching)
2. Voting loop (7:30 AM + 3-11 PM)
3. Flames system (gender/grade reveals)
4. BeReal moments (core feature)

---

**Status**: ✅ READY TO TEST
**Time to complete onboarding**: ~10 seconds
**No external dependencies**: Works without Firebase SMS or Google API
