/* ---------- 1. URGENT NOTICES (home page) ----------
   Newest first. To remove a notice, delete its whole { ... }, block.
   date format: "YYYY-MM-DD"                                        */
const NOTICES = [
  {
    date: "2026-12-01",
    title: { mr: "पाणीपुरवठ्याची वेळ", hi: "पानी आपूर्ति का समय", en: "Water supply timing" },
    text: {
      mr: "पाणी सकाळी ६:०० ते ८:३० आणि संध्याकाळी ६:०० ते ७:३० या वेळेत येईल. कृपया पाणी जपून वापरा.",
      hi: "पानी सुबह 6:00 से 8:30 और शाम 6:00 से 7:30 बजे तक आएगा। कृपया पानी बचाएँ।",
      en: "Water will be supplied from 6:00 to 8:30 AM and 6:00 to 7:30 PM. Please use it carefully."
    }
  },
  {
    date: "2026-11-28",
    title: { mr: "विशेष सर्वसाधारण सभेची सूचना", hi: "विशेष आम सभा की सूचना", en: "Special General Meeting notice" },
    text: {
      mr: "रविवार, २० डिसेंबर रोजी सकाळी १०:३० वाजता क्लब हाऊसमध्ये सभा होईल. सर्व सभासदांनी उपस्थित राहावे.",
      hi: "रविवार, 20 दिसंबर को सुबह 10:30 बजे क्लब हाउस में सभा होगी। सभी सदस्य उपस्थित रहें।",
      en: "The meeting is on Sunday, 20 December at 10:30 AM in the Club House. All members are requested to attend."
    }
  }
];

/* ---------- 2. SOCIETY DETAILS ---------- */
const SOCIETY = {
  name: {
    mr: "रायगड इस्टेट फेज १",
    hi: "रायगढ़ एस्टेट फेज़ १",
    en: "Raigad Estate Phase 1"
  },
  shortName: {
    mr: "रायगड इस्टेट फेज १",
    hi: "रायगढ़ एस्टेट फेज़ १",
    en: "Raigad Estate Phase 1"
  },
  registrationNo: "XXX/XXX/HSG/(TC)/0000/0000",
  address: {
    mr: "प्लॉट क्र. १, सेक्टर २८, तळोजा, नवी मुंबई, महाराष्ट्र - ४१० २०८",
    hi: "प्लॉट नं. 1, सेक्टर 28, तलोजा, नवी मुंबई, महाराष्ट्र - 410 208",
    en: "Taloja Sec-28, Plot No.1, 410208"
  }
};

/* ---------- 3. MANAGING COMMITTEE ----------
   phone: 10 digits only, without +91 and without spaces.
   role : "chairman", "secretary", "treasurer" or "member"
   photo: put the image in the images folder and write its path.   */
const COMMITTEE = [
  { role: "chairman",  flat: "A-101", phone: "0000000001", photo: "./images/member-placeholder.png",
    name: { mr: "श्री. ABC", hi: "श्री ABC", en: "Mr. ABC" } },
  { role: "secretary", flat: "A-204", phone: "0000000002", photo: "./images/member-placeholder.png",
    name: { mr: "श्रीमती DEF", hi: "श्रीमती DEF", en: "Mrs. DEF" } },
  { role: "treasurer", flat: "B-302", phone: "0000000003", photo: "./images/member-placeholder.png",
    name: { mr: "श्री. GHI", hi: "श्री GHI", en: "Mr. GHI" } },
  { role: "member",    flat: "B-401", phone: "0000000004", photo: "./images/member-placeholder.png",
    name: { mr: "श्रीमती JKL", hi: "श्रीमती JKL", en: "Mrs. JKL" } },
  { role: "member",    flat: "C-103", phone: "0000000005", photo: "./images/member-placeholder.png",
    name: { mr: "श्री. MNO", hi: "श्री MNO", en: "Mr. MNO" } },
  { role: "member",    flat: "C-502", phone: "0000000006", photo: "./images/member-placeholder.png",
    name: { mr: "श्रीमती PQR", hi: "श्रीमती PQR", en: "Mrs. PQR" } }
];

/* ---------- 4. SOCIETY STAFF ---------- */
const STAFF = [
  { phone: "0000000011", role: { mr: "सोसायटी व्यवस्थापक", hi: "सोसायटी मैनेजर", en: "Society Manager" },
    name: { mr: "श्री. STU", hi: "श्री STU", en: "Mr. STU" } },
  { phone: "0000000012", role: { mr: "मुख्य प्रवेशद्वार सुरक्षा", hi: "मुख्य गेट सुरक्षा", en: "Main Gate Security" },
    name: { mr: "सुरक्षा केबिन (२४ तास)", hi: "सुरक्षा केबिन (24 घंटे)", en: "Security Cabin (24 hours)" } },
  { phone: "0000000013", role: { mr: "प्लंबर", hi: "प्लंबर", en: "Plumber" },
    name: { mr: "श्री. VWX", hi: "श्री VWX", en: "Mr. VWX" } },
  { phone: "0000000014", role: { mr: "इलेक्ट्रिशियन", hi: "इलेक्ट्रीशियन", en: "Electrician" },
    name: { mr: "श्री. XYZ", hi: "श्री XYZ", en: "Mr. XYZ" } }
];

/* ---------- 5. EMERGENCY HELPLINES ----------
   number: exactly what should be dialled. 100/112/101/108/1912
   are public helplines. Set the hospital number yourself.         */
const EMERGENCY = [
  { icon: "bi-shield-fill",        numbers: ["112", "100"], name: { mr: "पोलीस", hi: "पुलिस", en: "Police" } },
  { icon: "bi-fire",               numbers: ["101"], name: { mr: "अग्निशमन दल", hi: "दमकल (फायर ब्रिगेड)", en: "Fire Brigade" } },
  { icon: "bi-heart-pulse-fill",   numbers: ["108"], name: { mr: "रुग्णवाहिका", hi: "एम्बुलेंस", en: "Ambulance" } },
  { icon: "bi-hospital-fill",      numbers: ["+910000000021"], name: { mr: "जवळचे रुग्णालय (नमुना)", hi: "नज़दीकी अस्पताल (नमूना)", en: "Nearest Hospital (sample)" } },
  { icon: "bi-lightning-charge-fill", numbers: ["1912"], name: { mr: "महावितरण (वीज तक्रार)", hi: "महावितरण (बिजली शिकायत)", en: "MSEB / Mahavitaran (electricity)" } }
];

/* ---------- 6. DOWNLOADABLE FORMS ----------
   Replace the PDF in the pdfs folder, keeping the same file name. */
const FORMS = [
  { file: "./pdfs/tenant-police-verification.pdf",
    title: { mr: "भाडेकरू पोलीस पडताळणी अर्ज", hi: "किरायेदार पुलिस सत्यापन फ़ॉर्म", en: "Tenant Police Verification" },
    note: { mr: "भाडेकरू राहायला येण्यापूर्वी सादर करा.", hi: "किरायेदार के आने से पहले जमा करें।", en: "Submit before the tenant moves in." } },
  { file: "./pdfs/renovation-noc.pdf",
    title: { mr: "सदनिका नूतनीकरण ना-हरकत अर्ज", hi: "फ्लैट नवीनीकरण NOC आवेदन", en: "Flat Renovation NOC" },
    note: { mr: "काम सुरू करण्याच्या १५ दिवस आधी द्या.", hi: "काम शुरू करने से 15 दिन पहले दें।", en: "Submit 15 days before work starts." } },
  { file: "./pdfs/parking-sticker-request.pdf",
    title: { mr: "पार्किंग स्टिकर मागणी अर्ज", hi: "पार्किंग स्टिकर आवेदन", en: "Parking Sticker Request" },
    note: { mr: "वाहनाच्या आर.सी. प्रतीसह द्या.", hi: "वाहन की आर.सी. प्रति के साथ दें।", en: "Attach a copy of the vehicle RC." } }
];

/* ---------- 7. RULES (rules page) ----------
   Add a rule by copying one { mr: ..., hi: ..., en: ... }, block. */
const RULES = [
  { id: "parking", icon: "bi-p-square-fill",
    title: { mr: "पार्किंग आणि वाहने", hi: "पार्किंग और वाहन", en: "Parking & Vehicles" },
    items: [
      { mr: "वाहने फक्त नेमून दिलेल्या पार्किंग जागेतच उभी करावीत.", hi: "वाहन केवल आवंटित पार्किंग स्थान पर ही खड़े करें।", en: "Park vehicles only in your allotted parking space." },
      { mr: "प्रत्येक वाहनावर सोसायटीचे पार्किंग स्टिकर आवश्यक आहे.", hi: "हर वाहन पर सोसायटी का पार्किंग स्टिकर ज़रूरी है।", en: "Every vehicle must display a society parking sticker." },
      { mr: "आवारात वेगमर्यादा ताशी १० कि.मी. आहे.", hi: "परिसर में गति सीमा 10 कि.मी. प्रति घंटा है।", en: "The speed limit inside the premises is 10 km/h." },
      { mr: "पाहुण्यांच्या वाहनांची गेटवर नोंद करावी.", hi: "मेहमानों के वाहन की गेट पर प्रविष्टि कराएँ।", en: "Visitor vehicles must be registered at the gate." }
    ] },
  { id: "renovation", icon: "bi-tools",
    title: { mr: "सदनिका नूतनीकरण आणि कामाच्या वेळा", hi: "फ्लैट नवीनीकरण और काम का समय", en: "Flat Renovation & Work Timings" },
    items: [
      { mr: "नूतनीकरणापूर्वी समितीची लेखी परवानगी (NOC) घ्यावी.", hi: "नवीनीकरण से पहले समिति से लिखित अनुमति (NOC) लें।", en: "Get written permission (NOC) from the committee before renovation." },
      { mr: "आवाजाचे काम सोमवार ते शनिवार सकाळी १० ते संध्याकाळी ६ या वेळेतच करावे.", hi: "शोर वाला काम सोमवार से शनिवार सुबह 10 से शाम 6 बजे तक ही करें।", en: "Noisy work is allowed only Monday to Saturday, 10 AM to 6 PM." },
      { mr: "इमारतीच्या बीम, कॉलम किंवा संरचनेत बदल करू नये.", hi: "इमारत के बीम, कॉलम या ढाँचे में बदलाव न करें।", en: "Do not alter beams, columns or the building structure." },
      { mr: "बांधकामाचा राडारोडा ४८ तासांत स्वखर्चाने हटवावा.", hi: "निर्माण का मलबा 48 घंटे में अपने खर्च पर हटाएँ।", en: "Remove construction debris within 48 hours at your own cost." }
    ] },
  { id: "moving", icon: "bi-truck",
    title: { mr: "घर बदलणे (भाडेकरू आणि मालक)", hi: "आना-जाना (किरायेदार और मालिक)", en: "Moving In / Moving Out (Tenant & Owner)" },
    items: [
      { mr: "सामान हलवण्याच्या किमान ३ दिवस आधी कार्यालयाला कळवावे.", hi: "सामान ले जाने से कम से कम 3 दिन पहले कार्यालय को सूचित करें।", en: "Inform the office at least 3 days before moving." },
      { mr: "भाडेकरूसाठी नोंदणीकृत भाडेकरार आणि पोलीस पडताळणी आवश्यक आहे.", hi: "किरायेदार के लिए पंजीकृत किराया अनुबंध और पुलिस सत्यापन ज़रूरी है।", en: "Tenants need a registered leave and licence agreement and police verification." },
      { mr: "सामान हलवण्याची वेळ सकाळी ८ ते रात्री ८ आहे.", hi: "सामान ले जाने का समय सुबह 8 से रात 8 बजे तक है।", en: "Moving is allowed from 8 AM to 8 PM." },
      { mr: "घर सोडण्यापूर्वी सर्व थकबाकी भरावी.", hi: "घर छोड़ने से पहले सभी बकाया राशि चुकाएँ।", en: "Clear all society dues before moving out." }
    ] },
  { id: "pets", icon: "bi-tree-fill",
    title: { mr: "पाळीव प्राणी आणि सामायिक जागा", hi: "पालतू जानवर और साझा स्थान", en: "Pets & Common Areas" },
    items: [
      { mr: "सामायिक जागेत पाळीव कुत्र्यांना पट्टा बांधावा.", hi: "साझा स्थानों में पालतू कुत्तों को पट्टे से बाँधकर रखें।", en: "Keep pet dogs on a leash in common areas." },
      { mr: "पाळीव प्राण्याने केलेली घाण मालकाने साफ करावी.", hi: "पालतू जानवर की गंदगी मालिक साफ़ करें।", en: "Owners must clean up after their pets." },
      { mr: "जिने आणि पॅसेजमध्ये सामान ठेवू नये.", hi: "सीढ़ियों और गलियारों में सामान न रखें।", en: "Do not keep belongings on staircases or in passages." },
      { mr: "क्लब हाऊसचे आरक्षण कार्यालयात आगाऊ करावे.", hi: "क्लब हाउस की बुकिंग कार्यालय में पहले से कराएँ।", en: "Book the Club House in advance at the office." }
    ] },
  { id: "garbage", icon: "bi-recycle",
    title: { mr: "कचरा आणि कचरा वर्गीकरण", hi: "कचरा और कचरा पृथक्करण", en: "Garbage & Waste Segregation" },
    items: [
      { mr: "ओला कचरा हिरव्या डब्यात आणि सुका कचरा निळ्या डब्यात टाकावा.", hi: "गीला कचरा हरे डिब्बे में और सूखा कचरा नीले डिब्बे में डालें।", en: "Put wet waste in the green bin and dry waste in the blue bin." },
      { mr: "कचरा सकाळी ७ ते ९ या वेळेत द्यावा.", hi: "कचरा सुबह 7 से 9 बजे के बीच दें।", en: "Hand over garbage between 7 and 9 AM." },
      { mr: "ई-कचरा आणि घातक कचरा वेगळा ठेवावा.", hi: "ई-कचरा और खतरनाक कचरा अलग रखें।", en: "Keep e-waste and hazardous waste separate." },
      { mr: "खिडकी किंवा बाल्कनीतून कचरा फेकू नये.", hi: "खिड़की या बालकनी से कचरा न फेंकें।", en: "Never throw litter from windows or balconies." }
    ] }
];

/* ---------- 8. FIXED LABELS (menus, buttons, headings) ---------- */
const UI = {
  skip:        { mr: "मुख्य मजकुराकडे जा", hi: "मुख्य सामग्री पर जाएँ", en: "Skip to content" },
  navHome:     { mr: "मुख्यपृष्ठ", hi: "होम", en: "Home" },
  navRules:    { mr: "नियम", hi: "नियम", en: "Rules" },
  navCommittee:{ mr: "समिती", hi: "समिति", en: "Committee" },
  navContacts: { mr: "संपर्क व अर्ज", hi: "संपर्क व फ़ॉर्म", en: "Contacts & Forms" },
  menu:        { mr: "मेनू", hi: "मेनू", en: "Menu" },
  titleHome:      { mr: "मुख्यपृष्ठ", hi: "होम", en: "Home" },
  titleRules:     { mr: "नियम व अटी", hi: "नियम और विनियम", en: "Rules & Regulations" },
  titleCommittee: { mr: "व्यवस्थापन समिती व कर्मचारी", hi: "प्रबंध समिति और कर्मचारी", en: "Committee & Staff" },
  titleContacts:  { mr: "आपत्कालीन संपर्क व अर्ज", hi: "आपातकालीन संपर्क और फ़ॉर्म", en: "Emergency Contacts & Forms" },
  notices:     { mr: "तातडीच्या सूचना", hi: "ज़रूरी सूचनाएँ", en: "Urgent Notices" },
  noNotices:   { mr: "सध्या कोणतीही सूचना नाही.", hi: "अभी कोई सूचना नहीं है।", en: "There are no notices right now." },
  quick:       { mr: "झटपट दुवे", hi: "त्वरित लिंक", en: "Quick Access" },
  quickRules:  { mr: "नियम", hi: "नियम", en: "Rules" },
  quickCommittee: { mr: "समिती", hi: "समिति", en: "Committee" },
  quickEmergency: { mr: "आपत्कालीन क्रमांक", hi: "आपातकालीन नंबर", en: "Emergency Numbers" },
  quickForms:  { mr: "अर्ज", hi: "फ़ॉर्म", en: "Forms" },
  about:       { mr: "आमच्या संस्थेविषयी", hi: "हमारी संस्था के बारे में", en: "About Our Society" },
  regNo:       { mr: "नोंदणी क्रमांक", hi: "पंजीकरण संख्या", en: "Registration No." },
  address:     { mr: "पत्ता", hi: "पता", en: "Address" },
  bannerAlt:   { mr: "सोसायटी इमारतीचे चित्र", hi: "सोसायटी इमारत का चित्र", en: "Illustration of the society buildings" },
  searchLabel: { mr: "नियम शोधा", hi: "नियम खोजें", en: "Search rules" },
  searchHint:  { mr: "उदा. पार्किंग", hi: "जैसे पार्किंग", en: "e.g. Parking" },
  clear:       { mr: "पुसा", hi: "मिटाएँ", en: "Clear" },
  found:       { mr: "जुळणारे नियम", hi: "मिलते नियम", en: "Matching rules" },
  noResults:   { mr: "कोणताही नियम सापडला नाही. निवडलेल्या भाषेत दुसरा शब्द वापरून पाहा.", hi: "कोई नियम नहीं मिला। चुनी हुई भाषा में कोई दूसरा शब्द आज़माएँ।", en: "No rules found. Try another word in the selected language." },
  byelaws:     { mr: "उपविधी (Bye-Laws)", hi: "उपविधियाँ (Bye-Laws)", en: "Bye-Laws" },
  byelawsMr:   { mr: "मराठी PDF", hi: "मराठी PDF", en: "Marathi PDF" },
  byelawsEn:   { mr: "इंग्रजी PDF", hi: "अंग्रेज़ी PDF", en: "English PDF" },
  committee:   { mr: "व्यवस्थापन समिती", hi: "प्रबंध समिति", en: "Managing Committee" },
  staff:       { mr: "सोसायटी कर्मचारी", hi: "सोसायटी कर्मचारी", en: "Society Staff" },
  chairman:    { mr: "अध्यक्ष", hi: "अध्यक्ष", en: "Chairman" },
  secretary:   { mr: "सचिव", hi: "सचिव", en: "Secretary" },
  treasurer:   { mr: "खजिनदार", hi: "कोषाध्यक्ष", en: "Treasurer" },
  member:      { mr: "समिती सदस्य", hi: "समिति सदस्य", en: "Committee Member" },
  flat:        { mr: "सदनिका", hi: "फ्लैट", en: "Flat" },
  call:        { mr: "कॉल करा", hi: "कॉल करें", en: "Call" },
  whatsapp:    { mr: "व्हॉट्सॲप", hi: "व्हाट्सऐप", en: "WhatsApp" },
  helplines:   { mr: "आपत्कालीन हेल्पलाइन", hi: "आपातकालीन हेल्पलाइन", en: "Emergency Helplines" },
  forms:       { mr: "डाउनलोड करण्यायोग्य अर्ज", hi: "डाउनलोड करने योग्य फ़ॉर्म", en: "Downloadable Forms" },
  download:    { mr: "PDF डाउनलोड करा", hi: "PDF डाउनलोड करें", en: "Download PDF" },
  footer:      { mr: "सर्व हक्क राखीव.", hi: "सर्वाधिकार सुरक्षित।", en: "All rights reserved." }
};
