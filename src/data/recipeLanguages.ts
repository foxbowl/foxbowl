export const languages = {
  gu: 'ગુજરાતી',
  mr: 'मराठी',
  ta: 'தமிழ்',
  bn: 'বাংলা',
  te: 'తెలుగు',
  en: 'English',
}
export type Language = keyof typeof languages
export const languageCodes = Object.keys(languages) as Language[]

interface RecipeText {
  title: string
  summary: string
  ingredients: string[]
  steps: string[]
  time: string
  ingredientsTitle: string
  method: string
  reset: string
  related: string
}

export type RecipeTranslations = Record<Language, RecipeText>

export const cheeseMania: RecipeTranslations = {
  gu: {
    title: 'ચીઝ મેનિયા મખાના',
    summary: 'ઘી અથવા તેલમાં શેકેલા કરકરા મખાના પર ચીઝ મેનિયા સીઝનિંગનો સ્વાદ માણો.',
    ingredients: ['મખાના', 'ઘી અથવા તેલ', 'ચીઝ મેનિયા સીઝનિંગ'],
    steps: [
      'એક કડાઈમાં ઘી અથવા તેલ ગરમ કરો અને મખાનાને ધીમા તાપે ૬–૮ મિનિટ સુધી ક્રિસ્પી થાય ત્યાં સુધી શેકો.',
      'ગેસ બંધ કરો અને ગરમ મખાનાને એક અલગ બાઉલમાં નાખો.',
      'ચીઝ મેનિયા સીઝનિંગ ઉમેરો અને સારી રીતે મિક્સ કરો જેથી દરેક મખાના પર મસાલો સરખી રીતે ચોંટી જાય.',
      'સ્વસ્થ, ક્રન્ચી, ચીઝી મખાનાનો આનંદ માણો!',
    ],
    time: 'શેકવાનો સમય ૬–૮ મિનિટ',
    ingredientsTitle: 'સામગ્રી', method: 'બનાવવાની રીત', reset: 'ફરી શરૂ કરો',
    related: 'ચીઝ મેનિયા સીઝનિંગ સાથેનું પૅક',
  },
  mr: {
    title: 'चीज मॅनिया मखाणे',
    summary: 'तुपात किंवा तेलात भाजलेल्या कुरकुरीत मखाण्यांना चीज मॅनिया सीझनिंगची चव द्या.',
    ingredients: ['मखाणे', 'तूप किंवा तेल', 'चीज मॅनिया सीझनिंग'],
    steps: [
      'कढईत तूप किंवा तेल गरम करा. मखाणे घालून मंद आचेवर ६–८ मिनिटे कुरकुरीत होईपर्यंत भाजा.',
      'गॅस बंद करा आणि गरम मखाणे एका वेगळ्या भांड्यात काढा.',
      'चीज मॅनिया सीझनिंग घाला आणि प्रत्येक मखाण्याला मसाला सारखा लागेल असे नीट मिसळा.',
      'या पौष्टिक, कुरकुरीत आणि चीजच्या चवीच्या मखाण्यांचा आस्वाद घ्या!',
    ],
    time: 'भाजण्याचा वेळ ६–८ मिनिटे',
    ingredientsTitle: 'साहित्य', method: 'कृती', reset: 'पुन्हा सुरू करा',
    related: 'चीज मॅनिया सीझनिंगसह मखाण्यांचे पाकीट',
  },
  ta: {
    title: 'சீஸ் மேனியா மக்கானா',
    summary: 'நெய் அல்லது எண்ணெயில் வறுத்த மொறுமொறுப்பான மக்கானாவுக்கு சீஸ் மேனியா சுவையூட்டியைச் சேர்த்துச் சுவையுங்கள்.',
    ingredients: ['மக்கானா', 'நெய் அல்லது எண்ணெய்', 'சீஸ் மேனியா சுவையூட்டி'],
    steps: [
      'கடாயில் நெய் அல்லது எண்ணெயைச் சூடாக்கவும். மக்கானாவைச் சேர்த்து குறைந்த தீயில் 6–8 நிமிடங்கள் மொறுமொறுப்பாகும் வரை வறுக்கவும்.',
      'அடுப்பை அணைத்து, சூடான மக்கானாவை வேறொரு கிண்ணத்திற்கு மாற்றவும்.',
      'சீஸ் மேனியா சுவையூட்டியைச் சேர்த்து எல்லா மக்கானாவிலும் மசாலா சீராகப் படும்படி நன்றாகக் கலக்கவும்.',
      'சத்தான, மொறுமொறுப்பான சீஸ் மக்கானாவைச் சுவைத்து மகிழுங்கள்!',
    ],
    time: 'வறுக்கும் நேரம் 6–8 நிமிடங்கள்',
    ingredientsTitle: 'தேவையான பொருட்கள்', method: 'செய்முறை', reset: 'மீண்டும் தொடங்கவும்',
    related: 'சீஸ் மேனியா சுவையூட்டியுடன் மக்கானா பாக்கெட்',
  },
  bn: {
    title: 'চিজ ম্যানিয়া মাখানা',
    summary: 'ঘি বা তেলে ভাজা মুচমুচে মাখানায় চিজ ম্যানিয়া সিজনিং মিশিয়ে নিন।',
    ingredients: ['মাখানা', 'ঘি বা তেল', 'চিজ ম্যানিয়া সিজনিং'],
    steps: [
      'কড়াইয়ে ঘি বা তেল গরম করুন। মাখানা দিয়ে কম আঁচে ৬–৮ মিনিট মুচমুচে হওয়া পর্যন্ত ভেজে নিন।',
      'আঁচ বন্ধ করে গরম মাখানা আলাদা একটি বাটিতে ঢেলে নিন।',
      'চিজ ম্যানিয়া সিজনিং দিয়ে ভালো করে মেশান, যাতে প্রতিটি মাখানায় সমানভাবে মশলা লেগে যায়।',
      'স্বাস্থ্যকর, মুচমুচে চিজ মাখানার স্বাদ উপভোগ করুন!',
    ],
    time: 'ভাজার সময় ৬–৮ মিনিট',
    ingredientsTitle: 'উপকরণ', method: 'তৈরির পদ্ধতি', reset: 'আবার শুরু করুন',
    related: 'চিজ ম্যানিয়া সিজনিংসহ মাখানার প্যাকেট',
  },
  te: {
    title: 'చీజ్ మేనియా మఖానా',
    summary: 'నెయ్యి లేదా నూనెలో వేయించిన కరకరలాడే మఖానాకు చీజ్ మేనియా సీజనింగ్‌తో రుచి జోడించండి.',
    ingredients: ['మఖానా', 'నెయ్యి లేదా నూనె', 'చీజ్ మేనియా సీజనింగ్'],
    steps: [
      'కడాయిలో నెయ్యి లేదా నూనె వేడి చేయండి. మఖానా వేసి చిన్న మంటపై 6–8 నిమిషాలు కరకరలాడే వరకు వేయించండి.',
      'స్టవ్ ఆపి వేడిగా ఉన్న మఖానాను వేరే గిన్నెలోకి తీసుకోండి.',
      'చీజ్ మేనియా సీజనింగ్ వేసి మఖానాలన్నింటికీ మసాలా సమానంగా పట్టేలా బాగా కలపండి.',
      'ఆరోగ్యకరమైన, కరకరలాడే చీజ్ మఖానాను ఆస్వాదించండి!',
    ],
    time: 'వేయించే సమయం 6–8 నిమిషాలు',
    ingredientsTitle: 'కావలసిన పదార్థాలు', method: 'తయారీ విధానం', reset: 'మళ్లీ ప్రారంభించండి',
    related: 'చీజ్ మేనియా సీజనింగ్‌తో మఖానా ప్యాకెట్',
  },
  en: {
    title: 'Cheese Mania Makhana',
    summary: 'Roast makhana in ghee or oil, then toss with Cheese Mania seasoning for a crunchy, cheesy snack.',
    ingredients: ['Makhana (fox nuts)', 'Ghee or oil', 'Cheese Mania seasoning'],
    steps: [
      'Heat ghee or oil in a kadai. Add the makhana and roast over low heat for 6–8 minutes, until crisp.',
      'Turn off the heat and transfer the hot makhana to a separate bowl.',
      'Add Cheese Mania seasoning and toss well until every piece is evenly coated.',
      'Enjoy your healthy, crunchy, cheesy makhana!',
    ],
    time: 'Roasting time 6–8 minutes',
    ingredientsTitle: 'Ingredients', method: 'Method', reset: 'Reset',
    related: 'Makhana with a Cheese Mania sachet',
  },
}
