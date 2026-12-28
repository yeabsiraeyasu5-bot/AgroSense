import type {TranslationSchema} from './types';

export const om: TranslationSchema = {
  code: 'om',
  nativeName: 'Afaan Oromo',
  shortLabel: 'OM',
  brand: 'AgroSense',
  fullTitle: 'AgroSense – Intelligent Crop Recommendation System',
  tagline: 'Smarter Insights. Better Crop Decisions.',
  nav: {
    home: 'Fuula Duraa',
    recommend: 'Gorsa Argadhu',
    results: "Bu'aawwan",
    howItWorks: 'Akkamitti Hojjeta',
    about: "Waa'ee",
    languageLabel: 'Afaan',
    openMenu: 'Baafata bani',
    closeMenu: 'Baafata cufi',
  },
  hero: {
    eyebrow: 'Smarter Insights. Better Crop Decisions.',
    title: 'AgroSense – Intelligent Crop Recommendation System',
    subtitle:
      'Albuudota biyyoo, ho’a, jiidha qilleensaa, pH biyyoo fi rooba galchuun moodeelii Random Forest jiru gaafadhaa, akkasumas odeeffannoo midhaanii ilaalaa.',
    ctaPrimary: 'Jalqabi',
    ctaSecondary: 'Akkamitti Hojjeta',
    imageAlt: 'Ilaalcha qonnaa magariisa ganama barii fi tarree midhaanii qindaa’e',
    introHeading: 'Barumsa maashinii ifa fi hojiitti hiikamaa taasisuuf kan qophaa’e',
    introBody:
      'Waltajjiin barnootaa kun fuula weebii salphaa ta’e Python Flask API tilmaamaa jiruu fi kuusaa deetaa Supabase wajjin walqabsiisa. Bu’aa moodeelichaa odeeffannoo oomishaa waliigalaa irraa addaan baasee agarsiisa.',
    paramsHeading: 'Galteewwan qonnaa torba',
    paramsSubtitle:
      'Moodeeliin Random Forest leenjifame gosa midhaanii sadarkaa olaanaa sadii deebisuu isaa dura safartuuwwan biyyoo fi qilleensaa torban kana waliin madaala.',
    soilGroupLabel: 'Albuudota fi keemistirii biyyoo',
    climateGroupLabel: 'Qilleensa naannoo fi jiidha',
    mlHeading: 'Malli barumsa maashinii akkamitti hojjeta?',
    mlBody:
      'Random Forest tilmaama mukeen murtoo (decision trees) hedduu deetaa seenaa midhaanii irratti leenjifaman walitti fida. Wabii dhugaa kennuu mannaa, ramaddii midhaanii 22 keessaa qabxii moodeelii wal-madaalchisaa qopheessa.',
    mlDetailOneTitle: 'Flask REST API jiru',
    mlDetailOneBody:
      'Tilmaamni moodeelicha osoo hin jijjiirin ykn hin leenjisin kallattiin karaa POST /predict gara Python Flask irraa dhufa.',
    mlDetailTwoTitle: 'Baqqaana odeeffannoo Supabase addaa',
    mlDetailTwoBody:
      'Ibsi midhaanii, ulaagaaleen guddinaa, gorsii fi suuraaleen kophaatti Supabase PostgreSQL fi Storage irraa fudhatamu.',
    mlImageAlt: 'Biqiltoota midhaanii magariisa biyyoo gurraacha gabbataa keessatti biqilan',
  },
  fields: {
    N: {
      label: 'Nitrogen (N)',
      description: 'Hamma naayitiroojiinii biyyoo (akkaataa safartuu deetaa leenjii keessaniin).',
      placeholder: 'fkn. 90',
    },
    P: {
      label: 'Phosphorus (P)',
      description: 'Hamma foosfarasii biyyoo (akkaataa safartuu deetaa leenjii keessaniin).',
      placeholder: 'fkn. 42',
    },
    K: {
      label: 'Potassium (K)',
      description: 'Hamma potaasiyeemii biyyoo (akkaataa safartuu deetaa leenjii keessaniin).',
      placeholder: 'fkn. 43',
    },
    temperature: {
      label: "Ho'a (Temperature)",
      description: 'Ho’a qilleensa naannoo digirii Seelshiyasiin (°C) safarame.',
      placeholder: 'fkn. 20.88',
    },
    humidity: {
      label: 'Jiidha qilleensaa (Humidity)',
      description: 'Dhibbeentaa jiidha qilleensaa (0 hanga 100%).',
      placeholder: 'fkn. 82.0',
    },
    ph: {
      label: 'pH Biyyoo (Soil pH)',
      description: 'Asiidiin ykn alkalaayiniin biyyoo safartuu pH 0 hanga 14 irratti.',
      placeholder: 'fkn. 6.5',
    },
    rainfall: {
      label: 'Rooba (Rainfall)',
      description: 'Hamma roobaa waliigalaa miiliimeetiraan (mm) safarame.',
      placeholder: 'fkn. 202.9',
    },
  },
  form: {
    sectionTitle: 'Gorsa Midhaanii',
    sectionSubtitle:
      'Safartuuwwan qonnaa torban armaan gadii galchaa. Gatiiwwan kun kallattiin JSON ta’anii gara Flask API qindaa’eetti ergamu.',
    unitNote:
      'Hubachiisa: Nitrogen (N), Phosphorus (P), fi Potassium (K) safartuu lakkoofsaa moodeeliin Random Forest ittiin leenjifameen galchaa.',
    soilHeading: 'Safartuuwwan Biyyoo',
    climateHeading: 'Safartuuwwan Qilleensaa',
    submitButton: 'Gorsa Midhaanii Argadhu',
    submittingButton: 'Gorsa Gaafachaa jira...',
    resetButton: 'Bakka Duwwaatti Deebisi',
    validation: {
      required: 'Safartuun kun ni barbaachisa.',
      invalidNumber: 'Maaloo lakkoofsa sirrii galchaa.',
      nonNegative: 'Gatiin negaatiivii ta’uu hin danda’u.',
      rangeZeroToHundred: 'Jiidhi qilleensaa 0 fi 100% gidduu ta’uu qaba.',
      rangePh: 'pH biyyoo 0 fi 14 gidduu ta’uu qaba.',
      summary: 'Erguu keessan dura bakka mallattaa’e ilaalaa.',
    },
  },
  results: {
    sectionTitle: "Bu'aawwan Gorsaa",
    sectionSubtitle:
      'Gosa midhaanii sadarkaa olaanaa sadii moodeelii Random Forest irraa deebi’an, odeeffannoo wabii Supabase wajjin.',
    emptyTitle: 'Ammatti gorsi hin jiru',
    emptyBody:
      'Flask API irraa tilmaama gaafachuuf safartuuwwan qonnaa torban unka gorsaa keessatti galchaa.',
    emptyAction: 'Gara Unka Galteetti Deemi',
    loadingTitle: 'Safartuuwwan xiinxalamaa jiru',
    loadingBody:
      'Tilmaama Flask API eegaa fi galmee midhaanii Supabase irraa fidaa jira.',
    errorTitle: 'Gorsa argachuu hin dandeenye',
    retryButton: 'Irra Deebi’ii Yaali',
    editInputsButton: 'Galteewwan Sirreessi',
    errors: {
      apiNotConfigured:
        'Tajaajilli tilmaamaa yeroo ammaa hin argamu sababiin isaas teessoon API hin qindaa’ne. Maaloo yeroo biraa irra deebi’aa yaalaa.',
      timeout:
        'Gaaffiin tilmaamaa yeroo isaa irra darbeera. Flask API hojjechaa jiraachuu isaa mirkaneessaa irra deebi’aa yaalaa.',
      network:
        'Flask API qunnamuu hin dandeenye. Interneetii keessan, teessoo API fi qindaa’ina CORS mirkaneessaa.',
      http: 'Flask API deebii dogoggoraa deebise.',
      invalidResponse:
        'Flask API deebii hin eegamne deebise. POST /predict status "success" fi tarree recommendations deebisuu isaa mirkaneessaa.',
    },
    scoreNotice:
      'Qabxiin Moodeelii (Model Score) akkaataa moodeeliin Random Forest midhaanota deetaa leenjii isaa waliin sadarkeessu agarsiisa. Kun mirkaneessa milkaa’ina qonnaa dhugaa miti.',
    rankingHeading: 'Sadarkaa moodeelii',
    modelScoreLabel: 'Model Score',
    topRankLabel: 'Ramaddii Sadarkaa Duraa',
    rankLabel: 'Sadarkaa',
    modelOutputsNote:
      'Moodeeliin tilmaama kanaaf sababa dhuunfaa hin ibsu; odeeffannoon armaan gadii ragaa wabii waliigalaa Supabase irraa fudhatameedha.',
    cropInfoHeading: 'Odeeffannoo midhaanii waliigalaa',
    cropInfoDisclaimer: 'Kophaatti Supabase irraa fudhatame (moodeeliin kan hin uumamne)',
    submittedSummaryLabel: 'Galteewwan ergaman',
    fallbackImageAlt: 'Fakkii bakka bu’aa baala magariisaa fi sanyii warqee',
    fields: {
      description: 'Ibsa',
      phRange: 'Daangaa pH biyyoo',
      temperatureRange: 'Daangaa ho’aa',
      waterRequirements: 'Barbaachisummaa bishaanii',
      soilInformation: 'Odeeffannoo biyyoo',
      growingTips: 'Gorsa guddinaa',
    },
    placeholders: {
      notSupplied: 'Odeeffannoon amma hin dhiyaanne.',
      recordMissing:
        'Maqaa midhaanii kanaaf gabatee crop_information Supabase keessatti galmeen wal-simu hin argamne.',
      supabaseNotConnected:
        'Odeeffannoon wabii midhaanii bal’aan yeroo ammaa hin argamu.',
      supabaseError:
        'Yeroo ammaa odeeffannoo midhaanii Supabase irraa fe’uu hin dandeenye. Sadarkaan moodeelii armaan olii hin miidhamne.',
    },
  },
  howItWorks: {
    sectionTitle: 'Akkamitti Hojjeta',
    sectionSubtitle:
      'Tarkaanfiiwwan ifa ta’an jaha fuula fayyadamaa, tajaajila Flask ML fi kuusaa deetaa Supabase walqabsiisu.',
    diagramHeading: 'Yaa’a gaaffii fi deebii',
    steps: [
      {
        number: '01',
        title: 'Safartuuwwan torba galchi',
        description:
          'Nitrogen (N), Phosphorus (P), Potassium (K), Temperature, Humidity, Soil pH fi Rainfall unka keessatti galchaa.',
      },
      {
        number: '02',
        title: 'JSON gara Flask API ergi',
        description:
          'Mirkaneessa bu’uuraa booda fuulli weebii gatiiwwan karaa POST gara /predict erga.',
      },
      {
        number: '03',
        title: 'Random Forest galteewwan xiinxala',
        description:
          'Moodeeliin Random Forest leenjifame safartuuwwan torban mukeen murtoo hedduu keessatti madaala.',
      },
      {
        number: '04',
        title: 'Midhaanota sadii sadarkaa duraa deebisa',
        description:
          'Flask maqaa midhaanota sadii sadarkaa olaanaa qabxii moodeelii isaanii wajjin deebisa.',
      },
      {
        number: '05',
        title: 'Odeeffannoo midhaanii Supabase irraa fida',
        description:
          'Gabatee crop_information gaaffii tokkoon barbaadee suuraalee Supabase Storage irraa argata.',
      },
      {
        number: '06',
        title: "Bu'aawwan ifa fi addaan bahan agarsiisa",
        description:
          'Qabxiin moodeelii odeeffannoo oomishaa waliigalaa irraa addaan bahee dhiyaata; yoo galmeen dhabames bakka bu’aa sirrii agarsiisa.',
      },
    ],
    architectureNoteTitle: 'Maaliif moodeelii ML ibsa midhaanii irraa addaan baasna?',
    architectureNoteBody:
      'Moodeelicha Flask keessatti eeguu fi ibsa midhaanii Supabase keessatti kuusuun barreeffamaa fi suuraalee osoo moodeelicha irra deebi’ee hin leenjisin haaromsuuf gargaara.',
      scoreExplanation: {
  title: 'Bu’aa Tilmaamaa Hubachuu',
  subtitle:
    'Bu’aan tokkoon tokkoon isaa akkaataa moodeelli midhaan tokko midhaan filannoo biroo waliin madaalee sadarkaa itti kenne agarsiisa.',
  highTitle: '80% ykn isaa ol',
  highDescription:
    'Moodeelli midhaan kana filannoowwan biroo caalaa sadarkaa olaanaa akka kenne agarsiisa.',
  mediumTitle: 'Naannoo 50%',
  mediumDescription:
    'Moodeelli midhaan kanaaf bu’aa giddugaleessaa kenneera; filannoon isaa baay’ee murtaa’aa miti.',
  lowTitle: '50% gadi',
  lowDescription:
    'Midhaan biroo yaadame waliin yoo madaalamu bu’aa gadi aanaa agarsiisa.',
  disclaimer:
    'Bu’aawwan kun moodeela barumsa maashiniitiin kan uumamanidha. Carraa milkaa’ina oomishaa kan saayinsiin mirkanaa’e miti; akkasumas oomisha gaarii akka argattu hin mirkaneessan. Bu’aan dhugaan haala biyyee naannoo, qilleensa, argama bishaanii fi mala qonnaa irratti hundaa’a.',
},
  },
  about: {
    sectionTitle: "Waa'ee AgroSense",
    sectionSubtitle:
      'Piroojektii barnootaa akkaataa tilmaamni barumsa maashinii, API fi kuusaan deetaa qonna keessatti waliin hojjetan agarsiisu.',
    purposeHeading: 'Kaayyoo piroojektichaa',
    purposeBody:
      'AgroSense – Intelligent Crop Recommendation System walqabsiisa sirrii ta’e agarsiisa: fuula weebii React kan Python Flask REST API fi Supabase PostgreSQL/Storage alaa wajjin hojjetu.',
    objectivesHeading: 'Galma barnootaa fi teeknoolojii',
    objectives: [
      'Garaagarummaa ifa ta’e fuula fayyadamaa, API tilmaama ML fi kuusaa deetaa gidduutti agarsiisuu.',
      'Qabxii Moodeelii (Model Score) wabii milkaa’ina qonnaa dhugaa irraa addaan baasuu.',
      'Waltajjii qonnaa Afaan Ingilizii, Amaariffaa fi Afaan Oromootiin dhiyaatu uumuu.',
      'Hanqina qindaa’inaa, dogoggora neetworkii fi deetaa hir’ate sirnaan qabachuu.',
    ],
    randomForestHeading: 'Random Forest maali?',
    randomForestBody:
      'Random Forest algoriizimii barumsa maashinii yeroo leenjii mukeen murtoo hedduu ijaaruudha. Yeroo safartuun biyyoo fi qilleensaa haaraan galu tokko tokkoon mukaa sagalee kenna; walitti qabama isaa irraa qabxiin moodeelii ramaddii midhaanii 22 uumama.',
    imageAlt: 'Tarree ruuzii fi midhaanii magariisa gara gaara fagoo diriiran ganama qilleensa qabbanaawaa keessatti',
    limitationsHeading: 'Daangaa piroojektichaa',
    limitations: [
      'Moodeeliin galtee lakkoofsaa torba qofa madaala; ilbiisota, dhukkuboota, fedhii gabaa ykn bifa biyyoo hin hammatu.',
      'Tilmaamni akkaataa deetaa leenjii jalqabaa calaqqisiisa malee naannoo hundatti walqixa hin hojjetu.',
      'Qabxiin moodeelii walfakkeenya safartuu (unit consistency) irratti hundaa’a.',
      'Odeeffannoon wabii midhaanii galmee sirrii gabatee crop_information Supabase keessatti galu irratti hundaa’a.',
    ],
    disclaimerHeading: 'Hubachiisa qonnaa barbaachisaa',
    disclaimerBody:
      'Tilmaamni appilikeeshinii kanaan kennamu hundi tilmaama barnootaa moodeelii barumsa maashiniitiin uumameedha. Mijaa’inni midhaanii dhugaa fi oomishni haala biyyoo naannoo, sanyii midhaanii, argama bishaanii, jijjiirama qilleensaa fi hojii qonnaa irratti hundaa’a. Murtoo facaasaa dura ogeeyyii qonnaa naannoo keessanii mariisisaa.',
  },
  footer: {
    description:
      'Fuula weebii barnootaa galteewwan qonnaa torba Flask Random Forest API fi Supabase wajjin walqabsiisu.',
    navigationHeading: 'Kutaalee',
    projectHeading: 'Hubachiisa Piroojektii',
    educationNote: 'Karaa Flask REST API alaa ramaddii midhaanii 22 deeggara.',
    disclaimerShort:
      'Tilmaamni kun tilmaama moodeeliiti malee wabii oomishaa mirkanaa’e miti.',
    copyright: 'AgroSense – Intelligent Crop Recommendation System · Piroojektii Barnootaa',
  },
};
