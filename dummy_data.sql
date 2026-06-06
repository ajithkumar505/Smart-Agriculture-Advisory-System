-- Dummy Data for Smart Agri Advisor System

USE smart_agri;

-- Insert Government Schemes
INSERT INTO schemes (scheme_name_en, scheme_name_ta, description, application_link) VALUES 
('PM-Kisan Samman Nidhi', 'பி.எம் கிசான் திட்டம்', 'விவசாயிகளுக்கு ஆண்டுதோறும் 6000 ரூபாய் நிதியுதவி வழங்கும் திட்டம்.', 'https://pmkisan.gov.in/'),
('Pradhan Mantri Fasal Bima Yojana', 'பயிர் காப்பீட்டுத் திட்டம்', 'இயற்கை சீற்றங்களால் ஏற்படும் பயிர் சேதத்திற்கு காப்பீடு வழங்கும் அரசாங்க திட்டம்.', 'https://pmfby.gov.in/'),
('Solar Pump Scheme (KUSUM)', 'சூரிய சக்தி பம்ப் திட்டம்', 'மானிய விலையில் சூரிய சக்தி மோட்டார் பம்புகள் வழங்குதல்.', 'https://mnre.gov.in/');

-- Insert Crops
INSERT INTO crops (crop_name_en, crop_name_ta, soil_type, season) VALUES 
('Paddy', 'நெல் (Paddy)', 'Clay', 'Kharif'),
('Sugarcane', 'கரும்பு (Sugarcane)', 'Loamy', 'All Season'),
('Cotton', 'பருத்தி (Cotton)', 'Black', 'Kharif'),
('Tomato', 'தக்காளி (Tomato)', 'Sandy Loam', 'Rabi');

-- Insert Diseases (Mapped to crop_id)
-- 1 = Paddy, 2 = Sugarcane, 3 = Cotton, 4 = Tomato
INSERT INTO diseases (disease_id, crop_id, disease_name_en, disease_name_ta, symptoms) VALUES 
(1, 1, 'Leaf Blight', 'இலைக்கருகல் நோய்', 'இலையின் ஓரங்களில் மஞ்சள் மற்றும் நீல நிற கோடுகள் தோன்றும்.'),
(2, 1, 'Blast Disease', 'குலை நோய்', 'இலையில் கண் வடிவ புள்ளிகள் காணப்படும்.'),
(3, 2, 'Red Rot', 'செவ்வழுகல் நோய்', 'கரும்பின் தண்டுப் பகுதி சிவப்பு நிறமாக மாறும், துர்நாற்றம் வீசும்.'),
(4, 3, 'Bollworm', 'காய்ப்புழு தாக்குதல்', 'காய்களில் ஓட்டை விழுந்து பஞ்சு நிறம் மாறும்.'),
(5, 4, 'Early Blight', 'முன் இலைக்கருகல்', 'தக்காளியின் தண்டு மற்றும் இலைகளில் கருப்பு வளையங்கள் தோன்றும்.');

-- Insert Solutions (Mapped to disease_id)
INSERT INTO solutions (disease_id, solution_desc_en, solution_desc_ta, recommended_fertilizer) VALUES 
(1, 'Apply required chemicals and control water level.', 'உடனடியாக வயலில் தண்ணீர் தேங்குவதைத் தவிர்க்கவும்.', 'சூடோமோனாஸ் (Pseudomonas) 2.5 kg/ha தெளிக்கவும்.'),
(2, 'Use fungicides', 'பூஞ்சாணக்கொல்லி மருந்துகளைத் தெளிக்க வேண்டும்.', 'கார்பென்டாசிம் (Carbendazim) 50 WP'),
(3, 'Uproot infected plants', 'பாதிக்கப்பட்ட கரும்புகளை வேருடன் பிடுங்கி அழிக்கவும்.', 'டிரைக்கோடெர்மா விரிடி (Trichoderma Viride)'),
(4, 'Use pest control sprays', 'பருத்தி வயலில் இனக்கவர்ச்சிப் பொறிகளை வைக்கவும்.', 'குயினால்பாஸ் (Quinalphos) 2ml/L'),
(5, 'Remove affected leaves and apply treatment', 'பாதிக்கப்பட்ட இலைகளை வெட்டி எறியவும்.', 'மேன்கோசெப் (Mancozeb) 2g/L');
