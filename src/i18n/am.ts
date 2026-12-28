import type {TranslationSchema} from './types';

export const am: TranslationSchema = {
  code: 'am',
  nativeName: 'አማርኛ',
  shortLabel: 'አማ',
  brand: 'AgroSense',
  fullTitle: 'AgroSense – Intelligent Crop Recommendation System',
  tagline: 'Smarter Insights. Better Crop Decisions.',
  nav: {
    home: 'መነሻ',
    recommend: 'ምክር ያግኙ',
    results: 'ውጤቶች',
    howItWorks: 'እንዴት እንደሚሰራ',
    about: 'ስለ ፕሮጀክቱ',
    languageLabel: 'ቋንቋ',
    openMenu: 'የማውጫ ምናሌ ክፈት',
    closeMenu: 'የማውጫ ምናሌ ዝጋ',
  },
  hero: {
    eyebrow: 'Smarter Insights. Better Crop Decisions.',
    title: 'AgroSense – Intelligent Crop Recommendation System',
    subtitle:
      'የአፈር ንጥረ ነገሮችን፣ የሙቀት መጠንን፣ እርጥበትን፣ የአፈር pH እና የዝናብ መጠንን በማስገባት ያለውን የRandom Forest ሞዴል ይጠይቁ እና የሰብል መረጃዎችን ይመልከቱ።',
    ctaPrimary: 'ይጀምሩ',
    ctaSecondary: 'እንዴት እንደሚሰራ',
    imageAlt: 'በማለዳ ብርሃን የሚታይ አረንጓዴ የእርከን እርሻ እና የተደረደሩ የሰብል መስመሮች',
    introHeading: 'የማሽን መማርን ግልጽ እና ተግባራዊ ለማድረግ የተነደፈ',
    introBody:
      'ይህ ትምህርታዊ መድረክ ዘመናዊና ለአጠቃቀም ቀላል የሆነ ድረ-ገጽን ከነባሩ Python Flask የመገመቻ API እና ከSupabase የሰብል ዳታቤዝ ጋር ያገናኛል። የሞዴሉን ውጤት ከአጠቃላይ የአዝመራ መረጃ በመለየት ተጠቃሚዎች ውጤቱን በኃላፊነት እንዲተረጉሙ ይረዳል።',
    paramsHeading: 'ሰባት የግብርና ግብዓት መለኪያዎች',
    paramsSubtitle:
      'የሰለጠነው Random Forest ሞዴል ሦስት ከፍተኛ ደረጃ ያላቸውን የሰብል ምድቦች ከመመለሱ በፊት እነዚህን ሰባት የአፈርና የአየር ሁኔታ መለኪያዎች በአንድነት ይገመግማል።',
    soilGroupLabel: 'የአፈር ንጥረ ነገሮች እና ኬሚስትሪ',
    climateGroupLabel: 'የአካባቢ አየር ሁኔታ እና እርጥበት',
    mlHeading: 'የማሽን መማር አቀራረብ እንዴት ይሠራል?',
    mlBody:
      'Random Forest ምደባ አልጎሪዝም በታሪካዊ የሰብል መረጃዎች ላይ የሰለጠኑ ብዙ የውሳኔ ዛፎችን (decision trees) ትንበያዎች ያዋህዳል። እርግጠኝነትን ከመግለጽ ይልቅ ካሉት 22 የሰብል ምድቦች መካከል አንጻራዊ የሞዴል ነጥቦችን ያወጣል።',
    mlDetailOneTitle: 'ነባር Flask REST API',
    mlDetailOneBody:
      'ትንበያዎች ሞዴሉን ሳይቀይሩ ወይም ሳያሰለጥኑ በቀጥታ ከተሰማራው Python Flask አገልግሎት በ POST /predict ይመጣሉ።',
    mlDetailTwoTitle: 'የተለየ የSupabase መረጃ ንብርብር',
    mlDetailTwoBody:
      'የሰብል መግለጫዎች፣ የአዝመራ መስፈርቶች፣ ምክሮች እና ምስሎች በተናጠል ከSupabase PostgreSQL እና Storage ይመጣሉ።',
    mlImageAlt: 'በለምለም ጥቁር አፈር ውስጥ የሚበቅሉ አረንጓዴ ቡቃያዎች ቅርብ እይታ',
  },
  fields: {
    N: {
      label: 'Nitrogen (N)',
      description: 'የአፈር ናይትሮጅን መጠን (ሞዴሉ በሰለጠነበት መለኪያ መሠረት)።',
      placeholder: 'ምሳሌ፡ 90',
    },
    P: {
      label: 'Phosphorus (P)',
      description: 'የአፈር ፎስፈረስ መጠን (ሞዴሉ በሰለጠነበት መለኪያ መሠረት)።',
      placeholder: 'ምሳሌ፡ 42',
    },
    K: {
      label: 'Potassium (K)',
      description: 'የአፈር ፖታሲየም መጠን (ሞዴሉ በሰለጠነበት መለኪያ መሠረት)።',
      placeholder: 'ምሳሌ፡ 43',
    },
    temperature: {
      label: 'የሙቀት መጠን (Temperature)',
      description: 'የአካባቢ የሙቀት መጠን በዲግሪ ሴልሺየስ (°C)።',
      placeholder: 'ምሳሌ፡ 20.88',
    },
    humidity: {
      label: 'እርጥበት (Humidity)',
      description: 'የአየር አንጻራዊ እርጥበት በመቶኛ (ከ0 እስከ 100%)።',
      placeholder: 'ምሳሌ፡ 82.0',
    },
    ph: {
      label: 'የአፈር pH (Soil pH)',
      description: 'የአፈር አሲዳማነት ወይም አልካላይነት በመደበኛው ከ0 እስከ 14 pH መለኪያ።',
      placeholder: 'ምሳሌ፡ 6.5',
    },
    rainfall: {
      label: 'የዝናብ መጠን (Rainfall)',
      description: 'ጠቅላላ የዝናብ መጠን በሚሊሜትር (mm)።',
      placeholder: 'ምሳሌ፡ 202.9',
    },
  },
  form: {
    sectionTitle: 'የሰብል ምክር',
    sectionSubtitle:
      'ከታች ያሉትን ሰባት የግብርና መለኪያዎች ያስገቡ። እሴቶቹ በJSON ቅርጽ በቀጥታ ወደተዘጋጀው Flask API ይላካሉ።',
    unitNote:
      'ማሳሰቢያ፡ Nitrogen (N)፣ Phosphorus (P) እና Potassium (K) ሞዴሉ በሰለጠነበት ተመሳሳይ የመለኪያ አሃድ ያስገቡ።',
    soilHeading: 'የአፈር መለኪያዎች',
    climateHeading: 'የአየር ሁኔታ መለኪያዎች',
    submitButton: 'የሰብል ምክር ያግኙ',
    submittingButton: 'ምክር በመጠየቅ ላይ...',
    resetButton: 'መስኮችን አጽዳ',
    validation: {
      required: 'ይህ መለኪያ ያስፈልጋል።',
      invalidNumber: 'እባክዎ ትክክለኛ ቁጥር ያስገቡ።',
      nonNegative: 'እሴቱ አሉታዊ መሆን አይችልም።',
      rangeZeroToHundred: 'እርጥበት ከ0 እስከ 100% መካከል መሆን አለበት።',
      rangePh: 'የአፈር pH ከ0 እስከ 14 መካከል መሆን አለበት።',
      summary: 'እባክዎ ከማስገባትዎ በፊት የተመለከቱትን መስኮች ያረጋግጡ።',
    },
  },
  results: {
    sectionTitle: 'የምክር ውጤቶች',
    sectionSubtitle:
      'በRandom Forest ሞዴል የተመለሱ ሦስት ከፍተኛ ደረጃ ያላቸው የሰብል ምድቦች ከSupabase የሰብል መረጃ ጋር።',
    emptyTitle: 'እስካሁን ምንም ምክር የለም',
    emptyBody:
      'ከFlask API ትንበያ ለመጠየቅ በምክር ቅጹ ውስጥ ሰባቱን የግብርና መለኪያዎች ያስገቡ።',
    emptyAction: 'ወደ መለኪያ ቅጽ ይሂዱ',
    loadingTitle: 'መለኪያዎችን በመተንተን ላይ',
    loadingBody:
      'ከFlask API ትንበያ በመጠባበቅ እና ተዛማጅ የሰብል መረጃዎችን ከSupabase በማምጣት ላይ።',
    errorTitle: 'ምክሮችን ማግኘት አልተቻለም',
    retryButton: 'እንደገና ሞክር',
    editInputsButton: 'ግብዓቶችን አስተካክል',
    errors: {
      apiNotConfigured:
        'የትንበያ አገልግሎቱ በአሁኑ ጊዜ አይገኝም ምክንያቱም የAPI አድራሻው ገና አልተዘጋጀም። እባክዎ ቆየት ብለው እንደገና ይሞክሩ።',
      timeout:
        'የትንበያ ጥያቄው ጊዜው አልፏል። የFlask API አገልጋዩ መስራቱን ያረጋግጡና እንደገና ይሞክሩ።',
      network:
        'ከFlask API ጋር መገናኘት አልተቻለም። የኢንተርኔት ግንኙነትዎን፣ የAPI አድራሻዎን እና የCORS ቅንብርን ያረጋግጡ።',
      http: 'የFlask API የስህተት መልስ መልሷል።',
      invalidResponse:
        'የFlask API ያልተጠበቀ የመረጃ ቅርጽ መልሷል። POST /predict "success" እና recommendations ዝርዝር መመለሱን ያረጋግጡ።',
    },
    scoreNotice:
      'የሞዴል ነጥብ (Model Score) Random Forest ሞዴሉ እያንዳንዱን ሰብል ከስልጠና መረጃው ጋር አንጻራዊ በሆነ መልኩ እንዴት እንደደረደረ ያሳያል። ይህ በተግባራዊ እርሻ ውስጥ የተረጋገጠ የስኬት ዕድል አይደለም።',
    rankingHeading: 'የሞዴል ደረጃ',
    modelScoreLabel: 'Model Score',
    topRankLabel: 'ከፍተኛ ደረጃ ያለው ምድብ',
    rankLabel: 'ደረጃ',
    modelOutputsNote:
      'ሞዴሉ ለዚህ ልዩ ትንበያ እያንዳንዱ ግብዓት ምን ያህል ተጽዕኖ እንዳሳደረ አያብራራም፤ ከታች ያለው መረጃ ከSupabase የተወሰደ አጠቃላይ የሰብል ማጣቀሻ ነው።',
    cropInfoHeading: 'አጠቃላይ የሰብል መረጃ',
    cropInfoDisclaimer: 'በተናጠል ከSupabase የተወሰደ (በሞዴሉ ያልተፈጠረ)',
    submittedSummaryLabel: 'የገቡ መለኪያዎች',
    fallbackImageAlt: 'የአረንጓዴ ቅጠሎችና ወርቃማ እህል ቀላል ምትክ ምስል',
    fields: {
      description: 'መግለጫ',
      phRange: 'የአፈር pH ክልል',
      temperatureRange: 'የሙቀት መጠን ክልል',
      waterRequirements: 'የውሃ ፍላጎት',
      soilInformation: 'የአፈር መረጃ',
      growingTips: 'የአዝመራ ምክሮች',
    },
    placeholders: {
      notSupplied: 'መረጃ ገና አልተጨመረም።',
      recordMissing:
        'ለዚህ ሰብል ስም በSupabase crop_information ሰንጠረዥ ውስጥ ተዛማጅ መዝገብ አልተገኘም።',
      supabaseNotConnected:
        'ዝርዝር የሰብል ማጣቀሻ መረጃ በአሁኑ ጊዜ አይገኝም።',
      supabaseError:
        'በአሁኑ ጊዜ የሰብል መረጃዎችን ከSupabase መጫን አልተቻለም። ከላይ ያለው የሞዴል ደረጃ አልተጎዳም።',
    },
  },
  howItWorks: {
    sectionTitle: 'እንዴት እንደሚሰራ',
    sectionSubtitle:
      'ስድስት ግልጽ እርምጃዎች የተጠቃሚውን ገጽ፣ የFlask ማሽን መማር አገልግሎትን እና የSupabase የሰብል ዳታቤዝን ያገናኛሉ።',
    diagramHeading: 'የጥያቄ እና መልስ ፍሰት',
    steps: [
      {
        number: '01',
        title: 'ሰባት መለኪያዎችን ያስገቡ',
        description:
          'Nitrogen (N)፣ Phosphorus (P)፣ Potassium (K)፣ Temperature፣ Humidity፣ Soil pH እና Rainfall በምክር ቅጹ ውስጥ ያስገቡ።',
      },
      {
        number: '02',
        title: 'JSON ወደ Flask API ይላኩ',
        description:
          'ከመሰረታዊ ማረጋገጫ በኋላ ድረ-ገጹ መለኪያዎቹን በ POST ጥያቄ ወደ /predict አድራሻ ይልካል።',
      },
      {
        number: '03',
        title: 'Random Forest ግብዓቶችን ይተነትናል',
        description:
          'ያለው የሰለጠነ Random Forest ሞዴል ሰባቱን መለኪያዎች በብዙ የውሳኔ ዛፎች ይገመግማል።',
      },
      {
        number: '04',
        title: 'ሦስት ከፍተኛ የሰብል ምድቦችን ይመልሳል',
        description:
          'Flask ከፍተኛ ደረጃ ያላቸውን ሦስት የሰብል ስሞች ከሞዴል ነጥባቸው ጋር ይመልሳል።',
      },
      {
        number: '05',
        title: 'የሰብል መረጃ ከSupabase ያመጣል',
        description:
          'ድረ-ገጹ የcrop_information ሰንጠረዥን በአንድ ጥያቄ ፈልጎ ምስሎችን ከSupabase Storage ያገኛል።',
      },
      {
        number: '06',
        title: 'ግልጽ እና የተለዩ ውጤቶችን ያሳያል',
        description:
          'የሞዴል ነጥቦች ከአጠቃላይ የአዝመራ መረጃ ተለይተው ይቀርባሉ፤ የጎደለ መረጃ ሲኖርም ተስማሚ ምትክ ያሳያል።',
      },
    ],
    architectureNoteTitle: 'ሞዴሉን ከሰብል መግለጫዎች ለምን እንለያለን?',
    architectureNoteBody:
      'ሞዴሉን በFlask ውስጥ እና ትምህርታዊ የሰብል መረጃዎችን በSupabase ውስጥ ማስቀመጥ የግብርና ጽሑፎችንና ምስሎችን ሞዴሉን እንደገና ሳያሰለጥኑ ለማዘመን ያስችላል።',
      scoreExplanation: {
  title: 'የትንበያ ውጤቶችን መረዳት',
  subtitle:
    'እያንዳንዱ ውጤት ሞዴሉ አንድን ሰብል ከሌሎች ሰብሎች ጋር ሲያነጻጽር ምን ያህል ከፍ ብሎ እንደመደበው ያሳያል።',
  highTitle: '80% ወይም ከዚያ በላይ',
  highDescription:
    'ሞዴሉ ይህንን ሰብል ከሌሎቹ አማራጮች ይልቅ በከፍተኛ ደረጃ እንደመረጠው ያመለክታል።',
  mediumTitle: '50% አካባቢ',
  mediumDescription:
    'ሞዴሉ ለዚህ ሰብል መካከለኛ ውጤት ሰጥቷል፤ ስለዚህ ምርጫው በጣም ግልጽ አይደለም።',
  lowTitle: 'ከ50% በታች',
  lowDescription:
    'ከሌሎች የተመከሩ ሰብሎች ጋር ሲነጻጸር ዝቅተኛ ውጤት ነው።',
  disclaimer:
    'እነዚህ ውጤቶች በማሽን መማር ሞዴሉ የሚመነጩ ናቸው። የሰብል ስኬትን በሳይንሳዊ መንገድ የተረጋገጠ ዕድል አያመለክቱም፣ የተሳካ ምርትንም አያረጋግጡም። ትክክለኛው ውጤት በአካባቢያዊ አፈር፣ የአየር ንብረት፣ የውሃ አቅርቦትና የእርሻ አሠራር ላይ ይመረኮዛል።',
},
    },
  about: {
    sectionTitle: 'ስለ AgroSense',
    sectionSubtitle:
      'የማሽን መማር ትንበያ፣ የድር API እና የተደራጀ ዳታቤዝ በግብርና ውስጥ እንዴት አብረው እንደሚሠሩ የሚያሳይ ትምህርታዊ ፕሮጀክት።',
    purposeHeading: 'የፕሮጀክቱ ዓላማ',
    purposeBody:
      'AgroSense – Intelligent Crop Recommendation System ተግባራዊ የውህደት አሠራርን ያሳያል፡ ዘመናዊ React ድረ-ገጽ ከውጭ Python Flask REST API እና ከSupabase PostgreSQL/Storage ጋር በግልጽ ይገናኛል።',
    objectivesHeading: 'ትምህርታዊ እና ቴክኖሎጂያዊ ግቦች',
    objectives: [
      'በተጠቃሚ ገጽ፣ በML ትንበያ API እና በዳታቤዝ መካከል ግልጽ የሥራ ክፍፍል ማሳየት።',
      'አንጻራዊ የሞዴል ነጥቦችን (Model Score) ከተግባራዊ የስኬት ዋስትና በመለየት ግልጽነትን ማስቀጠል።',
      'በእንግሊዝኛ፣ በአማርኛ እና በአፋን ኦሮሞ ተደራሽ የግብርና ድረ-ገጽ መገንባት።',
      'የጎደለ ውቅር፣ የኔትወርክ ስህተቶች እና ያልተሟሉ የዳታቤዝ መዝገቦችን በሥርዓት ማስተናገድ።',
    ],
    randomForestHeading: 'Random Forest ምንድን ነው?',
    randomForestBody:
      'Random Forest በስልጠና ጊዜ ብዙ ነጻ የውሳኔ ዛፎችን የሚገነባ የማሽን መማር ስልተ-ቀመር ነው። አዲስ የአፈርና የአየር ሁኔታ መረጃ ሲገባ እያንዳንዱ ዛፍ ድምጽ ይሰጣል፤ ድምሮቹም ለ22ቱ የሰብል ምድቦች የሞዴል ነጥብ ይሆናሉ።',
    imageAlt: 'በለስላሳ የማለዳ ብርሃን ወደ ሩቅ ኮረብታዎች የሚዘረጉ አረንጓዴ የሩዝ እና የእህል መስመሮች',
    limitationsHeading: 'የፕሮጀክቱ ገደቦች',
    limitations: [
      'ሞዴሉ ሰባት የቁጥር ግብዓቶችን ብቻ ይገመግማል፤ ተባዮችን፣ በሽታዎችን፣ የገበያ ፍላጎትን ወይም የአፈር ሸካራነትን አይጨምርም።',
      'ትንበያዎች በመጀመሪያው የስልጠና ዳታ ውስጥ ያሉትን ቅጦች ብቻ ያንጸባርቃሉ እና በሁሉም አካባቢዎች እኩል ላይሠሩ ይችላሉ።',
      'የሞዴል ነጥቦች በመለኪያ አሃድ ወጥነት ላይ የተመሰረቱ ናቸው።',
      'የሰብል መረጃዎች በSupabase crop_information ሰንጠረዥ ውስጥ በሚገቡ ትክክለኛ መዝገቦች ላይ የተመኩ ናቸው።',
    ],
    disclaimerHeading: 'አስፈላጊ የግብርና ማሳሰቢያ',
    disclaimerBody:
      'በዚህ መተግበሪያ የሚቀርቡ ትንበያዎች በማሽን መማር ሞዴል የተገኙ ትምህርታዊ ግምቶች ናቸው። ትክክለኛው የሰብል ተስማሚነት እና ምርት በአካባቢው የአፈር ሁኔታ፣ የሰብል ዝርያ፣ የውሃ አቅርቦት፣ የአየር ሁኔታ ለውጥ እና የአስተዳደር ልምዶች ላይ የተመካ ነው። ከመዝራትዎ በፊት የአካባቢ የግብርና ባለሙያዎችን ያማክሩ።',
  },
  footer: {
    description:
      'ሰባት የግብርና ግብዓቶችን ከFlask Random Forest API እና Supabase ጋር የሚያገናኝ ትምህርታዊ ድረ-ገጽ።',
    navigationHeading: 'ክፍሎች',
    projectHeading: 'የፕሮጀክት ማስታወሻ',
    educationNote: 'በውጭ Flask REST API አማካኝነት 22 የሰብል ምድቦችን ይደግፋል።',
    disclaimerShort: 'ትንበያዎች የሞዴል ግምቶች እንጂ የተረጋገጡ የእርሻ ውጤቶች አይደሉም።',
    copyright: 'AgroSense – Intelligent Crop Recommendation System · ትምህርታዊ ፕሮጀክት',
  },
};
