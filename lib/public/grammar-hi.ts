import type { GrammarTranslation } from "@/lib/public/grammar-translate";

/**
 * Hindi explanations for grammar topics, for learners from North India.
 *
 * Each entry follows its English topic one to one: the same number of sections,
 * of examples in each section (Hindi replaces the English translation) and of
 * quiz explanations. German words, examples and grammar terms stay in German.
 * Tables keep their English labels.
 */
export const GRAMMAR_HI: Record<string, GrammarTranslation> = {
  "der-die-das": {
    sections: [
      {
        heading: "हर संज्ञा (noun) का एक लिंग होता है",
        body: [
          "जर्मन में हर संज्ञा **पुल्लिंग (masculine)**, **स्त्रीलिंग (feminine)** या **नपुंसकलिंग (neuter)** होती है। आर्टिकल बताता है कि कौन-सा: पुल्लिंग के लिए **der**, स्त्रीलिंग के लिए **die** और नपुंसकलिंग के लिए **das**।",
          "लिंग शब्द का होता है, चीज़ का नहीं। मेज़ पुल्लिंग है (der Tisch), सिरिंज स्त्रीलिंग है (die Spritze) और बिस्तर नपुंसकलिंग है (das Bett)। बहुवचन (plural) में आर्टिकल हमेशा **die** होता है।",
        ],
      },
      {
        heading: "अंत जो लिंग बता देते हैं",
        body: [
          "हर लिंग का अंदाज़ा नहीं लगाया जा सकता, लेकिन कई शब्दों के अंत (endings) एक नियम मानते हैं। इन्हें सबसे पहले सीखना फ़ायदेमंद है।",
        ],
      },
      {
        heading: "जुड़े हुए शब्द: आख़िरी शब्द तय करता है",
        body: ["जर्मन में शब्द आपस में जोड़ दिए जाते हैं। **आख़िरी** शब्द पूरे शब्द का लिंग तय करता है।"],
        examples: ["अस्पताल", "ब्लड प्रेशर", "काम के कपड़े", "नापने का उपकरण"],
        tip: 'हर नई संज्ञा को उसके आर्टिकल के साथ एक इकाई की तरह सीखें: "Spritze" नहीं, बल्कि "die Spritze"।',
      },
    ],
    explanations: [
      "Spritze (सिरिंज) स्त्रीलिंग है: die Spritze।",
      "आख़िरी शब्द तय करता है: das Haus, इसलिए das Krankenhaus।",
      "-ung पर ख़त्म होने वाली संज्ञाएँ स्त्रीलिंग होती हैं: die Lagerung।",
      "-ment पर ख़त्म होने वाली ज़्यादातर संज्ञाएँ नपुंसकलिंग होती हैं: das Medikament।",
      "बहुवचन में आर्टिकल हमेशा die होता है: die Betten।",
    ],
  },
  "word-order": {
    sections: [
      {
        heading: "क्रिया (verb) हमेशा दूसरे स्थान पर",
        body: [
          "एक सामान्य जर्मन वाक्य में बदली हुई (conjugated) क्रिया हमेशा **दूसरा हिस्सा** होती है। पहला हिस्सा कर्ता (subject), समय या जगह हो सकता है। अगर पहले कुछ और आए, तो कर्ता **क्रिया के बाद** चला जाता है।",
        ],
        tip: 'एक हिस्से में एक से ज़्यादा शब्द हो सकते हैं: "Im Krankenhaus" और "Um 6 Uhr" दोनों एक-एक हिस्सा गिने जाते हैं।',
      },
      {
        heading: "दो हिस्सों वाली क्रियाएँ: दूसरा हिस्सा आख़िर में",
        body: [
          "कुछ क्रियाएँ दो हिस्सों में आती हैं। पहला हिस्सा दूसरे स्थान पर रहता है और दूसरा हिस्सा **बिल्कुल आख़िर** में जाता है। ऐसा मोडल क्रियाओं, Perfekt और अलग होने वाली क्रियाओं के साथ होता है।",
        ],
        examples: [
          "आज मुझे ज़्यादा देर काम करना है। (मोडल क्रिया)",
          "मरीज़ अच्छी तरह सोया। (Perfekt)",
          "शिफ़्ट 6 बजे शुरू होती है। (anfangen)",
          "इलेक्ट्रीशियन बिजली बंद करता है। (ausschalten)",
        ],
      },
      {
        heading: "सवाल",
        body: [
          "प्रश्नवाचक शब्द (wer, was, wann, wo, wie, warum…) के साथ प्रश्नवाचक शब्द पहले आता है और क्रिया फिर भी दूसरे स्थान पर रहती है।",
          "हाँ/ना वाले सवाल में **क्रिया पहले आती है**।",
        ],
        examples: [
          "आपकी शिफ़्ट कब शुरू होती है?",
          "औज़ार कहाँ रखा है?",
          "क्या आपको दर्द हो रहा है?",
          "क्या आप मेरी मदद कर सकते हैं?",
        ],
      },
      {
        heading: "समय, तरीक़ा, जगह",
        body: ["जब वाक्य में कई जानकारियाँ हों, तो अच्छा क्रम है: पहले **कब**, फिर **कैसे**, फिर **कहाँ**।"],
        examples: ["मैं कल बस से काम पर जा रहा/रही हूँ।", "सप्लायर कल सुबह ट्रक से रेस्टोरेंट आ रहा है।"],
        tip: "हिस्से गिनें: क्रिया ढूँढें और देखें कि वह दूसरा हिस्सा है। यह एक नियम शब्द-क्रम की ज़्यादातर ग़लतियाँ ठीक कर देता है।",
      },
    ],
    explanations: [
      "Heute पहला हिस्सा है, इसलिए क्रिया (arbeite) दूसरे स्थान पर आती है और ich उसके बाद।",
      "मोडल क्रिया muss दूसरे स्थान पर है और दूसरी क्रिया (wechseln) आख़िर में जाती है।",
      "हाँ/ना वाले सवाल में क्रिया पहले आती है: Haben Sie Schmerzen?",
      "anfangen अलग होने वाली क्रिया है: fängt दूसरे स्थान पर रहता है और an आख़िर में जाता है।",
      "Gestern पहले है, hat दूसरे, और Partizip gekocht आख़िर में जाता है।",
    ],
  },
  "modal-verbs": {
    sections: [
      {
        heading: "मोडल क्रियाओं का मतलब",
        body: [
          "मोडल क्रियाएँ किसी दूसरी क्रिया में एक अर्थ जोड़ती हैं: क्षमता, ज़रूरत, अनुमति या इच्छा। काम पर आप इन्हें दिन भर सुनते हैं।",
        ],
      },
      {
        heading: "रूप",
        body: [
          "एकवचन में मोडल क्रियाएँ अनियमित होती हैं। **ich** और **er/sie/es** का रूप एक जैसा होता है, आख़िर में -t नहीं लगता। **wir**, **sie** (वे) और **Sie** (आप, औपचारिक) सब इनफ़िनिटिव का इस्तेमाल करते हैं।",
        ],
      },
      {
        heading: "दूसरी क्रिया आख़िर में जाती है",
        body: [
          "मोडल क्रिया दूसरे स्थान पर होती है। दूसरी क्रिया इनफ़िनिटिव में रहती है और वाक्य के **आख़िर** में जाती है।",
        ],
        examples: [
          "आज आप कुछ नहीं खा सकते (अनुमति नहीं है)।",
          "माफ़ कीजिए, मैं कल नहीं आ सकता/सकती।",
          "हमें पहले मशीन बंद करनी होगी।",
          "क्या आप मेरी मदद कर सकते हैं, प्लीज़?",
        ],
      },
      {
        heading: "müssen nicht या nicht dürfen?",
        body: [
          "ध्यान दें, यह सुरक्षा के लिए ज़रूरी है। **nicht müssen** का मतलब है आपको ज़रूरत नहीं है: यह ज़रूरी नहीं है। **nicht dürfen** का मतलब है आपको नहीं करना चाहिए: यह मना है।",
        ],
        examples: [
          "आपको इंतज़ार करने की ज़रूरत नहीं है।",
          "यहाँ धूम्रपान करना मना है।",
          "करंट वाली तार को छूना मना है।",
        ],
        tip: 'अंग्रेज़ी का "must not" (मना है) जर्मन में "nicht dürfen" होता है, "nicht müssen" नहीं।',
      },
    ],
    explanations: [
      "उसे खाने की अनुमति नहीं है: nicht dürfen (यहाँ: darf nichts)।",
      "मैं बीमार हूँ इसलिए नहीं आ सकता: können।",
      "müssen का du वाला रूप musst है।",
      "kann दूसरे स्थान पर है और दूसरी क्रिया sprechen आख़िर में जाती है।",
      'यह मना है, इसलिए nicht dürfen इस्तेमाल करें। "Sie müssen nicht rauchen" का मतलब होगा कि आपको धूम्रपान करने की ज़रूरत नहीं है।',
    ],
  },
  akkusativ: {
    sections: [
      {
        heading: "Akkusativ क्या है?",
        body: [
          "Akkusativ **सीधे कर्म (direct object)** को दिखाता है: वह चीज़ या व्यक्ति जिस पर काम किया जाता है। इसे ढूँढने के लिए पूछें **Wen?** (किसको?) या **Was?** (क्या?)।",
          '"Ich messe den Blutdruck" (मैं ब्लड प्रेशर नापता/नापती हूँ) में पूछें: मैं क्या नापता हूँ? ब्लड प्रेशर। इसलिए **den Blutdruck** Akkusativ में है।',
        ],
      },
      {
        heading: "सिर्फ़ पुल्लिंग बदलता है",
        body: [
          "अच्छी ख़बर: स्त्रीलिंग, नपुंसकलिंग और बहुवचन बिल्कुल Nominativ जैसे ही दिखते हैं। सिर्फ़ **पुल्लिंग** आर्टिकल बदलता है: **der → den** और **ein → einen**। यही kein → keinen और mein → meinen के साथ होता है।",
        ],
        examples: [
          "मैं ब्लड प्रेशर नापता/नापती हूँ।",
          "मरीज़ को व्हीलचेयर चाहिए।",
          "इलेक्ट्रीशियन सर्किट जाँचता है।",
          "शेफ़ प्याज़ काटता है। (स्त्रीलिंग: कोई बदलाव नहीं)",
          "मैं प्लास्टर ले आता/आती हूँ। (नपुंसकलिंग: कोई बदलाव नहीं)",
        ],
      },
      {
        heading: "Akkusativ लेने वाली क्रियाएँ",
        body: [
          "कर्म वाली ज़्यादातर क्रियाएँ Akkusativ लेती हैं। काम पर आम क्रियाएँ: **haben, brauchen, holen, nehmen, sehen, prüfen, messen, bestellen, reparieren** और **es gibt**।",
        ],
        examples: ["कमरा 4 में एक इमरजेंसी है।", "हम शुक्रवार के लिए मछली ऑर्डर कर रहे हैं।"],
      },
      {
        heading: "Akkusativ वाले प्रीपोज़िशन",
        body: [
          "इन पाँच प्रीपोज़िशन के बाद हमेशा Akkusativ लगाएँ: **durch** (से होकर), **für** (के लिए), **gegen** (के ख़िलाफ़), **ohne** (के बिना), **um** (चारों ओर, किसी समय पर)।",
        ],
        examples: ["कॉफ़ी बॉस के लिए है।", "कृपया बाईं ओर के दरवाज़े से जाइए।", "कभी भी हेलमेट के बिना काम न करें।"],
      },
      {
        heading: "Akkusativ में सर्वनाम",
        body: ["सर्वनाम (pronoun) भी बदलते हैं। ये हर बातचीत में आते हैं।"],
        tip: 'पूछें "Wen oder was?"। अगर जवाब पुल्लिंग शब्द है, तो आर्टिकल den या einen हो जाता है।',
      },
    ],
    explanations: [
      "brauchen Akkusativ लेता है, और der Hammer पुल्लिंग है: den Hammer।",
      "haben Akkusativ लेता है, और der Termin पुल्लिंग है: einen Termin।",
      "die Decke स्त्रीलिंग है। Akkusativ में स्त्रीलिंग नहीं बदलता: die Decke।",
      "für हमेशा Akkusativ लेता है: für den Chef।",
      "zurückrufen Akkusativ कर्म लेता है। ich का Akkusativ mich है।",
    ],
  },
  "present-tense": {
    sections: [
      {
        heading: "नियमित क्रियाएँ: मूल (stem) + अंत",
        body: [
          "इनफ़िनिटिव लें (arbeiten, wohnen, machen), **-en** हटाएँ, तो आपको मूल (stem) मिल जाता है। फिर व्यक्ति के हिसाब से अंत जोड़ें।",
          "अगर मूल **-t** या **-d** पर ख़त्म होता है (arbeiten, finden), तो -st और -t से पहले एक अतिरिक्त **e** जोड़ें: du arbeit**e**st, er arbeit**e**t।",
        ],
      },
      {
        heading: "sein और haben अनियमित हैं",
        body: ["ये दो क्रियाएँ लगभग हर वाक्य में चाहिए। इन्हें रट लें।"],
        examples: ["मैं नर्स हूँ।", "आज उसकी सुबह की शिफ़्ट है।"],
      },
      {
        heading: "स्वर (vowel) बदलने वाली क्रियाएँ",
        body: ["कुछ आम क्रियाएँ अपना स्वर बदलती हैं, लेकिन सिर्फ़ **du** और **er/sie/es** के साथ। अंत वही रहते हैं।"],
        tip: "इनफ़िनिटिव के साथ er वाला रूप भी सीखें: helfen, er hilft। डिक्शनरी में भी यह लिखा होता है।",
      },
    ],
    explanations: [
      "wir के साथ अंत -en है: wir arbeiten।",
      "sprechen में du के साथ e → i होता है: du sprichst।",
      "ich के साथ sein: ich bin।",
      "er के साथ haben: er hat।",
      "fahren में er/sie/es के साथ a → ä होता है: sie fährt।",
    ],
  },
  negation: {
    sections: [
      {
        heading: "kein: बिना निश्चित आर्टिकल वाली संज्ञाओं के लिए",
        body: [
          "**kein**, **ein** की जगह या बिना आर्टिकल वाली जगह आता है। इसके अंत ein जैसे ही होते हैं (kein, keine, keinen…)।",
        ],
        examples: ["मेरे पास कार नहीं है।", "हमारे पास समय नहीं है।", "मरीज़ को भूख नहीं है।"],
      },
      {
        heading: "nicht: बाक़ी सब के लिए",
        body: [
          "क्रियाओं, विशेषणों, नामों और der, die, das या mein, dein वाली संज्ञाओं के साथ **nicht** लगाएँ।",
          "**nicht** आमतौर पर वाक्य के आख़िर में जाता है, लेकिन विशेषणों, जगहों और क्रिया के दूसरे हिस्से से **पहले**।",
        ],
        examples: [
          "आज मैं काम नहीं कर रहा/रही हूँ।",
          "पानी गर्म नहीं है।",
          "वह बर्लिन में नहीं रहती।",
          "आज मैं नहीं आ सकता/सकती।",
          "यह मेरी चाबी नहीं है।",
        ],
        tip: "जल्दी जाँच: क्या संज्ञा से पहले ein या कुछ नहीं लग सकता? तब kein लगाएँ। नहीं तो nicht।",
      },
    ],
    explanations: [
      "Zeit के साथ कोई आर्टिकल नहीं है और यह स्त्रीलिंग है, इसलिए keine Zeit।",
      "आप क्रिया को नकार रहे हैं, इसलिए nicht लगाएँ।",
      "mein, dein… के साथ nicht लगाएँ।",
      "brauchen Akkusativ लेता है; der Arzt → keinen Arzt।",
      "nicht आख़िर में इनफ़िनिटिव से पहले जाता है: heute nicht kommen।",
    ],
  },
  "separable-verbs": {
    sections: [
      {
        heading: "उपसर्ग (prefix) आख़िर में जाता है",
        body: [
          "कई क्रियाओं में **an-, auf-, aus-, ein-, mit-, zu-, ab-** जैसे उपसर्ग होते हैं। सामान्य वाक्य में क्रिया दूसरे स्थान पर जाती है और **उपसर्ग आख़िर में**।",
        ],
      },
      {
        heading: "मोडल क्रिया के साथ यह जुड़ी रहती है",
        body: [
          "अगर मोडल क्रिया (können, müssen…) हो, तो अलग होने वाली क्रिया आख़िर में एक साथ रहती है।",
          "Perfekt में **ge** बीच में जाता है: an**ge**rufen, auf**ge**standen।",
        ],
        examples: ["मुझे डॉक्टर को फ़ोन करना है।", "मैंने डॉक्टर को फ़ोन किया।"],
        tip: "ज़ोर उपसर्ग पर होता है: ANrufen, AUFstehen। इससे सुनकर पता चलता है कि क्रिया अलग होने वाली है।",
      },
    ],
    explanations: [
      "क्रिया दूसरे स्थान पर, उपसर्ग auf आख़िर में।",
      "मोडल क्रिया के साथ अलग होने वाली क्रिया आख़िर में जुड़ी रहती है।",
      "anfangen: fängt (a → ä) दूसरे स्थान पर, an आख़िर में।",
      "Perfekt में ge उपसर्ग और मूल के बीच जाता है: eingekauft।",
      "mit- अलग होता है: Ich komme mit। be- और ver- कभी अलग नहीं होते।",
    ],
  },
  possessives: {
    sections: [
      {
        heading: "यह किसका है?",
        body: [
          "संबंधसूचक आर्टिकल मालिक बताता है। **sein** = उसका (पुरुष या चीज़), **ihr** = उसका (स्त्री) या उनका, **Ihr** (बड़े I के साथ) = आपका, औपचारिक।",
        ],
      },
      {
        heading: "अंत संज्ञा के हिसाब से",
        body: [
          "अंत **संज्ञा** पर निर्भर करता है, मालिक पर नहीं। यह **ein / kein** जैसा ही अंत है। बहुवचन में **-e** जोड़ें।",
        ],
        examples: ["क्या आपके पास आपका इंश्योरेंस कार्ड है?", "मैं अपनी चाबी ढूँढ रहा/रही हूँ।"],
        tip: "औपचारिक स्थितियों में (मरीज़, दफ़्तर) हमेशा बड़े I के साथ Ihr लिखें: Ihr Name, Ihre Adresse।",
      },
    ],
    explanations: [
      "उसका (स्त्री) = ihr; Mann पुल्लिंग Nominativ है, इसलिए ihr Mann।",
      "औपचारिक आपका = Ihr; Nummer स्त्रीलिंग है: Ihre।",
      "der Ausweis, Akkusativ पुल्लिंग: meinen Ausweis।",
      "बहुवचन में -e लगता है: unsere Kinder।",
      "उसका (पुरुष) = sein; das Handy नपुंसकलिंग है, इसलिए कोई अंत नहीं: sein Handy।",
    ],
  },
  imperative: {
    sections: [
      {
        heading: "तीन रूप",
        body: [
          "क्रिया **पहले** आती है। **Sie** के लिए सर्वनाम रखें। **du** के लिए -st और सर्वनाम हटा दें। **ihr** के लिए सिर्फ़ सर्वनाम हटा दें।",
        ],
      },
      {
        heading: "ख़ास मामले",
        body: [
          "e → i वाली क्रियाएँ du रूप में बदलाव रखती हैं: **nimm**, **hilf**, **lies**। लेकिन a → ä नहीं: **fahr**, **schlaf**।",
          "**sein** अनियमित है: **Sei** ruhig! **Seid** pünktlich! **Seien Sie** vorsichtig!",
          "अलग होने वाली क्रियाएँ: उपसर्ग आख़िर में जाता है: **Rufen Sie** mich bitte **an**।",
        ],
        examples: ["खाने के बाद गोली लीजिए।", "गहरी साँस अंदर लीजिए।", "प्लीज़ मेरी मदद करो!"],
        tip: "मरीज़ों और ग्राहकों के साथ bitte जोड़ें और Sie वाला रूप इस्तेमाल करें। इससे बात दोस्ताना लगती है, हुक्म जैसी नहीं।",
      },
    ],
    explanations: [
      "औपचारिक आज्ञार्थ: पहले क्रिया, फिर Sie: Nehmen Sie bitte Platz।",
      "helfen में e → i होता है, जो du आज्ञार्थ में रहता है: Hilf!",
      "sein, ihr रूप: Seid pünktlich!",
      "अलग होने वाली क्रिया: Rufen Sie mich morgen an।",
      "आज्ञार्थ में a → ä नहीं होता: Fahr langsam!",
    ],
  },
  dativ: {
    sections: [
      {
        heading: "Dativ क्या है?",
        body: [
          "Dativ आमतौर पर **उस व्यक्ति को दिखाता है जिसे** कुछ मिलता है या जिसके लिए काम किया जाता है: अप्रत्यक्ष कर्म (indirect object)। इसे ढूँढने के लिए पूछें **Wem?** (किसको?)।",
          '"Ich gebe dem Patienten die Tablette" (मैं मरीज़ को गोली देता/देती हूँ) में पूछें: मैं किसको देता हूँ? मरीज़ को। इसलिए **dem Patienten** Dativ में है, और **die Tablette** (क्या?) Akkusativ में।',
        ],
      },
      {
        heading: "Dativ के अंत",
        body: [
          "Dativ में हर लिंग बदलता है। पुल्लिंग और नपुंसकलिंग **dem / einem** बनते हैं, स्त्रीलिंग **der / einer**, और बहुवचन **den**। बहुवचन में संज्ञा में भी **-n** लगता है, अगर वह पहले से -n या -s पर ख़त्म नहीं होती।",
        ],
        examples: [
          "मैं मरीज़ को गोली देता/देती हूँ।",
          "केयरर निवासी महिला की मदद करती है।",
          "मैं ट्रेनी को किचन दिखाता/दिखाती हूँ।",
          "हम बच्चों को खाना लाते हैं। (बहुवचन: Kinder → Kindern)",
        ],
        tip: "लोगों के लिए कुछ पुल्लिंग संज्ञाओं में Dativ और Akkusativ में -en लगता है: der Patient → dem Patienten, der Kollege → dem Kollegen।",
      },
      {
        heading: "Dativ लेने वाली क्रियाएँ",
        body: [
          "कुछ आम क्रियाएँ हमेशा Dativ लेती हैं, चाहे एक ही कर्म हो: **helfen, danken, antworten, gehören, gefallen, passen, schmecken** और **wehtun**।",
        ],
        examples: ["औज़ार मास्टर कारीगर का है।", "क्या आपको खाना अच्छा लग रहा है?", "आपको कहाँ दर्द हो रहा है?"],
      },
      {
        heading: "Dativ वाले प्रीपोज़िशन",
        body: [
          "इन प्रीपोज़िशन के बाद हमेशा Dativ लगाएँ: **aus, bei, mit, nach, seit, von, zu**। कुछ अक्सर आर्टिकल से जुड़ जाते हैं: bei dem → **beim**, von dem → **vom**, zu dem → **zum**, zu der → **zur**।",
        ],
        examples: [
          "मैं बस से काम पर जाता/जाती हूँ।",
          "मैं एक साल से म्यूनिख की एक कंपनी में काम कर रहा/रही हूँ।",
          "शिफ़्ट के बाद मैं घर जाता/जाती हूँ।",
          "इलेक्ट्रीशियन एक मापने वाले उपकरण से काम करता है।",
        ],
      },
      {
        heading: "Dativ में सर्वनाम",
        body: ["ये रूप आप काम पर सबसे ज़्यादा सुनते हैं, ख़ासकर mir और Ihnen।"],
        tip: 'व्यक्ति के लिए "Wem?" पूछें। चीज़ के लिए "Wen oder was?" पूछें: वह Akkusativ है।',
      },
    ],
    explanations: [
      "helfen Dativ लेता है, और die Kollegin स्त्रीलिंग है: der Kollegin।",
      "mit हमेशा Dativ लेता है, और der Schraubenzieher पुल्लिंग है: dem Schraubenzieher।",
      "helfen Dativ लेता है। ich का Dativ mir है।",
      "प्लास्टर किसे मिलता है? बच्चे को (Wem?)। das Kind नपुंसकलिंग है: dem Kind।",
      "nach हमेशा Dativ लेता है, और die Arbeit स्त्रीलिंग है: der Arbeit।",
    ],
  },
  perfekt: {
    sections: [
      {
        heading: "Perfekt क्या है?",
        body: [
          "जब जर्मन लोग बीते समय के बारे में **बोलते** हैं, तो ज़्यादातर Perfekt इस्तेमाल करते हैं। इसके दो हिस्से होते हैं: दूसरे स्थान पर **haben** या **sein**, और आख़िर में **Partizip II**।",
          "काम पर आपको इसकी रोज़ ज़रूरत पड़ती है, जैसे हैंडओवर के समय: क्या हुआ, आपने क्या किया, मरीज़ या ग्राहक ने क्या कहा।",
        ],
        examples: ["मैंने पट्टी बदली।", "वेबर जी अच्छी तरह सोए।", "मरीज़ आज रात गिर गया।"],
      },
      {
        heading: "Partizip II कैसे बनाएँ",
        body: [
          "नियमित क्रियाओं में **ge- … -t** लगता है। कई आम अनियमित क्रियाओं में **ge- … -en** लगता है, अक्सर स्वर बदलकर, इसलिए इन्हें क्रिया के साथ सीखें। अलग होने वाली क्रियाओं में **ge** बीच में आता है। **-ieren** पर ख़त्म होने वाली क्रियाओं और **be-, ver-, er-** से शुरू होने वाली क्रियाओं में ge- बिल्कुल नहीं लगता।",
        ],
      },
      {
        heading: "haben या sein?",
        body: [
          "ज़्यादातर क्रियाएँ **haben** लेती हैं। **sein** का इस्तेमाल **एक जगह से दूसरी जगह जाने** वाली क्रियाओं (gehen, kommen, fahren, fallen) और **स्थिति बदलने** वाली क्रियाओं (aufstehen, aufwachen, einschlafen, sterben) के साथ करें। **sein**, **bleiben** और **passieren** भी sein लेते हैं।",
        ],
        examples: ["मैं बस से आया/आई।", "क्या हुआ?", "निवासी महिला 3 बजे जाग गई।", "इलेक्ट्रीशियन ने लैंप ठीक किया।"],
        tip: "पूछें: क्या कोई व्यक्ति या चीज़ A से B तक गई, या उसकी स्थिति बदली? तब sein लगाएँ। नहीं तो haben।",
      },
      {
        heading: "Perfekt में एक हैंडओवर",
        body: ["शिफ़्ट के आख़िर में एक छोटी रिपोर्ट ऐसी सुनाई देती है।"],
        examples: [
          "वेबर जी अच्छी तरह सोए। उन्होंने अपना नाश्ता खाया।",
          "10 बजे वे अकेले टॉयलेट गए।",
          "मैंने ब्लड प्रेशर नापा और रीडिंग दर्ज की।",
        ],
      },
    ],
    explanations: [
      "wechseln, haben लेता है, और ich का रूप habe है।",
      "stürzen (गिरना) एक गति है, इसलिए sein लेता है: ist gestürzt।",
      "-ieren पर ख़त्म होने वाली क्रियाओं में ge- नहीं लगता: repariert।",
      "anrufen अलग होने वाली क्रिया है, इसलिए ge बीच में आता है: angerufen।",
      "arbeiten नियमित है: ge- + arbeit + -et = gearbeitet।",
    ],
  },
  "two-way-prepositions": {
    sections: [
      {
        heading: "नौ दोतरफ़ा प्रीपोज़िशन",
        body: [
          "**in, an, auf, über, unter, vor, hinter, neben, zwischen** दो कारक (case) ले सकते हैं।",
          "**wohin?** (कहाँ को? गति) पूछें → **Akkusativ**। **wo?** (कहाँ? स्थिति) पूछें → **Dativ**।",
        ],
      },
      {
        heading: "क्रियाओं के जोड़े मदद करते हैं",
        body: [
          "गति वाली क्रियाएँ (Akkusativ): **legen, stellen, setzen, hängen** (रखना)। स्थिति वाली क्रियाएँ (Dativ): **liegen, stehen, sitzen, hängen** (कहीं होना)।",
          "छोटे रूप: in dem → **im**, an dem → **am**, in das → **ins**, an das → **ans**।",
        ],
        examples: ["बोतल मेज़ पर रख दीजिए।", "बोतल मेज़ पर रखी है।"],
        tip: "मंज़िल की ओर गति = Akkusativ। किसी जगह पर होना, या उसके अंदर घूमना = Dativ।",
      },
    ],
    explanations: [
      "legen = गति (wohin?), इसलिए Akkusativ: in den Schrank।",
      "liegen = स्थिति (wo?), इसलिए Dativ: in dem (im) Schrank।",
      "मैं कहाँ काम करता हूँ? Dativ, स्त्रीलिंग: auf der Station।",
      "कहाँ को? Akkusativ, स्त्रीलिंग: in die Kantine।",
      "स्थिति: Dativ, स्त्रीलिंग: an der Wand।",
    ],
  },
  "praeteritum-basics": {
    sections: [
      {
        heading: "war और hatte",
        body: [
          "बोलचाल में ज़्यादातर क्रियाओं के लिए Perfekt इस्तेमाल होता है। लेकिन **sein** और **haben** लगभग हमेशा Präteritum में इस्तेमाल होते हैं।",
        ],
        examples: ["कल मैं बीमार था/थी।", "हमारे पास बहुत काम था।"],
      },
      {
        heading: "मोडल क्रियाएँ: -te अंत, उमलाउट नहीं",
        body: [
          "मोडल क्रियाएँ अपना उमलाउट (Umlaut) खो देती हैं और **-te** जोड़ती हैं: können → **konnte**, müssen → **musste**, dürfen → **durfte**, wollen → **wollte**, sollen → **sollte**, mögen → **mochte**।",
          "ich और er/sie/es का रूप एक जैसा है: ich musste, er musste।",
        ],
        examples: ["मैं नहीं आ सका/सकी।", "उसे बहुत देर इंतज़ार करना पड़ा।", "हमें जल्दी जाने की अनुमति मिली।"],
        tip: "बोलचाल में: Ich bin gestern gekommen (Perfekt), लेकिन Ich war gestern da (Präteritum)।",
      },
    ],
    explanations: [
      "Präteritum में haben: ich hatte।",
      "sein, du रूप: du warst।",
      "Präteritum में müssen उमलाउट खो देता है: er musste।",
      "können → konnten (भूतकाल)। könnten, Konjunktiv II है।",
      "sein, बहुवचन: sie waren।",
    ],
  },
  "reflexive-verbs": {
    sections: [
      {
        heading: "निजवाचक सर्वनाम (reflexive pronoun)",
        body: [
          "यह सर्वनाम वापस कर्ता की ओर इशारा करता है। यह Akkusativ सर्वनाम जैसा ही है, सिवाय er, sie, es और Sie के लिए **sich** के।",
        ],
      },
      {
        heading: "आम निजवाचक क्रियाएँ",
        body: [
          "इन्हें **sich** के साथ सीखें: sich anziehen (कपड़े पहनना), sich beeilen (जल्दी करना), sich erinnern an (याद करना), sich freuen auf/über (किसी चीज़ का इंतज़ार करना / ख़ुश होना), sich fühlen (महसूस करना), sich melden (संपर्क करना / बताना), sich vorstellen (अपना परिचय देना)।",
        ],
        examples: [
          "आज आप कैसा महसूस कर रहे हैं?",
          "मैं अपना छोटा-सा परिचय देता/देती हूँ।",
          "अगर आपको दर्द हो तो कृपया हमें बताइए।",
        ],
        tip: "जब वाक्य में कोई और कर्म भी हो, तो Dativ सर्वनाम लगाएँ: Ich wasche mir die Hände।",
      },
    ],
    explanations: [
      "ich → mich।",
      "er (der Patient) → sich।",
      "wir का निजवाचक सर्वनाम uns है।",
      "औपचारिक Sie → sich।",
      "किसी और कर्म (die Hände) के साथ Dativ लगाएँ: mir।",
    ],
  },
  "weil-dass-wenn": {
    sections: [
      {
        heading: "क्रिया आख़िर में",
        body: [
          "आश्रित उपवाक्य (subordinate clause) **weil** (क्योंकि), **dass** (कि), **wenn** (अगर/जब), **ob** (कि क्या) या **als** (जब, भूतकाल में) जैसे शब्द से शुरू होता है। **बदली हुई क्रिया आख़िर में जाती है**, और उससे पहले कॉमा लगता है।",
        ],
        examples: [
          "मैं देर से आऊँगा/आऊँगी क्योंकि बस लेट है।",
          "मुझे लगता है कि आज उसकी छुट्टी है।",
          "अगर आपके कोई सवाल हों, तो मुझे फ़ोन कीजिए।",
          "मुझे नहीं पता कि उसके पास समय है या नहीं।",
        ],
      },
      {
        heading: "अलग होने वाली और मोडल क्रियाएँ",
        body: [
          "अलग होने वाली क्रिया आख़िर में फिर से जुड़ जाती है: …, weil ich früh **aufstehe**।",
          "मोडल या Perfekt के साथ, बदली हुई क्रिया बिल्कुल आख़िरी शब्द होती है: …, weil ich arbeiten **muss**। …, weil ich krank gewesen **bin**।",
          "अगर आश्रित उपवाक्य पहले आए, तो मुख्य वाक्य क्रिया से शुरू होता है: **Wenn** es regnet, **nehme** ich den Bus।",
        ],
        tip: "weil और denn दोनों का मतलब क्योंकि है, लेकिन denn के बाद शब्द-क्रम सामान्य रहता है: …, denn ich bin krank।",
      },
    ],
    explanations: [
      "weil के बाद क्रिया आख़िर में जाती है: weil ich krank bin।",
      "dass बदली हुई क्रिया को आख़िर में भेजता है: dass du morgen kommst।",
      "आश्रित उपवाक्य पहला स्थान है, इसलिए क्रिया तुरंत बाद आती है: rufe ich dich an।",
      "आश्रित उपवाक्य में हाँ/ना वाले सवाल के लिए ob (कि क्या) लगाएँ।",
      "मोडल क्रिया बदली हुई है और आख़िर में जाती है: arbeiten muss।",
    ],
  },
  comparison: {
    sections: [
      {
        heading: "तुलनात्मक और सर्वोत्तम (Komparativ, Superlativ)",
        body: [
          "तुलनात्मक: **-er** जोड़ें और **als** (से) लगाएँ। सर्वोत्तम: **am** + विशेषण + **-sten**।",
          "कई छोटे विशेषणों में उमलाउट लगता है: alt → **ä**lter, groß → gr**ö**ßer, jung → j**ü**nger, warm → w**ä**rmer।",
          "बराबरी के लिए **so … wie** लगाएँ: Sie ist so alt wie ich।",
        ],
      },
      {
        heading: "काम पर",
        body: ["-t, -d, -z या -s पर ख़त्म होने वाले विशेषणों में **-esten** लगता है: am ältesten, am kürzesten।"],
        examples: [
          "सुबह की शिफ़्ट शाम की शिफ़्ट से ज़्यादा थकाने वाली है।",
          "मुझे टीम में काम करना ज़्यादा पसंद है।",
          "यह उपकरण सबसे सुरक्षित है।",
        ],
        tip: "कभी mehr schnell न कहें। जर्मन में हमेशा -er जुड़ता है: schneller, interessanter।",
      },
    ],
    explanations: [
      "groß → größer (उमलाउट के साथ)।",
      "gern → lieber → am liebsten।",
      "gut → besser → am besten।",
      "बराबरी: so … wie।",
      "viel → mehr → am meisten।",
    ],
  },
  "adjective-endings": {
    sections: [
      {
        heading: "संज्ञा के बाद कोई अंत नहीं",
        body: [
          "अगर विशेषण sein या werden के बाद आए, तो उसका **कोई अंत नहीं** होता: Der Kollege ist **neu**।",
          "संज्ञा से पहले उसे अंत चाहिए: der **neue** Kollege।",
        ],
      },
      {
        heading: "der, die, das के बाद: ज़्यादातर -e या -en",
        body: ["निश्चित आर्टिकल के बाद, नीचे दिए पाँच रूपों में अंत **-e** है और बाक़ी सब जगह **-en**।"],
      },
      {
        heading: "ein, eine के बाद: विशेषण लिंग दिखाता है",
        body: [
          "तीन जगह ein का कोई अंत नहीं होता, इसलिए यह काम **विशेषण** करता है: ein neu**er** Kollege (der), ein neu**es** Bett (das)।",
        ],
        tip: "किसी न किसी को लिंग दिखाना होता है: अगर आर्टिकल नहीं दिखाता (ein), तो विशेषण दिखाता है (neuer, neues)।",
      },
    ],
    explanations: [
      "der + Nominativ पुल्लिंग: der neue Dienstplan।",
      "Akkusativ पुल्लिंग: einen neuen Kollegen।",
      "ein + नपुंसकलिंग: विशेषण -es से लिंग दिखाता है: ein modernes Gerät।",
      "dem (Dativ) के बाद अंत -en है।",
      "sein के बाद विशेषण का कोई अंत नहीं होता।",
    ],
  },
  praeteritum: {
    sections: [
      {
        heading: "नियमित क्रियाएँ: मूल + -te",
        body: [
          "नियमित क्रियाएँ मूल में **-te** जोड़ती हैं, साथ में व्यक्ति का अंत। ich और er/sie/es एक जैसे दिखते हैं।",
          "-t या -d पर ख़त्म होने वाले मूल में अतिरिक्त e लगता है: arbeit**ete**, red**ete**।",
        ],
      },
      {
        heading: "अनियमित क्रियाएँ अपना स्वर बदलती हैं",
        body: [
          "अनियमित क्रियाएँ मूल बदलती हैं और **-te नहीं** जोड़तीं। ich और er/sie/es का **कोई अंत नहीं** होता: ich ging, er ging; wir gingen।",
        ],
        examples: ["दोपहर 2 बजे डॉक्टर आईं और उन्होंने घाव देखा।"],
        tip: "Präteritum को ज़्यादातर पढ़ते समय पहचानना होता है। बोलचाल में ज़्यादातर क्रियाओं के लिए Perfekt ठीक है।",
      },
    ],
    explanations: [
      "schlafen अनियमित है: er schlief।",
      "अतिरिक्त e वाली नियमित क्रिया, wir रूप: wir arbeiteten।",
      "geben → gab (अनियमित, sie/वह के लिए कोई अंत नहीं)।",
      "wissen → wusste (मिश्रित क्रिया: स्वर बदलाव + -te)।",
      "kommen → kam, बहुवचन: sie kamen।",
    ],
  },
  "konjunktiv-ii": {
    sections: [
      {
        heading: "ज़रूरी रूप",
        body: [
          "ज़्यादातर क्रियाओं के लिए **würde + इनफ़िनिटिव** लगाएँ: Ich würde gern helfen।",
          "sein, haben और मोडल क्रियाओं के लिए उनके अपने रूप इस्तेमाल करें।",
        ],
      },
      {
        heading: "कब इस्तेमाल करें",
        body: ["**विनम्र अनुरोध**, **इच्छाएँ**, **सलाह** और **काल्पनिक शर्तें** (जो बातें सच नहीं हैं)।"],
        examples: [
          "क्या आप प्लीज़ मेरी मदद कर सकेंगे?",
          "मुझे एक अपॉइंटमेंट चाहिए।",
          "आपको ज़्यादा पीना चाहिए।",
          "अगर मेरे पास ज़्यादा समय होता, तो मैं एक कोर्स करता/करती।",
          "मैं वार्ड मैनेजर बनना चाहूँगा/चाहूँगी।",
        ],
        tip: "फ़ोन पर और काम पर Könnten Sie…? और Würden Sie…?, Können Sie…? से कहीं ज़्यादा विनम्र लगते हैं।",
      },
    ],
    explanations: [
      "विनम्र अनुरोध: Könnten Sie…?",
      "haben के साथ काल्पनिक शर्त: hätte।",
      "विनम्र इच्छा: Ich hätte gern…",
      "सलाह: würde + इनफ़िनिटिव।",
      "Konjunktiv II में sein: wäre।",
    ],
  },
  "relative-clauses": {
    sections: [
      {
        heading: "लिंग संज्ञा से, कारक उपवाक्य से",
        body: [
          "संबंधवाचक सर्वनाम (relative pronoun) अपना **लिंग और वचन** उस संज्ञा से लेता है जिसके बारे में बताता है, और अपना **कारक** संबंधवाचक उपवाक्य में अपने काम से। क्रिया आख़िर में जाती है।",
        ],
      },
      {
        heading: "उदाहरण",
        body: ["प्रीपोज़िशन हो तो प्रीपोज़िशन पहले आता है: die Kollegin, **mit der** ich arbeite।"],
        examples: [
          "जो मरीज़ कमरा 3 में है, उसे बुख़ार है।",
          "यह वह उपकरण है जो मैंने कल ठीक किया।",
          "जिस सहकर्मी को तुम ढूँढ रहे हो, वह ब्रेक पर है।",
          "जिस मरीज़ को मैं खाना ला रहा/रही हूँ, वह 90 साल की है।",
          "जिन बच्चों की हम मदद करते हैं, …",
        ],
        tip: "पूछें: सर्वनाम अपने उपवाक्य में क्या काम कर रहा है? कर्ता → Nominativ। कर्म → Akkusativ। helfen, danken, mit… के बाद → Dativ।",
      },
    ],
    explanations: [
      "स्त्रीलिंग, उपवाक्य का कर्ता: die।",
      "पुल्लिंग, suchen का कर्म (Akkusativ): den।",
      "mit, Dativ लेता है; पुल्लिंग: mit dem।",
      "helfen, Dativ लेता है; बहुवचन Dativ: denen।",
      "नपुंसकलिंग, कर्ता: das।",
    ],
  },
  passive: {
    sections: [
      {
        heading: "werden + Partizip II",
        body: [
          "वर्तमान कर्मवाच्य (passive) = **werden** (बदला हुआ) + आख़िर में **Partizip II**। कर्तृवाच्य वाक्य का कर्म, कर्ता बन जाता है।",
          "कौन करता है, यह बताने के लिए **von** + Dativ लगाएँ। अक्सर इसे छोड़ दिया जाता है।",
        ],
      },
      {
        heading: "यह कहाँ दिखता है",
        body: ["निर्देशों, प्रक्रियाओं और बोर्डों पर अक्सर कर्मवाच्य होता है।"],
        examples: [
          "यहाँ धूम्रपान नहीं किया जाता।",
          "मरीज़ों को 7 बजे जगाया जाता है।",
          "काम से पहले केबल बंद की जाती है।",
        ],
        tip: "werden के तीन काम हैं: बनना (Ich werde Pflegefachkraft), भविष्य (Ich werde kommen) और कर्मवाच्य (Es wird gemacht)।",
      },
    ],
    explanations: [
      "एकवचन कर्ता: wird + Partizip II।",
      "कर्मवाच्य में आख़िर में Partizip II चाहिए: gemacht।",
      "वर्तमान, एकवचन: wird geprüft।",
      "बहुवचन कर्ता: werden।",
      "करने वाला व्यक्ति: von + Dativ (von der Ärztin)।",
    ],
  },
  "infinitive-zu": {
    sections: [
      {
        heading: "आख़िर में zu + इनफ़िनिटिव",
        body: [
          "**versuchen, vergessen, anfangen, aufhören, vorhaben** जैसी क्रियाओं और **Es ist wichtig / Ich habe keine Lust / Ich habe Zeit** जैसे वाक्यांशों के बाद दूसरी क्रिया **zu** के साथ आख़िर में जाती है।",
          "अलग होने वाली क्रियाओं में zu बीच में जाता है: an**zu**rufen, auf**zu**räumen।",
          "मोडल क्रियाओं के साथ कभी zu नहीं लगता: Ich muss arbeiten।",
        ],
        examples: [
          "मैं समय पर आने की कोशिश करता/करती हूँ।",
          "गोलियाँ लेना मत भूलिए।",
          "हाथों को डिसइंफ़ेक्ट करना ज़रूरी है।",
          "मेरा डॉक्टर को फ़ोन करने का इरादा है।",
        ],
      },
      {
        heading: "um … zu: ताकि / के लिए",
        body: [
          "**um … zu** बताता है कि आप कुछ क्यों करते हैं। इसे तब लगाएँ जब दोनों हिस्सों का **कर्ता एक ही** हो। नहीं तो **damit** लगाएँ।",
        ],
        examples: [
          "मैं जर्मनी में काम करने के लिए जर्मन सीख रहा/रही हूँ।",
          "मैं धीरे-धीरे समझाता/समझाती हूँ ताकि मरीज़ समझ सके।",
        ],
        tip: "Ich gehe zur Apotheke, um Medikamente zu holen। यह नहीं: …, für Medikamente holen।",
      },
    ],
    explanations: [
      "अलग होने वाली क्रिया: zu बीच में जाता है: anzurufen।",
      "मोडल क्रियाओं के साथ कभी zu नहीं लगता।",
      "एक ही कर्ता, उद्देश्य: um … zu।",
      "अलग-अलग कर्ता (ich / alle): damit।",
      "Es ist verboten के बाद zu + इनफ़िनिटिव लगाएँ।",
    ],
  },
  connectors: {
    sections: [
      {
        heading: "क्रिया आख़िर में: obwohl, damit, nachdem, bevor",
        body: [
          "ये weil की तरह आश्रित उपवाक्य शुरू करते हैं: क्रिया आख़िर में जाती है।",
          "**obwohl** = हालाँकि, **damit** = ताकि, **bevor** = से पहले, **nachdem** = के बाद, **während** = जबकि / के दौरान।",
        ],
        examples: ["मैं थका हुआ/थकी हुई हूँ, फिर भी काम पर जाता/जाती हूँ।", "जाने से पहले, कृपया यहाँ साइन कीजिए।"],
      },
      {
        heading: "क्रिया दूसरे स्थान पर: deshalb, trotzdem, dann, sonst",
        body: [
          "ये क्रियाविशेषण (adverb) हैं। ये **पहला स्थान** लेते हैं, इसलिए **क्रिया तुरंत बाद** आती है, फिर कर्ता।",
          "**deshalb / deswegen** = इसलिए, **trotzdem** = फिर भी, **sonst** = वरना।",
        ],
        examples: [
          "मैं बीमार हूँ, इसलिए घर पर रह रहा/रही हूँ।",
          "मैं थका हुआ/थकी हुई हूँ। फिर भी काम पर जा रहा/रही हूँ।",
          "जल्दी करो, वरना हमारी बस छूट जाएगी।",
        ],
        tip: "weil → कारण, क्रिया आख़िर में। deshalb → नतीजा, क्रिया तुरंत बाद। एक ही बात, अलग शब्द-क्रम।",
      },
    ],
    explanations: [
      "obwohl क्रिया को आख़िर में भेजता है।",
      "deshalb पहला स्थान लेता है, इसलिए क्रिया बाद में आती है: kam ich।",
      "trotzdem = फिर भी, उसके बाद क्रिया: Trotzdem gehen wir…",
      "bevor = से पहले; क्रिया आख़िर में: bevor Sie … berühren।",
      "sonst = वरना; क्रिया तुरंत बाद आती है: sonst wirst du nass।",
    ],
  },
  "verbs-prepositions": {
    sections: [
      {
        heading: "तय जोड़े",
        body: ["प्रीपोज़िशन तय होता है और वही कारक तय करता है। क्रिया + प्रीपोज़िशन + कारक साथ में सीखें।"],
      },
      {
        heading: "da- और wo- वाले शब्द",
        body: [
          "चीज़ों के लिए, प्रीपोज़िशन + उसे की जगह **da + प्रीपोज़िशन** लगाएँ; सवालों के लिए **wo + प्रीपोज़िशन**। स्वर से पहले **r** जोड़ें: dar**auf**, wor**auf**।",
          "लोगों के लिए प्रीपोज़िशन रखें और सर्वनाम लगाएँ: Auf **wen** wartest du? Ich warte auf **ihn**।",
        ],
        examples: ["आप किसका इंतज़ार कर रहे हैं? – मैं उसी का इंतज़ार कर रहा/रही हूँ।", "मैं इसे संभाल लूँगा/लूँगी।"],
        tip: "Ich kümmere mich darum काम पर सबसे काम के वाक्यों में से एक है: मैं इसे संभाल लूँगा।",
      },
    ],
    explanations: [
      "warten auf + Akkusativ।",
      "sich kümmern um + Akkusativ।",
      "Angst haben vor + Dativ।",
      "denken an → प्रश्नवाचक शब्द woran।",
      "चीज़ के लिए: da(r) + प्रीपोज़िशन: darauf।",
    ],
  },
  genitive: {
    sections: [
      {
        heading: "रूप",
        body: [
          "पुल्लिंग और नपुंसकलिंग संज्ञाओं में **-s** या **-es** लगता है: des Arzt**es**, des Kind**es**, des Plan**s**। कुछ पुल्लिंग संज्ञाओं में इसकी जगह -n लगता है: des Patient**en**, des Kolleg**en**।",
        ],
      },
      {
        heading: "संबंध और प्रीपोज़िशन",
        body: [
          "बोलचाल में जर्मन लोग अक्सर इसकी जगह **von + Dativ** इस्तेमाल करते हैं: die Akte **vom** Patienten। लिखते समय Genitiv इस्तेमाल करें।",
          "Genitiv वाले प्रीपोज़िशन: **wegen** (की वजह से), **während** (के दौरान), **trotz** (के बावजूद), **innerhalb / außerhalb** (के अंदर / के बाहर)।",
        ],
        examples: [
          "मरीज़ की फ़ाइल दफ़्तर में है।",
          "हड़ताल की वजह से कोई बस नहीं चल रही।",
          "शिफ़्ट के दौरान फ़ोन पर बात नहीं कर सकते।",
        ],
        tip: "नामों में बिना अपॉस्ट्रॉफ़ी के सिर्फ़ -s लगता है: Annas Dienstplan, Peters Auto।",
      },
    ],
    explanations: [
      "स्त्रीलिंग Genitiv: der Chefin।",
      "wegen = की वजह से।",
      "Patient में Nominativ को छोड़कर सभी कारकों में -en लगता है: des Patienten।",
      "während = के दौरान।",
      "नामों में बिना अपॉस्ट्रॉफ़ी के -s लगता है: Annas Termin।",
    ],
  },
  futur: {
    sections: [
      {
        heading: "समय-सूचक शब्द के साथ वर्तमान काल",
        body: [
          "समय बताने वाले शब्द के साथ आमतौर पर वर्तमान काल काफ़ी है: Ich **arbeite morgen**। Nächste Woche **fange** ich **an**।",
        ],
      },
      {
        heading: "werden + इनफ़िनिटिव",
        body: ["वादों, अनुमानों और जब समय साफ़ न हो, तब **werden** (बदला हुआ) + **आख़िर में इनफ़िनिटिव** लगाएँ।"],
        examples: ["डॉक्टर थोड़ी देर में आएँगी।", "मैं इसे संभाल लूँगा/लूँगी।"],
        tip: "Ich will = मैं चाहता हूँ (मैं करूँगा नहीं)। मैं करूँगा = Ich werde।",
      },
    ],
    explanations: [
      "भविष्य / वादा: ich werde।",
      "werden का du रूप: du wirst।",
      "werden + आख़िर में इनफ़िनिटिव: anrufen।",
      "wollen = चाहना। भविष्य काल में werden लगता है।",
      "समय-सूचक शब्द के साथ वर्तमान काल काफ़ी है: Morgen habe ich Spätdienst।",
    ],
  },
  "passive-all": {
    sections: [
      {
        heading: "काल (tenses)",
        body: [
          "कर्मवाच्य हमेशा **werden + Partizip II** होता है। सिर्फ़ werden बदलता है। Perfekt में werden का Partizip **worden** होता है (geworden नहीं)।",
        ],
      },
      {
        heading: "प्रक्रिया या नतीजा?",
        body: [
          "**werden** + P II प्रक्रिया बताता है: Die Tür **wird** geschlossen (कोई उसे बंद कर रहा है)।",
          "**sein** + P II नतीजा, यानी स्थिति बताता है: Die Tür **ist** geschlossen (वह अब बंद है)।",
        ],
        examples: ["दवाइयाँ ठंडी जगह पर रखी जानी चाहिए।", "ग़लती की सूचना तुरंत दी गई।", "सिस्टम पहले से बंद है।"],
        tip: "रिपोर्ट और दस्तावेज़ों में Präteritum कर्मवाच्य सामान्य है: Der Verband wurde gewechselt।",
      },
    ],
    explanations: [
      "भूतकाल (gestern): wurde + Partizip II।",
      "कर्मवाच्य Perfekt में worden लगाएँ।",
      "मोडल + Partizip II + werden।",
      "नतीजा/स्थिति: sein + Partizip II।",
      "भूतकाल में मोडल क्रिया: konnte … entlassen werden।",
    ],
  },
  plusquamperfekt: {
    sections: [
      {
        heading: "रूप",
        body: [
          "यह Perfekt ही है, लेकिन **haben** और **sein** Präteritum में: **hatte** या **war** + Partizip II।",
          "war उन्हीं क्रियाओं के साथ लगाएँ जो Perfekt में sein लेती हैं (गति, स्थिति बदलना)।",
        ],
      },
      {
        heading: "nachdem के साथ",
        body: [
          "यह अक्सर **nachdem** (के बाद) के साथ आता है: पहले वाला काम Plusquamperfekt में, बाद वाला Präteritum या Perfekt में।",
        ],
        examples: ["हैंडओवर कर लेने के बाद मैं घर चला/चली गया/गई।", "जब डॉक्टर आए, तब तक मरीज़ सो चुका था।"],
        tip: "घटनाओं का क्रम देखें: जो पहले हुआ, उसे Plusquamperfekt मिलता है।",
      },
    ],
    explanations: [
      "essen, haben लेता है: hatte gegessen।",
      "abfahren, sein लेता है: war abgefahren।",
      "Plusquamperfekt (geschrieben hatte) पहले वाले काम को दिखाता है।",
      "prüfen, haben लेता है: hatten geprüft।",
      "kommen, sein लेता है: war gekommen।",
    ],
  },
  "konjunktiv-ii-past": {
    sections: [
      {
        heading: "रूप",
        body: ["**hätte** या **wäre** + Partizip II। wäre उन क्रियाओं के साथ लगाएँ जो Perfekt में sein लेती हैं।"],
        examples: ["अगर मुझे यह पता होता, तो मैं पहले आ जाता/जाती।", "मैं और देर तक सोना चाहता/चाहती था/थी।"],
      },
      {
        heading: "मोडल क्रियाओं के साथ: दोहरा इनफ़िनिटिव",
        body: [
          "मोडल क्रिया के साथ **hätte + इनफ़िनिटिव + मोडल का इनफ़िनिटिव** लगाएँ: hätte anrufen **sollen**, hätte helfen **können**।",
          '"करना चाहिए था", "कर सकते थे" और "करना पड़ता" ऐसे कहा जाता है।',
        ],
        examples: ["आपको मुझे पहले बताना चाहिए था।", "हम इस समस्या से बच सकते थे।"],
        tip: "काम पर फ़ीडबैक और समीक्षा के लिए काम का है: Was hätten wir besser machen können?",
      },
    ],
    explanations: [
      "haben, haben लेता है: hätte gehabt।",
      "kommen, sein लेता है: wäre gekommen।",
      "दोहरा इनफ़िनिटिव: hättest anrufen sollen।",
      "hätte + इनफ़िनिटिव + können = कर सकते थे।",
      "mitkommen, sein लेता है: wäre mitgekommen।",
    ],
  },
  "konjunktiv-i": {
    sections: [
      {
        heading: "जो रूप आपको दिखेंगे",
        body: [
          "Konjunktiv I में इनफ़िनिटिव का मूल + **-e** लगता है। असल में आपको ज़्यादातर **er/sie/es** वाला रूप दिखता है।",
          "अगर Konjunktiv I का रूप सामान्य वर्तमान जैसा दिखे (sie haben → sie haben), तो जर्मन में उसकी जगह Konjunktiv II इस्तेमाल होता है (sie hätten)।",
        ],
      },
      {
        heading: "भूतकाल",
        body: ["भूतकाल के लिए **sei / habe + Partizip II** लगाएँ।"],
        examples: ["मरीज़ बताता है कि वह कल गिर गया था।", "कंपनी सूचित करती है कि डिलीवरी में देरी हुई है।"],
        tip: "ज़्यादातर आपको इसे समझना ही होता है। रोज़ की बोलचाल में जर्मन लोग कहते हैं: Er sagt, dass er krank ist।",
      },
    ],
    explanations: [
      "haben का Konjunktiv I (er): habe।",
      "sein का Konjunktiv I: sei।",
      "भूतकाल की अप्रत्यक्ष बात: habe + Partizip II।",
      "यह किसी और की कही बात दिखाता है, उस दावे से दूरी रखते हुए।",
      "जब Konjunktiv I सामान्य रूप जैसा दिखे, तो Konjunktiv II लगाएँ: hätten।",
    ],
  },
  participles: {
    sections: [
      {
        heading: "Partizip I और Partizip II",
        body: [
          "**Partizip I** = इनफ़िनिटिव + **d**: जो अभी हो रहा है (कर्तृवाच्य)। schlafen → das schlafen**d**e Kind।",
          "**Partizip II** = जो किया जा चुका है या पूरा हो गया है (अक्सर कर्मवाच्य)। operieren → der operiert**e** Patient।",
          "दोनों में सामान्य विशेषण वाले अंत लगते हैं।",
        ],
      },
      {
        heading: "लंबे वाक्यांश",
        body: ["अतिरिक्त जानकारी **आर्टिकल और Partizip के बीच** आती है। इसे संज्ञा से शुरू करके पीछे की ओर पढ़ें।"],
        examples: [
          "वह मरीज़ जिसका कल ऑपरेशन हुआ",
          "वे दस्तावेज़ जो हफ़्तों से ग़ायब हैं",
          "इलेक्ट्रीशियन द्वारा जाँचा गया उपकरण",
        ],
        tip: "इसे समझने के लिए संबंधवाचक उपवाक्य में बदलें: der Patient, der gestern operiert wurde।",
      },
    ],
    explanations: [
      "अभी हो रहा है, कर्तृवाच्य: Partizip I, kochende।",
      "पूरा हुआ, कर्मवाच्य: Partizip II, reparierten।",
      "gestern के साथ Partizip II: कल भर्ती हुआ।",
      "Partizip I = जारी, कर्तृवाच्य: die schnell steigen।",
      "विशेषण अंत के साथ Partizip I: funktionierende।",
    ],
  },
  "two-part-connectors": {
    sections: [
      {
        heading: "जोड़े",
        body: ["ये जोड़े शब्दों या पूरे वाक्यों को जोड़ते हैं। B2 के लिखने और बोलने वाले टेस्ट में ये आम हैं।"],
      },
      {
        heading: "je … desto",
        body: [
          "**je** + तुलनात्मक एक आश्रित उपवाक्य शुरू करता है (क्रिया आख़िर में)। **desto / umso** + तुलनात्मक के बाद क्रिया आती है।",
        ],
        examples: [
          "मैं जितना ज़्यादा अभ्यास करता/करती हूँ, उतना बेहतर बोलता/बोलती हूँ।",
          "हम जितनी जल्दी शुरू करेंगे, उतनी जल्दी ख़त्म होंगे।",
        ],
        tip: 'weder … noch का मतलब पहले से ही "नहीं" है। nicht न जोड़ें: Ich habe weder Zeit noch Lust।',
      },
    ],
    explanations: [
      "न … न = weder … noch।",
      "je … desto + तुलनात्मक।",
      "nicht nur … sondern auch।",
      "या तो … या = entweder … oder।",
      "zwar … aber: माना कि … लेकिन।",
    ],
  },
  nominalisation: {
    sections: [
      {
        heading: "आम पैटर्न",
        body: [
          "**-ung** पर ख़त्म होने वाली संज्ञाएँ हमेशा स्त्रीलिंग होती हैं। संज्ञा की तरह इस्तेमाल होने वाले इनफ़िनिटिव हमेशा नपुंसकलिंग होते हैं।",
        ],
      },
      {
        heading: "वाक्य से संज्ञा-वाक्यांश तक",
        body: ["रिपोर्ट में पूरा उपवाक्य अक्सर संज्ञा-वाक्यांश बन जाता है। क्रिया का कर्म Genitiv बन जाता है।"],
        examples: ["ब्लड प्रेशर का नापना", "मरीज़ के भर्ती होने के बाद…", "बारिश की वजह से…"],
        tip: "B2 और C1 लेखन में एक-दो संज्ञा-वाक्यांश आपके टेक्स्ट को ज़्यादा औपचारिक बनाते हैं। बहुत ज़्यादा हों तो पढ़ना मुश्किल हो जाता है।",
      },
    ],
    explanations: [
      "-ung संज्ञाएँ स्त्रीलिंग हैं: die Versorgung।",
      "मूल से बनी संज्ञा: der Anruf।",
      "prüfen → die Prüfung; कर्म Genitiv बन जाता है: des Geräts।",
      "संज्ञा की तरह इस्तेमाल होने वाले इनफ़िनिटिव नपुंसकलिंग हैं: das Waschen।",
      "helfen → die Hilfe।",
    ],
  },
  "modal-particles": {
    sections: [
      {
        heading: "सबसे आम",
        body: ["ये शब्द (Partikeln) बिना ज़ोर के बोले जाते हैं और आमतौर पर क्रिया और सर्वनामों के बाद आते हैं।"],
      },
      {
        heading: "दोस्ताना लगने के लिए इनका इस्तेमाल करें",
        body: [
          "इनके बिना जर्मन रूखी लग सकती है। तुलना करें: Setzen Sie sich। → Setzen Sie sich **doch**। दूसरा वाक्य एक न्योता है।",
          '**doch** नकारात्मक सवाल का "हाँ" वाला जवाब भी है: Kommst du nicht? – **Doch!** (हाँ, आ रहा हूँ!)',
        ],
        examples: ["क्या आप ज़रा एक नज़र देख सकते हैं?", "तो हुआ क्या?", "चिंता मत कीजिए, सब ठीक हो जाएगा।"],
        tip: "सहकर्मियों से बातचीत में इन्हें ध्यान से सुनें और दोहराएँ। इनका अनुवाद मुश्किल है, लेकिन नक़ल करना आसान।",
      },
    ],
    explanations: [
      "mal अनुरोध को नरम बनाता है।",
      'doch नकारात्मक सवाल का जवाब "हाँ" में देता है।',
      "सवालों में denn दिलचस्पी दिखाता है।",
      "schon भरोसा दिलाता है: आप कर लेंगे।",
      "halt / eben: बस ऐसा ही है।",
    ],
  },
  "nominal-style": {
    sections: [
      {
        heading: "क्रिया-शैली बनाम संज्ञा-शैली",
        body: [
          "बोलचाल में **क्रियाएँ और उपवाक्य** इस्तेमाल होते हैं। सरकारी पत्र, दिशानिर्देश और रिपोर्ट **संज्ञाएँ और प्रीपोज़िशन** इस्तेमाल करते हैं।",
          "C1 पर आपको दोनों ओर बदल पाना चाहिए: संज्ञा-शैली समझना, और औपचारिक लेखन में उसका इस्तेमाल करना।",
        ],
      },
      {
        heading: "उपवाक्यों की जगह लेने वाले प्रीपोज़िशन",
        body: [
          "wenn → **bei**, nachdem → **nach**, bevor → **vor**, weil → **wegen / aufgrund**, obwohl → **trotz**, damit / um zu → **zur / zum**, während → **während**।",
        ],
        examples: [
          "कोई सवाल हो तो कृपया वार्ड मैनेजर से संपर्क करें।",
          "संक्रमण से बचाव के लिए दस्ताने पहनने ज़रूरी हैं।",
        ],
        tip: "भारी वाक्य पढ़ने के लिए हर संज्ञा को वापस क्रिया में बदलें: Abgabe → abgeben, Sicherung → sichern।",
      },
    ],
    explanations: [
      "nachdem → nach; entlassen → die Entlassung; कर्म → Genitiv।",
      "weil → aufgrund / wegen + Genitiv।",
      "wenn → bei।",
      "zur + संज्ञा, um … zu / damit (उद्देश्य) की जगह लेता है।",
      "trotz ↔ obwohl।",
    ],
  },
  "passive-alternatives": {
    sections: [
      {
        heading: "तीन विकल्प",
        body: ["ये आपको निर्देशों, दिशानिर्देशों और सरकारी पत्रों में मिलेंगे।"],
      },
      {
        heading: "sein + zu: ज़रूरी है या हो सकता है?",
        body: [
          "नियमों और निर्देशों में **sein + zu** का मतलब आमतौर पर **ज़रूरी है** होता है, और दूसरे संदर्भों में **हो सकता है**। संदर्भ तय करता है।",
        ],
        examples: [
          "आवेदन शुक्रवार तक जमा करना ज़रूरी है।",
          "दर्द का अच्छी तरह इलाज किया जा सकता है।",
          "ग़लती आसानी से ठीक की जा सकती है।",
        ],
        tip: "निर्देशों में ist zu … = आपको करना ही है। इसे नियम की तरह पढ़ें।",
      },
    ],
    explanations: [
      "sich lassen + इनफ़िनिटिव = किया जा सकता है।",
      "नियमों में sein + zu का मतलब ज़रूरी है।",
      "-bar = किया जा सकता है: reparierbar।",
      "sich lassen = kann … werden।",
      "zu के साथ अलग होने वाली क्रिया: abzugeben।",
    ],
  },
  "extended-attributes": {
    sections: [
      {
        heading: "ये कैसे बनते हैं",
        body: [
          "आर्टिकल … [अतिरिक्त जानकारी] … अंत वाला Partizip … **संज्ञा**। आर्टिकल और संज्ञा एक-दूसरे से काफ़ी दूर हो सकते हैं।",
          "इसे इस क्रम में पढ़ें: 1) आर्टिकल + संज्ञा, 2) Partizip, 3) बाक़ी।",
        ],
        examples: [
          "क्लिनिक द्वारा नए लागू किए गए नियम",
          "वह मरीज़ जो तीन दिन से दर्द की शिकायत कर रहा है",
          "एक काम जिसे हल करना बहुत मुश्किल है",
        ],
      },
      {
        heading: "संबंधवाचक उपवाक्य में खोलना",
        body: ["zu + Partizip I (zu beachtend) का मतलब है करना ज़रूरी है / किया जा सकता है, sein + zu की तरह।"],
        tip: "अपने लेखन में एक छोटा attribute ठीक है। उससे लंबी किसी चीज़ के लिए संबंधवाचक उपवाक्य ज़्यादा साफ़ है।",
      },
    ],
    explanations: [
      "Partizip II, कर्मवाच्य: डॉक्टर द्वारा लिखी गई दवा।",
      "zu + Partizip I = अभी करना बाक़ी है।",
      "der … Techniker; im zweiten Stock arbeitende, attribute है।",
      "Partizip I = जारी, कर्तृवाच्य: der seit Jahren wächst।",
      "कर्मवाच्य, पूरा हुआ: अंत वाला Partizip II: entnommenen।",
    ],
  },
  funktionsverbgefuege: {
    sections: [
      {
        heading: "आम वाक्यांश",
        body: ["अर्थ **संज्ञा** में होता है; क्रिया लगभग ख़ाली होती है। इन्हें तय वाक्यांशों की तरह सीखें।"],
      },
      {
        heading: "संदर्भ में",
        body: ["ये सरकारी पत्रों, अनुबंधों, मीटिंग और C1 लेखन कार्यों में आम हैं।"],
        examples: [
          "क्लिनिक आपको एक फ़्लैट उपलब्ध कराता है।",
          "यह नौकरी मेरे लिए कोई विकल्प नहीं है।",
          "नया नियम 1 जनवरी से लागू होता है।",
        ],
        tip: "इन्हें औपचारिक ईमेल और निबंधों में इस्तेमाल करें। बोलचाल में साधारण क्रिया आमतौर पर ज़्यादा स्वाभाविक लगती है।",
      },
    ],
    explanations: [
      "eine Entscheidung treffen।",
      "zur Verfügung stellen = उपलब्ध कराना।",
      "in Frage kommen = विकल्प होना; nicht → सवाल ही नहीं।",
      "zur Sprache bringen = कोई विषय उठाना।",
      "in Anspruch nehmen = लाभ उठाना, nutzen।",
    ],
  },
  cohesion: {
    sections: [
      {
        heading: "अपने तर्क को व्यवस्थित करें",
        body: ["इनमें से ज़्यादातर पहला स्थान लेते हैं, इसलिए क्रिया तुरंत बाद आती है: Darüber hinaus **ist** …"],
      },
      {
        heading: "दोहराने की जगह पीछे की ओर इशारा करें",
        body: [
          "कही गई बात की ओर इशारा करने के लिए सर्वनाम, **dies / diese** और da- वाले शब्द इस्तेमाल करें। संज्ञाएँ बदलते रहें: der Patient → der 80-Jährige → er।",
        ],
        examples: [
          "कई क्लिनिक स्टाफ़ ढूँढ रहे हैं। इससे इंतज़ार का समय लंबा हो जाता है।",
          "डिजिटलीकरण समय बचाता है। दूसरी ओर, ख़र्च बढ़ रहे हैं।",
          "सार रूप में कहा जा सकता है कि…",
        ],
        tip: "अपना टेक्स्ट चार चरणों में बनाएँ: परिचय, पक्ष में तर्क, विपक्ष में तर्क, निष्कर्ष। हर चरण के लिए एक कनेक्टर।",
      },
    ],
    explanations: [
      "Darüber hinaus = इसके अलावा।",
      "कनेक्टर पहला स्थान लेता है, इसलिए क्रिया बाद में आती है।",
      "Zusammenfassend lässt sich sagen = सार रूप में।",
      "dadurch = इसकी वजह से।",
      "dies अभी कही गई बात की ओर इशारा करता है।",
    ],
  },
};
