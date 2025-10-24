// Firebase Configuration and Authentication
const firebaseConfig = {
    apiKey: "AIzaSyCql84vPs8_K2TEURtdiTVFwnZKKLHeSzM",
    authDomain: "campuscheers.firebaseapp.com",
    projectId: "campuscheers",
    storageBucket: "campuscheers.firebasestorage.app",
    messagingSenderId: "129118297129",
    appId: "1:129118297129:web:261b085bdfce4338595038"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// Configure reCAPTCHA for phone auth
window.recaptchaVerifier = null;
window.confirmationResult = null;

// Initialize reCAPTCHA (invisible for better UX)
function initRecaptcha() {
    if (!window.recaptchaVerifier) {
        window.recaptchaVerifier = new firebase.auth.RecaptchaVerifier('recaptcha-container', {
            'size': 'invisible',
            'callback': (response) => {
                console.log('reCAPTCHA solved');
            },
            'expired-callback': () => {
                console.log('reCAPTCHA expired');
                window.recaptchaVerifier.render().then(widgetId => {
                    grecaptcha.reset(widgetId);
                });
            }
        });
    }
}

// Format phone number for display
function formatPhoneDisplay(phone) {
    const cleaned = phone.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
        return `(${match[1]}) ${match[2]}-${match[3]}`;
    }
    return phone;
}

// Format phone number input as user types
function formatPhoneInput(input) {
    const cleaned = input.value.replace(/\D/g, '');
    let formatted = '';

    if (cleaned.length > 0) {
        formatted = '(' + cleaned.substring(0, 3);
    }
    if (cleaned.length >= 4) {
        formatted += ') ' + cleaned.substring(3, 6);
    }
    if (cleaned.length >= 7) {
        formatted += '-' + cleaned.substring(6, 10);
    }

    input.value = formatted;
}

// Auto-focus next OTP digit
function setupOTPInputs() {
    const inputs = document.querySelectorAll('.otp-digit');
    inputs.forEach((input, index) => {
        input.addEventListener('input', (e) => {
            if (e.target.value.length === 1 && index < inputs.length - 1) {
                inputs[index + 1].focus();
            }
        });

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !e.target.value && index > 0) {
                inputs[index - 1].focus();
            }
        });

        // Only allow numbers
        input.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/[^0-9]/g, '');
        });
    });

    // Auto-submit when all 6 digits entered
    inputs[5].addEventListener('input', () => {
        const code = Array.from(inputs).map(input => input.value).join('');
        if (code.length === 6) {
            setTimeout(() => {
                document.getElementById('otp-form').dispatchEvent(new Event('submit'));
            }, 300);
        }
    });
}

// Send OTP to phone number (MVP: Skip SMS, go straight to OTP entry)
async function sendOTP(event) {
    event.preventDefault();

    const phoneInput = document.getElementById('phone-number');
    const sendBtn = document.getElementById('send-code-btn');
    const phoneNumber = '+1' + phoneInput.value.replace(/\D/g, '');

    // Validate phone number
    if (phoneNumber.length !== 12) {
        showToast('❌ Please enter a valid phone number');
        return;
    }

    try {
        sendBtn.disabled = true;
        sendBtn.innerHTML = '<span class="loading-spinner"></span> Continuing...';

        // MVP: Skip actual SMS sending, just store phone and proceed
        console.log('MVP Mode: Skipping SMS, proceeding to manual code entry');

        // Store phone number for display
        localStorage.setItem('yollr_phone', phoneNumber);
        document.getElementById('phone-display').textContent = formatPhoneDisplay(phoneInput.value);

        // Switch to OTP screen
        setTimeout(() => {
            document.getElementById('phone-auth-screen').classList.add('hidden');
            document.getElementById('otp-verify-screen').classList.remove('hidden');

            // Setup OTP inputs and focus first digit
            setupOTPInputs();
            document.getElementById('otp-1').focus();

            showToast('📱 Enter any 6 digits to continue (MVP mode)');
        }, 500);

    } catch (error) {
        console.error('Error:', error);
        sendBtn.disabled = false;
        sendBtn.textContent = 'Continue';
        showToast('❌ Please try again.');
    }
}

// Verify OTP code (MVP: Accept any 6 digits)
async function verifyOTP(event) {
    event.preventDefault();

    const inputs = document.querySelectorAll('.otp-digit');
    const code = Array.from(inputs).map(input => input.value).join('');
    const verifyBtn = document.getElementById('verify-btn');

    if (code.length !== 6) {
        showToast('❌ Please enter 6 digits');
        return;
    }

    try {
        verifyBtn.disabled = true;
        verifyBtn.innerHTML = '<span class="loading-spinner"></span> Verifying...';

        // MVP: Accept any 6 digits, generate user ID
        console.log('MVP Mode: Accepting code:', code);

        const userId = 'user_' + Date.now(); // Generate simple user ID

        // Store user data
        localStorage.setItem('yollr_user_id', userId);
        localStorage.setItem('yollr_phone_verified', 'true');

        showToast('✅ Verified!');

        // Move to school selection
        setTimeout(() => {
            document.getElementById('otp-verify-screen').classList.add('hidden');
            document.getElementById('school-select-screen').classList.remove('hidden');
            loadAllSchools(); // Skip GPS, show all schools
        }, 500);

    } catch (error) {
        console.error('Error verifying code:', error);
        verifyBtn.disabled = false;
        verifyBtn.textContent = 'Verify';
        showToast('❌ Please try again.');
    }
}

// Resend OTP (MVP: Just clear inputs)
async function resendOTP() {
    // MVP: Just clear the inputs and show message
    showToast('📱 Enter any 6 digits (MVP mode)');

    // Clear and focus first input
    document.querySelectorAll('.otp-digit').forEach(input => input.value = '');
    document.getElementById('otp-1').focus();
}

// Change phone number
function changePhoneNumber() {
    document.getElementById('otp-verify-screen').classList.add('hidden');
    document.getElementById('phone-auth-screen').classList.remove('hidden');
    document.getElementById('phone-number').value = '';
    document.getElementById('phone-number').focus();
}

// Resend timer
function startResendTimer() {
    let seconds = 60;
    const timerElement = document.getElementById('resend-timer');

    const interval = setInterval(() => {
        seconds--;
        timerElement.textContent = `Resend code in ${seconds}s`;

        if (seconds <= 0) {
            clearInterval(interval);
            timerElement.textContent = '';
        }
    }, 1000);
}

// Toast notification
function showToast(message) {
    // Use existing app toast if available
    if (window.app && typeof window.app.showToast === 'function') {
        window.app.showToast(message);
    } else {
        // Fallback simple toast
        const toast = document.createElement('div');
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(0,0,0,0.9);
            color: white;
            padding: 1rem 2rem;
            border-radius: 12px;
            z-index: 99999;
            font-size: 1rem;
        `;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    }
}

// Detect nearby schools (geo-fencing)
async function detectNearbySchools() {
    const schoolSelect = document.getElementById('school-select');
    schoolSelect.innerHTML = '<option value="">Detecting your location...</option>';

    // Get user's GPS location
    if ('geolocation' in navigator) {
        try {
            const position = await new Promise((resolve, reject) => {
                navigator.geolocation.getCurrentPosition(resolve, reject, {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 0
                });
            });

            const { latitude, longitude } = position.coords;
            console.log('User location:', latitude, longitude);

            // Find nearby schools from database
            const nearbySchools = findSchoolsNearLocation(latitude, longitude);

            if (nearbySchools.length > 0) {
                schoolSelect.innerHTML = '<option value="">Select your school...</option>';
                nearbySchools.forEach(school => {
                    const option = document.createElement('option');
                    option.value = school.id;
                    option.textContent = `${school.name} (${school.distance}mi away)`;
                    schoolSelect.appendChild(option);
                });
            } else {
                schoolSelect.innerHTML = '<option value="">No schools found nearby</option>';
                showToast('⚠️ We couldn\'t find schools near you. Please contact support.');
            }
        } catch (error) {
            console.error('Geolocation error:', error);
            schoolSelect.innerHTML = '<option value="">Location access denied</option>';
            showToast('❌ Please enable location access to continue');

            // Fallback: Show all schools
            setTimeout(() => {
                loadAllSchools();
            }, 2000);
        }
    } else {
        schoolSelect.innerHTML = '<option value="">Geolocation not supported</option>';
        loadAllSchools();
    }
}

// Complete onboarding
function completeOnboarding() {
    const schoolId = document.getElementById('school-select').value;
    const grade = document.getElementById('grade-select').value;

    if (!schoolId) {
        showToast('❌ Please select your school');
        return;
    }

    if (!grade) {
        showToast('❌ Please select your grade');
        return;
    }

    // Save user profile
    localStorage.setItem('yollr_school', schoolId);
    localStorage.setItem('yollr_grade', grade);
    localStorage.setItem('yollr_onboarded', 'true');

    showToast('🎉 Welcome to Yollr!');

    // Hide auth screen and show main app
    setTimeout(() => {
        document.getElementById('school-select-screen').classList.add('hidden');

        // Initialize main app
        if (window.app) {
            window.app.currentScreen = 'landing';
            window.app.navigateTo('landing');
        } else {
            // Fallback to landing screen
            document.getElementById('landing').classList.remove('hidden');
        }
    }, 800);
}

// Auto-format phone input
document.addEventListener('DOMContentLoaded', () => {
    const phoneInput = document.getElementById('phone-number');
    if (phoneInput) {
        phoneInput.addEventListener('input', () => formatPhoneInput(phoneInput));
    }

    // Check if user is already authenticated
    const isOnboarded = localStorage.getItem('yollr_onboarded');
    const isVerified = localStorage.getItem('yollr_phone_verified');

    if (isOnboarded && isVerified) {
        // User already completed onboarding, hide auth screens
        document.getElementById('phone-auth-screen').classList.add('hidden');
        document.getElementById('otp-verify-screen').classList.add('hidden');
        document.getElementById('school-select-screen').classList.add('hidden');
    } else {
        // Show phone auth screen
        document.getElementById('phone-auth-screen').classList.remove('hidden');
    }
});

console.log('🔥 Firebase Authentication initialized');
