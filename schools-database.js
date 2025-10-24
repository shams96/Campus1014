// Geo-Fenced School Database
// Pre-populated high schools and universities with GPS coordinates

const SCHOOLS_DATABASE = [
    // New York City Area
    {
        id: "nyc_stuyvesant",
        name: "Stuyvesant High School",
        type: "high_school",
        location: { lat: 40.7144, lng: -74.0133, city: "New York", state: "NY" },
        grades: ["9", "10", "11", "12"],
        radius: 800 // meters
    },
    {
        id: "nyc_bronx_science",
        name: "Bronx High School of Science",
        type: "high_school",
        location: { lat: 40.8789, lng: -73.8939, city: "Bronx", state: "NY" },
        grades: ["9", "10", "11", "12"],
        radius: 800
    },
    {
        id: "nyc_brooklyn_tech",
        name: "Brooklyn Technical High School",
        type: "high_school",
        location: { lat: 40.6884, lng: -73.9671, city: "Brooklyn", state: "NY" },
        grades: ["9", "10", "11", "12"],
        radius: 800
    },

    // Los Angeles Area
    {
        id: "la_beverly",
        name: "Beverly Hills High School",
        type: "high_school",
        location: { lat: 34.0736, lng: -118.4004, city: "Beverly Hills", state: "CA" },
        grades: ["9", "10", "11", "12"],
        radius: 800
    },
    {
        id: "la_hollywood",
        name: "Hollywood High School",
        type: "high_school",
        location: { lat: 34.0989, lng: -118.3408, city: "Los Angeles", state: "CA" },
        grades: ["9", "10", "11", "12"],
        radius: 800
    },

    // San Francisco Bay Area
    {
        id: "sf_lowell",
        name: "Lowell High School",
        type: "high_school",
        location: { lat: 37.7099, lng: -122.4774, city: "San Francisco", state: "CA" },
        grades: ["9", "10", "11", "12"],
        radius: 800
    },
    {
        id: "sf_palo_alto",
        name: "Palo Alto High School",
        type: "high_school",
        location: { lat: 37.4389, lng: -122.1589, city: "Palo Alto", state: "CA" },
        grades: ["9", "10", "11", "12"],
        radius: 800
    },

    // Boston Area
    {
        id: "boston_latin",
        name: "Boston Latin School",
        type: "high_school",
        location: { lat: 42.3357, lng: -71.0774, city: "Boston", state: "MA" },
        grades: ["9", "10", "11", "12"],
        radius: 800
    },

    // Chicago Area
    {
        id: "chicago_whitney_young",
        name: "Whitney M. Young Magnet High School",
        type: "high_school",
        location: { lat: 41.8736, lng: -87.6514, city: "Chicago", state: "IL" },
        grades: ["9", "10", "11", "12"],
        radius: 800
    },

    // Universities
    {
        id: "nyu",
        name: "New York University",
        type: "university",
        location: { lat: 40.7295, lng: -73.9965, city: "New York", state: "NY" },
        grades: ["college-1", "college-2", "college-3", "college-4"],
        radius: 1500
    },
    {
        id: "ucla",
        name: "UCLA",
        type: "university",
        location: { lat: 34.0689, lng: -118.4452, city: "Los Angeles", state: "CA" },
        grades: ["college-1", "college-2", "college-3", "college-4"],
        radius: 1500
    },
    {
        id: "usc",
        name: "USC",
        type: "university",
        location: { lat: 34.0224, lng: -118.2851, city: "Los Angeles", state: "CA" },
        grades: ["college-1", "college-2", "college-3", "college-4"],
        radius: 1500
    },
    {
        id: "stanford",
        name: "Stanford University",
        type: "university",
        location: { lat: 37.4275, lng: -122.1697, city: "Stanford", state: "CA" },
        grades: ["college-1", "college-2", "college-3", "college-4"],
        radius: 1500
    },
    {
        id: "harvard",
        name: "Harvard University",
        type: "university",
        location: { lat: 42.3770, lng: -71.1167, city: "Cambridge", state: "MA" },
        grades: ["college-1", "college-2", "college-3", "college-4"],
        radius: 1500
    },
    {
        id: "mit",
        name: "MIT",
        type: "university",
        location: { lat: 42.3601, lng: -71.0942, city: "Cambridge", state: "MA" },
        grades: ["college-1", "college-2", "college-3", "college-4"],
        radius: 1500
    },
    {
        id: "uchicago",
        name: "University of Chicago",
        type: "university",
        location: { lat: 41.7886, lng: -87.5987, city: "Chicago", state: "IL" },
        grades: ["college-1", "college-2", "college-3", "college-4"],
        radius: 1500
    }
];

// Haversine formula to calculate distance between two coordinates
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;

    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;

    return distance; // in kilometers
}

// Find schools within radius of user's location
function findSchoolsNearLocation(userLat, userLng, maxResults = 5) {
    const schoolsWithDistance = SCHOOLS_DATABASE.map(school => {
        const distance = calculateDistance(
            userLat,
            userLng,
            school.location.lat,
            school.location.lng
        );

        return {
            ...school,
            distance: Math.round(distance * 0.621371 * 10) / 10, // Convert km to miles, 1 decimal
            distanceKm: Math.round(distance * 10) / 10
        };
    });

    // Sort by distance and return closest schools
    return schoolsWithDistance
        .sort((a, b) => a.distanceKm - b.distanceKm)
        .slice(0, maxResults);
}

// Load all schools (fallback if geolocation fails)
function loadAllSchools() {
    const schoolSelect = document.getElementById('school-select');
    schoolSelect.innerHTML = '<option value="">Select your school...</option>';

    // Group by state
    const schoolsByState = {};
    SCHOOLS_DATABASE.forEach(school => {
        const state = school.location.state;
        if (!schoolsByState[state]) {
            schoolsByState[state] = [];
        }
        schoolsByState[state].push(school);
    });

    // Add grouped options
    Object.keys(schoolsByState).sort().forEach(state => {
        const optgroup = document.createElement('optgroup');
        optgroup.label = state;

        schoolsByState[state].forEach(school => {
            const option = document.createElement('option');
            option.value = school.id;
            option.textContent = `${school.name} - ${school.location.city}`;
            optgroup.appendChild(option);
        });

        schoolSelect.appendChild(optgroup);
    });
}

// Get school details by ID
function getSchoolById(schoolId) {
    return SCHOOLS_DATABASE.find(school => school.id === schoolId);
}

console.log('🏫 Schools database loaded:', SCHOOLS_DATABASE.length, 'schools');
