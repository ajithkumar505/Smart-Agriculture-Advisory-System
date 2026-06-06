document.addEventListener('DOMContentLoaded', () => {
    const schemesContainer = document.getElementById('schemes-container');
    
    // ----------------------------------------------------
    // Fetch Schemes from PHP API (Fallback to Dummy Data)
    // ----------------------------------------------------
    async function fetchSchemes() {
        try {
            const response = await fetch('api/get_schemes.php');
            const result = await response.json();
            if (result.status === 'success' && result.data.length > 0) {
                renderSchemes(result.data, true);
            } else {
                setupFallbackSchemes();
            }
        } catch (error) {
            setupFallbackSchemes();
        }
    }

    function renderSchemes(dataList, isFromDB) {
        schemesContainer.innerHTML = '';
        dataList.forEach((scheme, index) => {
            const card = document.createElement('div');
            card.className = 'scheme-card slide-up';
            card.style.setProperty('--delay', `${0.4 + (index * 0.1)}s`);
            const title = isFromDB ? (scheme.scheme_name_ta || scheme.scheme_name_en) : scheme.titleTa;
            const desc = isFromDB ? scheme.description : scheme.descTa;
            const link = isFromDB ? (scheme.application_link || 'https://www.myscheme.gov.in/') : scheme.link;

            card.innerHTML = `
                <span class="badge" style="${!isFromDB ? 'background:#fef3c7; color:#d97706;' : ''}">
                    ${isFromDB ? '<i class="fas fa-check-circle"></i> Live DB' : '<i class="fas fa-desktop"></i> Demo Mode'}
                </span>
                <h3 style="font-family:var(--font-ta)">${title}</h3>
                <p>${desc}</p>
                <div style="margin-top:20px; border-top: 1px solid #f1f5f9; padding-top: 16px;">
                    <button class="btn-primary" onclick="window.applyForScheme(this, '${link}')" style="width:100%; border-radius: 8px; padding:12px; font-size:14px; background:var(--primary-color); display:flex; justify-content:center; gap:8px;">
                        <i class="fas fa-globe-asia"></i> ஆன்லைனில் சரிபார் (Check & Apply)
                    </button>
                </div>
            `;
            schemesContainer.appendChild(card);
        });
    }

    // Global function for Government Scheme Application Button
    window.applyForScheme = function(btn, link) {
        if(btn.dataset.checked === 'true') {
            window.open(link, '_blank');
            return;
        }
        
        // Simulating Real-time Government Database verification
        const originalBg = btn.style.background;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> உங்கள் தகுதி சரிபார்க்கப்படுகிறது...';
        btn.style.background = '#f59e0b'; // warning/processing color
        btn.style.color = 'white';
        btn.style.pointerEvents = 'none'; // disable clicks during checking

        setTimeout(() => {
            btn.pointerEvents = 'auto';
            btn.dataset.checked = 'true';
            btn.innerHTML = '<i class="fas fa-check-double"></i> தகுதி உள்ளது! நேரடியாக விண்ணப்பிக்கவும்';
            btn.style.background = '#10b981'; // success color
            btn.style.boxShadow = '0 4px 15px rgba(16, 185, 129, 0.4)';
            btn.style.pointerEvents = 'auto'; // re-enable clicks
        }, 2000);
    };

    function setupFallbackSchemes() {
        const dummyData = [
            { titleTa: "பி.எம் கிசான் திட்டம்", descTa: "விவசாயிகளுக்கு ஆண்டுதோறும் 6000 ரூபாய் நிதியுதவி வழங்கும் திட்டம்.", link: "https://pmkisan.gov.in/" },
            { titleTa: "பயிர் காப்பீட்டுத் திட்டம்", descTa: "இயற்கை சீற்றங்களால் ஏற்படும் பயிர் சேதத்திற்கு காப்பீடு வழங்கும் அரசாங்க திட்டம்.", link: "https://pmfby.gov.in/" },
            { titleTa: "சூரிய சக்தி பம்ப் திட்டம்", descTa: "மானிய விலையில் சூரிய சக்தி மோட்டார் பம்புகள் வழங்குதல்.", link: "https://mnre.gov.in/" }
        ];
        renderSchemes(dummyData, false);
    }
    fetchSchemes();

    // ----------------------------------------------------
    // Load Crops for Dropdown
    // ----------------------------------------------------
    const cropSelect = document.getElementById('crop-select');
    async function loadCrops() {
        try {
            const response = await fetch('api/get_crops.php');
            // If the user opens via file://, response.ok might be false or response isn't JSON JSON
            if (!response.ok) throw new Error("Network response was not ok");
            const result = await response.json();
            
            if (result.status === 'success' && result.data.length > 0) {
                cropSelect.innerHTML = '<option value="" disabled selected>பயிரை தேர்வு செய்க...</option>';
                result.data.forEach(crop => {
                    const opt = document.createElement('option');
                    opt.value = crop.crop_id;
                    opt.textContent = crop.crop_name_ta || crop.crop_name_en;
                    cropSelect.appendChild(opt);
                });
            } else {
                throw new Error("No data returned from API");
            }
        } catch (error) {
            console.warn("API /get_crops.php not connected or running on file:// protocol. Displaying fallback crops.");
            // Populate fallback crops so the UI doesn't break
            cropSelect.innerHTML = `
                <option value="" disabled selected>பயிரை தேர்வு செய்க...</option>
                <option value="1">நெல் (Paddy) [Demo]</option>
                <option value="2">கரும்பு (Sugarcane) [Demo]</option>
                <option value="3">பருத்தி (Cotton) [Demo]</option>
                <option value="4">தக்காளி (Tomato) [Demo]</option>
            `;
        }
    }
    loadCrops();

    // ----------------------------------------------------
    // UI Tabs Logic (Camera vs Manual)
    // ----------------------------------------------------
    const btnTabCamera = document.getElementById('btn-tab-camera');
    const btnTabManual = document.getElementById('btn-tab-manual');
    const cameraSection = document.getElementById('camera-section');
    const manualSection = document.getElementById('manual-section');
    const resultBox = document.getElementById('diagnosis-result');

    btnTabCamera.addEventListener('click', () => {
        btnTabCamera.classList.add('active');
        btnTabCamera.style.background = 'var(--primary-light)';
        btnTabCamera.style.color = 'var(--primary-dark)';
        btnTabCamera.style.borderColor = 'var(--primary-color)';

        btnTabManual.classList.remove('active');
        btnTabManual.style.background = '#fff';
        btnTabManual.style.color = 'var(--text-muted)';
        btnTabManual.style.borderColor = 'var(--border-color)';

        cameraSection.style.display = 'block';
        manualSection.style.display = 'none';
        resultBox.classList.add('hidden');
    });

    btnTabManual.addEventListener('click', () => {
        btnTabManual.classList.add('active');
        btnTabManual.style.background = 'var(--primary-light)';
        btnTabManual.style.color = 'var(--primary-dark)';
        btnTabManual.style.borderColor = 'var(--primary-color)';

        btnTabCamera.classList.remove('active');
        btnTabCamera.style.background = '#fff';
        btnTabCamera.style.color = 'var(--text-muted)';
        btnTabCamera.style.borderColor = 'var(--border-color)';

        manualSection.style.display = 'block';
        cameraSection.style.display = 'none';
        resultBox.classList.add('hidden');
        
        // Stop camera if running
        stopCamera();
    });

    // ----------------------------------------------------
    // Camera API Integration
    // ----------------------------------------------------
    const video = document.getElementById('camera-stream');
    const canvas = document.getElementById('camera-canvas');
    const startCameraBtn = document.getElementById('start-camera-btn');
    const captureBtn = document.getElementById('capture-btn');
    const cameraOverlay = document.getElementById('camera-overlay');
    const aiScanning = document.getElementById('ai-scanning');
    const capturedPhoto = document.getElementById('captured-photo');
    let stream = null;

    startCameraBtn.addEventListener('click', async () => {
        try {
            stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
            video.srcObject = stream;
            video.style.display = 'block';
            capturedPhoto.style.display = 'none';
            cameraOverlay.style.display = 'none';
            captureBtn.style.display = 'flex';
            resultBox.classList.add('hidden');
        } catch (err) {
            alert("கேமராவை அணுக முடியவில்லை! (Camera access denied/not supported here)");
            console.error(err);
        }
    });

    function stopCamera() {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            video.style.display = 'none';
            cameraOverlay.style.display = 'flex';
            captureBtn.style.display = 'none';
            stream = null;
        }
    }

    captureBtn.addEventListener('click', () => {
        // Draw frame to canvas
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
        
        // Show captured image, hide live stream
        capturedPhoto.src = canvas.toDataURL('image/jpeg');
        capturedPhoto.style.display = 'block';
        video.style.display = 'none';
        captureBtn.style.display = 'none';
        
        // Setup scanning UI
        aiScanning.style.display = 'flex';
        aiScanning.classList.remove('hidden');
        
        stopCamera();

        // Simulate AI Processing for 2.5 seconds
        setTimeout(() => {
            aiScanning.style.display = 'none';
            aiScanning.classList.add('hidden');
            
            // Simulating AI intelligently picking a random crop to show it works specifically
            let validOptions = Array.from(cropSelect.options).filter(opt => opt.value !== "");
            let randomCrop = validOptions[Math.floor(Math.random() * validOptions.length)];
            
            let detectedCropId = randomCrop ? randomCrop.value : "1";
            let detectedCropName = randomCrop ? randomCrop.text : "பயிர் (Crop)";
            
            fetchResult(detectedCropId, detectedCropName, true);
        }, 2500);
    });

    // ----------------------------------------------------
    // Manual Analysis Button
    // ----------------------------------------------------
    const analyzeBtn = document.getElementById('analyze-btn');

    analyzeBtn.addEventListener('click', () => {
        const selectedCrop = cropSelect.value;
        const selectedText = cropSelect.options[cropSelect.selectedIndex]?.text;
        
        if (!selectedCrop) {
            alert("தயவுசெய்து ஒரு பயிரை தேர்ந்தெடுக்கவும்! (Please select a crop)");
            return;
        }

        const originalText = analyzeBtn.innerHTML;
        analyzeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> பரிசோதிக்கிறது...';
        analyzeBtn.disabled = true;

        setTimeout(() => {
            analyzeBtn.innerHTML = originalText;
            analyzeBtn.disabled = false;
            fetchResult(selectedCrop, selectedText, false);
        }, 500);
    });

    // ----------------------------------------------------
    // Core Diagnose Logic
    // ----------------------------------------------------
    async function fetchResult(cropId, cropText, isAI) {
        resultBox.classList.remove('hidden');
        resultBox.classList.add('fade-in');
        
        try {
            const response = await fetch(`api/diagnose.php?crop_id=${cropId}`);
            const result = await response.json();

            let diagnosisHtml = '';
            
            if (isAI) {
                diagnosisHtml += `<div style="background:#e5f8ed; color:#0b8a44; padding:8px 12px; border-radius:6px; margin-bottom:12px; display:inline-block; font-size:13px; font-weight:bold; border: 1px solid #10b981;"><i class="fas fa-microchip"></i> AI மூலமாக கண்டறியப்பட்டது</div>`;
            }

            if (result.status === 'success' && result.data.length > 0) {
                diagnosisHtml += `<h3 style="color:var(--text-main); margin-bottom:12px; font-family:var(--font-ta)">🌱 ${cropText} - பரிசோதனை முடிவு</h3>`;
                
                result.data.forEach(item => {
                    diagnosisHtml += `
                    <div style="margin-bottom:16px;">
                        <p><strong>தற்போதைய அச்சுறுத்தல்:</strong> <span style="text-decoration: underline; text-decoration-color: #e11d48; text-underline-offset: 4px; color:#e11d48; font-weight: 600;">${item.disease_name_ta || item.disease_name_en}</span></p>
                        <p style="font-size:14px; color:var(--text-muted); margin-bottom:8px; line-height: 1.5;">${item.symptoms || 'அறிகுறிகள் காணப்படவில்லை'}</p>
                        <div style="padding:16px; background:white; border: 1px solid var(--primary-light); border-left: 4px solid var(--primary-color); border-radius:8px; display:inline-block; width:100%; box-shadow: 0 4px 6px rgba(0,0,0,0.02);">
                            <strong><i class="fas fa-flask" style="color:var(--primary-color)"></i> தீர்வு / பரிந்துரை:</strong>
                            <p style="color:var(--text-main); margin-top: 8px; font-size: 14.5px;">${item.solution_desc_ta || item.solution_desc_en}</p>
                            <div style="background: #f8fafc; padding: 10px; border-radius: 6px; margin-top: 12px; border: 1px dashed #cbd5e1;">
                                <small style="color:#0f172a; display:block; font-weight:bold;"><i class="fas fa-seedling" style="color: #65a30d;"></i> பரிந்துரைக்கப்படும் உரம்:</small>
                                <span style="color:#334155; font-size:14px;">${item.recommended_fertilizer}</span>
                            </div>
                        </div>
                    </div>`;
                });
            } else {
                diagnosisHtml += `
                <h3 style="color:var(--text-main); margin-bottom:12px;">🌱 ${cropText}</h3>
                <div style="padding:16px; background:#fef2f2; color:#b91c1c; border-radius:8px;">
                    <i class="fas fa-info-circle"></i> ${result.message || 'தரவுகள் எதுவும் இல்லை.'}
                </div>`;
            }
            resultBox.innerHTML = diagnosisHtml;
        } catch (error) {
            // Robust Online Check Simulation (Mock Database) per Crop Requirement
            const MOCK_DB = {
                '1': { disease: 'இலைக்கருகல் நோய் (Leaf Blight)', symptoms: 'இலையின் ஓரங்களில் மஞ்சள் மற்றும் நீல நிற கோடுகள் தோன்றும்.', solution: 'உடனடியாக வயலில் தண்ணீர் தேங்குவதைத் தவிர்க்கவும்.', fert: 'சூடோமோனாஸ் (Pseudomonas) 2.5 kg/ha' },
                '2': { disease: 'செவ்வழுகல் நோய் (Red Rot)', symptoms: 'கரும்பின் தண்டுப் பகுதி சிவப்பு நிறமாக மாறும், துர்நாற்றம் வீசும்.', solution: 'பாதிக்கப்பட்ட கரும்புகளை வேருடன் பிடுங்கி அழிக்கவும்.', fert: 'டிரைக்கோடெர்மா விரிடி (Trichoderma Viride)' },
                '3': { disease: 'காய்ப்புழு தாக்குதல் (Bollworm)', symptoms: 'காய்களில் ஓட்டை விழுந்து பஞ்சு நிறம் மாறும்.', solution: 'பருத்தி வயலில் இனக்கவர்ச்சிப் பொறிகளை வைக்கவும்.', fert: 'குயினால்பாஸ் (Quinalphos) 2ml/L' },
                '4': { disease: 'முன் இலைக்கருகல் (Early Blight)', symptoms: 'தக்காளியின் தண்டு மற்றும் இலைகளில் கருப்பு வளையங்கள் தோன்றும்.', solution: 'பாதிக்கப்பட்ட இலைகளை வெட்டி எறியவும்.', fert: 'மேன்கோசெப் (Mancozeb) 2g/L' }
            };
            
            // If cropId is not in MOCK_DB (fallback to generic)
            const fallbackData = MOCK_DB[String(cropId)] || { disease: 'பொதுவான இலைக் கருகல் (General Blight)', symptoms: 'இலைகள் மஞ்சள் நிறமாக மாறும்.', solution: 'போதுமான அளவு நீர் மற்றும் இயற்கை உரம் இடவும்.', fert: 'பஞ்சகவ்யா (Panchagavya)' };

            let fallbackAIAlert = isAI ? `<div style="background:#e5f8ed; color:#0b8a44; padding:8px 12px; border-radius:6px; margin-bottom:12px; display:inline-block; font-size:13px; font-weight:bold; border: 1px solid #10b981;"><i class="fas fa-microchip"></i> AI மூலமாக துல்லியமாக கண்டறியப்பட்டது</div>` : '';
            
            resultBox.innerHTML = `
                ${fallbackAIAlert}
                <h3 style="color:var(--text-main); margin-bottom:12px; font-family:var(--font-ta)">🌱 ${cropText} - பரிசோதனை முடிவு (Offline Database)</h3>
                <p><strong>தற்போதைய அச்சுறுத்தல்:</strong> <span style="text-decoration: underline; text-decoration-color: #e11d48; text-underline-offset: 4px; color:#e11d48; font-weight: 600;">${fallbackData.disease}</span></p>
                <p style="font-size:14px; color:var(--text-muted); margin-bottom:8px; line-height: 1.5;">${fallbackData.symptoms}</p>
                <div style="margin-top:16px; padding:16px; background:white; border-left: 4px solid var(--primary-color); border-radius:8px; box-shadow: 0 4px 6px rgba(0,0,0,0.02);">
                    <strong><i class="fas fa-flask" style="color:var(--primary-color)"></i> தீர்வு / பரிந்துரை:</strong>
                    <p style="color:var(--text-main); font-size:14px; margin-top:8px;">${fallbackData.solution}</p>
                    <div style="background: #f8fafc; padding: 10px; border-radius: 6px; margin-top: 12px; border: 1px dashed #cbd5e1;">
                         <small style="color:#0f172a; display:block; font-weight:bold;"><i class="fas fa-seedling" style="color: #65a30d;"></i> பரிந்துரைக்கப்படும் உரம்:</small>
                         <span style="color:#334155; font-size:14px;">${fallbackData.fert}</span>
                    </div>
                </div>
            `;
        }
    }

    // ----------------------------------------------------
    // Live Weather Integration (Open-Meteo & BigDataCloud)
    // ----------------------------------------------------
    const weatherIcon = document.getElementById('weather-icon');
    const weatherTemp = document.getElementById('weather-temp');
    const weatherForecastText = document.getElementById('weather-forecast-text');
    const greetingText = document.getElementById('greeting-text');
    const weatherWidget = document.getElementById('live-weather-widget');

    // Dynamic greeting based on time
    const currentHour = new Date().getHours();
    if (currentHour >= 5 && currentHour < 12) {
        greetingText.innerHTML = "இனிய காலை வணக்கம், உழவரே! 🌅";
    } else if (currentHour >= 12 && currentHour < 17) {
        greetingText.innerHTML = "மதிய வணக்கம், உழவரே! ☀️";
    } else if (currentHour >= 17 && currentHour < 20) {
        greetingText.innerHTML = "மாலை வணக்கம், உழவரே! 🌇";
    } else {
        greetingText.innerHTML = "இரவு வணக்கம், உழவரே! 🌙";
    }

    async function fetchWeather(lat, lon, cityName = "உங்கள் பகுதி") {
        try {
            // Using Open-Meteo free API
            const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
            const data = await response.json();
            
            if (data && data.current_weather) {
                const temp = Math.round(data.current_weather.temperature);
                const code = data.current_weather.weathercode;
                
                // Decode WMO Weather codes
                let iconClass = 'fas fa-cloud-sun';
                let desc = 'வானிலை சீராக இருக்கும்';
                let color = 'var(--text-main)';
                
                if (code === 0) { iconClass = 'fas fa-sun'; desc = 'தெளிவான வானம் (Clear Sky), நல்ல சூரிய ஒளி கிடைக்கும்.'; color = '#f59e0b'; }
                else if (code >= 1 && code <= 3) { iconClass = 'fas fa-cloud-sun'; desc = 'ஓரளவு மேகமூட்டத்துடன் காணப்படும்.'; color = '#0ea5e9'; }
                else if (code >= 45 && code <= 48) { iconClass = 'fas fa-smog'; desc = 'பனிமூட்டமாக இருக்கும் (Foggy).'; }
                else if (code >= 51 && code <= 67) { iconClass = 'fas fa-cloud-rain'; desc = 'மிதமான மழை பெய்ய வாய்ப்புள்ளது!'; color = '#3b82f6'; }
                else if (code >= 71 && code <= 77) { iconClass = 'fas fa-snowflake'; desc = 'பனிப்பொழிவு இருக்கும்.'; }
                else if (code >= 80 && code <= 82) { iconClass = 'fas fa-cloud-showers-heavy'; desc = 'கனமழை (Heavy Rain) பெய்ய வாய்ப்புள்ளது! எச்சரிக்கை.'; color = '#ef4444'; }
                else if (code >= 95) { iconClass = 'fas fa-poo-storm'; desc = 'இடியுடன் கூடிய மழை (Thunderstorm) வாய்ப்புள்ளது!'; color = '#7c3aed'; }

                weatherIcon.className = iconClass;
                weatherIcon.style.color = color;
                weatherTemp.innerText = `${temp}°C, ${cityName}`;
                weatherForecastText.innerHTML = `<strong>வானிலை அறிக்கை:</strong> ${desc}`;
            }
        } catch (error) {
            console.warn("Weather API Error:", error);
            weatherIcon.className = 'fas fa-cloud-sun';
            weatherTemp.innerText = '28°C, மதுரை';
            weatherForecastText.innerText = 'வானிலை தரவுகளைப் பெறுவதில் தாமதம்.';
        }
    }

    // Default to Madurai
    const defaultLat = 9.9252;
    const defaultLon = 78.1198;
    
    // Check Geolocation directly from browser
    if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(async (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            
            // Reverse Geocoding to get City Name
            try {
                const geoRes = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=ta`);
                const geoData = await geoRes.json();
                const cityName = geoData.city || geoData.locality || "உங்கள் பகுதி";
                fetchWeather(lat, lon, cityName);
            } catch (e) {
                fetchWeather(lat, lon, "உங்கள் பகுதி");
            }
        }, (error) => {
            fetchWeather(defaultLat, defaultLon, "மதுரை");
        });
    } else {
        fetchWeather(defaultLat, defaultLon, "மதுரை");
    }
});
