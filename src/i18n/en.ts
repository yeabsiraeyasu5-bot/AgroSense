import type {TranslationSchema} from './types';

export const en: TranslationSchema = {
  code: 'en',
  nativeName: 'English',
  shortLabel: 'EN',
  brand: 'AgroSense',
  fullTitle: 'AgroSense – Intelligent Crop Recommendation System',
  tagline: 'Smarter Insights. Better Crop Decisions.',
  nav: {
    home: 'Home',
    recommend: 'Recommend',
    results: 'Results',
    howItWorks: 'How It Works',
    about: 'About',
    languageLabel: 'Language',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },
  hero: {
    eyebrow: 'Smarter Insights. Better Crop Decisions.',
    title: 'AgroSense – Intelligent Crop Recommendation System',
    subtitle:
      'Enter soil nutrients, temperature, humidity, soil pH, and rainfall to query an existing Random Forest model and view structured crop growing information.',
    ctaPrimary: 'Get Started',
    ctaSecondary: 'How It Works',
    imageAlt: 'Aerial morning view of terraced green farmland and neat crop rows',
    introHeading: 'Designed to keep machine learning clear and practical',
    introBody:
      'This educational platform connects a clean, accessible web interface to an existing Python Flask prediction API and a Supabase crop database. It separates model output from general growing guidance so learners and growers can interpret results responsibly.',
    paramsHeading: 'Seven agricultural input parameters',
    paramsSubtitle:
      'The trained Random Forest model evaluates these seven soil and weather measurements together before returning its three highest-ranked crop categories.',
    soilGroupLabel: 'Soil nutrients and chemistry',
    climateGroupLabel: 'Local climate and moisture',
    mlHeading: 'How the machine-learning approach fits in',
    mlBody:
      'A Random Forest classifier combines predictions across many decision trees trained on historical crop observations. Rather than claiming certainty, it produces relative model scores that rank candidate crop categories from the existing 22-crop model.',
    mlDetailOneTitle: 'Existing Flask REST API',
    mlDetailOneBody:
      'Predictions come directly from the deployed Python Flask endpoint via POST /predict without altering or retraining the model.',
    mlDetailTwoTitle: 'Separate Supabase knowledge layer',
    mlDetailTwoBody:
      'Crop descriptions, growing requirements, tips, and images are fetched independently from Supabase PostgreSQL and Storage.',
    mlImageAlt: 'Close-up of young green crop sprouts growing in fertile dark soil',
  },
  fields: {
    N: {
      label: 'Nitrogen (N)',
      description: 'Soil nitrogen level using the same units as your trained dataset.',
      placeholder: 'e.g. 90',
    },
    P: {
      label: 'Phosphorus (P)',
      description: 'Soil phosphorus level using the same units as your trained dataset.',
      placeholder: 'e.g. 42',
    },
    K: {
      label: 'Potassium (K)',
      description: 'Soil potassium level using the same units as your trained dataset.',
      placeholder: 'e.g. 43',
    },
    temperature: {
      label: 'Temperature',
      description: 'Ambient temperature measured in degrees Celsius (°C).',
      placeholder: 'e.g. 20.88',
    },
    humidity: {
      label: 'Humidity',
      description: 'Relative air humidity percentage (0 to 100%).',
      placeholder: 'e.g. 82.0',
    },
    ph: {
      label: 'Soil pH',
      description: 'Soil acidity or alkalinity on the standard 0 to 14 pH scale.',
      placeholder: 'e.g. 6.5',
    },
    rainfall: {
      label: 'Rainfall',
      description: 'Total rainfall depth measured in millimeters (mm).',
      placeholder: 'e.g. 202.9',
    },
  },
  form: {
    sectionTitle: 'Crop Recommendation',
    sectionSubtitle:
      'Enter all seven agricultural measurements below. Values are sent directly to the configured Flask API endpoint as JSON.',
    unitNote:
      'Important: Enter Nitrogen (N), Phosphorus (P), and Potassium (K) using the same numeric scale used to train your Random Forest model.',
    soilHeading: 'Soil Measurements',
    climateHeading: 'Climate Measurements',
    submitButton: 'Get Crop Recommendations',
    submittingButton: 'Requesting Recommendations...',
    resetButton: 'Clear Fields',
    validation: {
      required: 'This measurement is required.',
      invalidNumber: 'Please enter a valid number.',
      nonNegative: 'Value cannot be negative.',
      rangeZeroToHundred: 'Humidity must be between 0 and 100%.',
      rangePh: 'Soil pH must be between 0 and 14.',
      summary: 'Please review the highlighted fields before submitting.',
    },
  },
  results: {
    sectionTitle: 'Recommendation Results',
    sectionSubtitle:
      'Three highest-ranked crop categories returned by the Random Forest model, paired with crop reference details retrieved from Supabase.',
    emptyTitle: 'No recommendations yet',
    emptyBody:
      'Submit the seven agricultural measurements in the recommendation form to request predictions from the Flask API.',
    emptyAction: 'Go to Input Form',
    loadingTitle: 'Analyzing measurements',
    loadingBody:
      'Waiting for the Flask API prediction and fetching matching crop reference records from Supabase.',
    errorTitle: 'Unable to retrieve recommendations',
    retryButton: 'Try Again',
    editInputsButton: 'Edit Inputs',
    errors: {
      apiNotConfigured:
        'The prediction service is currently unavailable because the API endpoint has not been configured. Please try again later.',
      timeout:
        'The prediction request timed out. Please confirm the Flask API server is awake and reachable, then try again.',
      network:
        'Could not reach the Flask API. Check your internet connection, API URL, and CORS settings on the server.',
      http: 'The Flask API returned an error response.',
      invalidResponse:
        'The Flask API returned data in an unexpected format. Verify that POST /predict returns status "success" and a recommendations list.',
    },
    scoreNotice:
      'Model Score reflects how the Random Forest model ranked each crop category relative to its training data. It is not a guaranteed probability of real-world farming success.',
    rankingHeading: 'Model ranking',
    modelScoreLabel: 'Model Score',
    topRankLabel: 'Top-Ranked Category',
    rankLabel: 'Rank',
    modelOutputsNote:
      'The model does not explain individual feature weights for this specific prediction; the crop information below is general reference data from Supabase.',
    cropInfoHeading: 'General crop information',
    cropInfoDisclaimer: 'Retrieved independently from Supabase (not generated by the model)',
    submittedSummaryLabel: 'Submitted inputs',
    fallbackImageAlt: 'Botanical placeholder illustration of green leaves and golden grain stalks',
    fields: {
      description: 'Description',
      phRange: 'Soil pH range',
      temperatureRange: 'Temperature range',
      waterRequirements: 'Water requirements',
      soilInformation: 'Soil information',
      growingTips: 'Growing tips',
    },
    placeholders: {
      notSupplied: 'Information not yet supplied.',
      recordMissing:
        'No matching crop_information record was found in Supabase for this crop label.',
      supabaseNotConnected:
        'Detailed crop reference information is currently unavailable.',
      supabaseError:
        'Could not load crop details from Supabase right now. The model ranking above is unaffected.',
    },
  },
  howItWorks: {
    sectionTitle: 'How It Works',
    sectionSubtitle:
      'Six clear steps connect the user interface, the Flask machine-learning service, and the Supabase crop knowledge database.',
    diagramHeading: 'End-to-end request flow',
    steps: [
      {
        number: '01',
        title: 'Enter seven measurements',
        description:
          'Provide Nitrogen (N), Phosphorus (P), Potassium (K), Temperature, Humidity, Soil pH, and Rainfall in the recommendation form.',
      },
      {
        number: '02',
        title: 'Send JSON to the Flask API',
        description:
          'After basic validation, the frontend sends the values via a POST request to the configured /predict endpoint.',
      },
      {
        number: '03',
        title: 'Random Forest analyzes inputs',
        description:
          'The existing trained Random Forest model evaluates the seven parameters across its ensemble of decision trees.',
      },
      {
        number: '04',
        title: 'Return top three crop categories',
        description:
          'Flask responds with the three highest-ranked crop labels alongside their numeric model scores.',
      },
      {
        number: '05',
        title: 'Fetch crop details from Supabase',
        description:
          'The frontend queries the crop_information table in a single batch and resolves image paths from Supabase Storage.',
      },
      {
        number: '06',
        title: 'Display clear, separated results',
        description:
          'Model scores are presented separately from general growing information, with graceful fallbacks for any missing records.',
      },
    ],
    architectureNoteTitle: 'Why separate the ML model from crop descriptions?',
    architectureNoteBody:
      'Keeping the trained model inside Flask and storing educational crop profiles in Supabase allows agricultural text and photographs to be updated without retraining or redeploying the machine-learning service.',
      scoreExplanation: {
  title: 'Understanding Prediction Scores',
  subtitle:
    'Each score shows how strongly the model ranked a crop compared with the other available crop categories.',
  highTitle: 'Around 80% or higher',
  highDescription:
    'A relatively strong model preference for that crop compared with the alternatives.',
  mediumTitle: 'Around 50%',
  mediumDescription:
    'A less decisive preference, meaning the model gives a more moderate score to that crop.',
  lowTitle: 'Below 50%',
  lowDescription:
    'A lower score compared with other recommended crop categories.',
  disclaimer:
    'These scores are generated by the machine-learning model. They are not scientifically calibrated probabilities of crop success and do not guarantee a successful harvest. Actual results depend on local soil, climate, water availability, and farming practices.',
},
  },
  about: {
    sectionTitle: 'About AgroSense',
    sectionSubtitle:
      'An educational software project exploring how machine-learning inference, web APIs, and structured databases work together in agriculture.',
    purposeHeading: 'Project purpose',
    purposeBody:
      'AgroSense – Intelligent Crop Recommendation System demonstrates a realistic full-stack integration pattern: a modern, accessible React frontend communicating with an external Python Flask REST API and a Supabase PostgreSQL and Storage backend.',
    objectivesHeading: 'Educational and technological objectives',
    objectives: [
      'Demonstrate clear separation between user interface, ML inference API, and relational content database.',
      'Practice transparent communication of model outputs by distinguishing relative Model Scores from real-world guarantees.',
      'Support accessible, multilingual agricultural interfaces in English, Amharic, and Afaan Oromo.',
      'Handle missing configuration, network failures, and incomplete database records gracefully.',
    ],
    randomForestHeading: 'What is Random Forest?',
    randomForestBody:
      'Random Forest is an ensemble machine-learning algorithm that builds many independent decision trees during training. When predicting a category for new soil and climate measurements, each tree casts a vote and the combined distribution forms the model score for each of the 22 crop categories.',
    imageAlt: 'Green rice and grain crop rows stretching toward distant hills in soft morning light',
    limitationsHeading: 'Project limitations',
    limitations: [
      'The model evaluates only seven numerical inputs and does not account for pests, diseases, market demand, slope, or soil texture.',
      'Predictions reflect patterns present in the original training dataset and may not generalize equally to every region or microclimate.',
      'Model scores are sensitive to unit consistency—inputs must match the units used during model training.',
      'Crop reference details depend on accurate records supplied in the Supabase crop_information table.',
    ],
    disclaimerHeading: 'Important agricultural disclaimer',
    disclaimerBody:
      'All predictions provided by this application are educational estimates generated by a machine-learning model. Actual crop suitability and harvest outcomes depend on local soil conditions, specific crop varieties, water availability, seasonal weather variability, pests, and farming practices. Consult local agricultural extension specialists before making planting decisions.',
  },
  footer: {
    description:
      'Educational machine-learning frontend integrating seven agricultural inputs with a Flask Random Forest API and Supabase.',
    navigationHeading: 'Sections',
    projectHeading: 'Project Notes',
    educationNote: 'Supports 22 trained crop categories via external Flask REST API.',
    disclaimerShort:
      'Predictions are model estimates, not guaranteed farming outcomes.',
    copyright: 'AgroSense – Intelligent Crop Recommendation System · Educational Project',
  },
};
