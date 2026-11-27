/* Edit this file to add work or replace a GitHub-profile fallback with a repository URL. */
window.BELOW = {
  profile: {
    name: 'Belindo Samson S',
    github: 'https://github.com/Copyrighted-Carrot',
    linkedin: 'https://linkedin.com/in/belindo-samson-s',
    email: 'belindosamson@gmail.com'
  },
  projects: [
    {
      id: 'meal-planner', number: '01', title: 'Meal Planner',
      fullTitle: 'Copyrighted Carrot’s Meal Planner',
      category: 'Everyday systems', kind: 'meal', zone: 'reef',
      position: [13, 31], accent: '#cba36a',
      tagline: 'A little less deciding. A little more cooking.',
      question: 'What should I cook this week?',
      description: 'A meal-planning application that brings recipes, weekly plans, grocery lists, and nutrition information into one place.',
      features: ['Create and save meals, then arrange them into a weekly plan.', 'Keep grocery lists alongside recipes and ingredient-based suggestions.', 'Export a plan as a PDF or CSV and use AI-assisted nutrition features.'],
      engineering: 'A React interface connects to Express services and MongoDB models for meals, weekly plans, and grocery lists. JWT and Google OAuth handle sign-in; Cloudinary stores recipe images. The code separates controllers, services, validation, and ownership checks.',
      decision: 'Weekly plans and recipes have separate data models, so a recipe can be reused while each person keeps their own schedule.',
      technologies: ['React', 'Express', 'MongoDB', 'Gemini API', 'Cloudinary', 'JWT / OAuth'],
      demo: 'meals', repository: 'https://github.com/Copyrighted-Carrot/Meal-planner'
    },
    {
      id: 'cropify', number: '02', title: 'Cropify',
      category: 'Machine learning', kind: 'crop', zone: 'reef',
      position: [37, 31], accent: '#a6b887',
      tagline: 'Better questions for the soil beneath us.',
      question: 'What can soil and a leaf tell us?',
      description: 'An agriculture project bringing together crop recommendation from soil and weather data, and plant-disease classification from images.',
      features: ['Use nitrogen, phosphorus, potassium, temperature, humidity, pH, and rainfall as crop-model inputs.', 'Explore classification models including Random Forest and XGBoost.', 'Classify plant images through a TensorFlow model and a Streamlit interface.'],
      engineering: 'The crop application loads a trained Random Forest model for tabular predictions. The disease-recognition application prepares uploaded images for a TensorFlow model. The archive also includes training notebooks, sample images, a weather interface, and crop guidance.',
      decision: 'Tabular soil measurements and leaf photographs need different models. The project keeps those workflows distinct while presenting them as related farming tools.',
      technologies: ['Python', 'Scikit-learn', 'TensorFlow', 'Streamlit', 'NumPy', 'Pandas'],
      demo: 'crops', repository: 'https://github.com/Copyrighted-Carrot/Cropify'
    },
    {
      id: 'adaptive-streaming', number: '03', title: 'Adaptive Streaming',
      category: 'Media infrastructure', kind: 'film', zone: 'reef',
      position: [63, 31], accent: '#b1c8c4',
      tagline: 'Keep the story moving.',
      question: 'How does a video keep up with a changing connection?',
      description: 'A video pipeline that takes uploaded media through background processing, multiple encoded renditions, and HTTP Live Streaming delivery.',
      features: ['Inspect media and generate an appropriate HLS resolution ladder.', 'Process jobs through BullMQ and Redis, with an internal asynchronous fallback.', 'Send real-time processing progress through Socket.IO and manage media through REST APIs.'],
      engineering: 'Node.js and Express coordinate uploads, metadata, and delivery. FFmpeg produces H.264 renditions and HLS playlists. The source defines a ladder from 360p to 2160p, selected according to the input. SQLite tracks metadata; Docker packages the service.',
      decision: 'Transcoding happens outside the upload request. The queue also has a fallback path for environments where Redis is unavailable.',
      technologies: ['Node.js', 'Express', 'FFmpeg', 'HLS', 'BullMQ / Redis', 'Socket.IO', 'Docker'],
      demo: 'stream', repository: 'https://github.com/Copyrighted-Carrot/karatcast'
    },
    {
      id: 'orderly', number: '04', title: 'Orderly',
      category: 'Desktop craft', kind: 'folder', zone: 'reef',
      position: [87, 31], accent: '#d6b49c',
      tagline: 'A place for the little things.',
      question: 'Where did that file go?',
      description: 'A local desktop utility that organizes files into extension-based categories, with configurable rules, progress feedback, and undo history.',
      features: ['Sort a selected folder using customizable extension rules.', 'Process files in worker threads, with optional recursive sorting and empty-folder cleanup.', 'Record each move so a sorting session can be undone.'],
      engineering: 'Python modules separate configuration, the GUI, file sorting, and history. The sorter uses a thread pool and records source and destination paths. Filename conflicts receive a suffix instead of silently overwriting another file. The archive includes Windows, macOS, and Linux builds.',
      decision: 'File moves are treated as a recorded session. Keeping the original paths makes reversal a first-class part of the workflow.',
      technologies: ['Python', 'Desktop GUI', 'ThreadPoolExecutor', 'JSON history', 'PyInstaller'],
      demo: 'orderly', repository: 'https://github.com/Copyrighted-Carrot/Orderly'
    },
    {
      id: 'orbit-rides', number: '05', title: 'Orbit Rides',
      category: 'Full-stack experiences', kind: 'wheel', zone: 'reef',
      position: [24, 75], accent: '#a9babb',
      tagline: 'The journey starts before the drive.',
      question: 'What makes planning a drive feel effortless?',
      description: 'A car-rental application connecting vehicle discovery, trip planning, and a booking flow, with separate customer and administrator interfaces.',
      features: ['Browse and compare vehicles, select rental dates, and choose a delivery location on a Leaflet map.', 'Connect Supabase account access and stored vehicle data to a Next.js application.', 'Create a Stripe Checkout session and store booking details in Supabase.', 'Explore a trip-cost calculator with sample routes, rental rates, and fuel assumptions.'],
      engineering: 'Next.js App Router and TypeScript organize the customer and administrator flows. Supabase supplies authentication, PostgreSQL data, and image storage; FilePond handles vehicle-image uploads. A server action creates Stripe Checkout sessions. The archive also contains vehicle comparison, wishlists, availability views, and scripted assistant experiments.',
      decision: 'The trip estimator exposes its ingredients: rental days, daily rate, distance, fuel efficiency, and tolls. Changing an assumption makes the total understandable, not just a number on a booking screen.',
      technologies: ['Next.js', 'TypeScript', 'Supabase / PostgreSQL', 'Stripe', 'Leaflet', 'FilePond'],
      sourceNote: 'Based on the supplied project source. The assistant and itinerary components are scripted prototypes. This portfolio sketch does not connect to live availability, payments, or bookings.',
      demo: 'orbit', repository: 'https://github.com/Copyrighted-Carrot/Orbit-Rides'
    },
    {
      id: 'qca-aes', number: '06', title: 'Quantum Garden',
      category: 'QCA / AES research', kind: 'circuit', zone: 'deep',
      accent: '#c7b886',
      tagline: 'Six cells. Seven cells. One much bigger idea.',
      question: 'What happens when a new XOR gate becomes part of AES arithmetic?',
      description: 'Original 6-cell and 7-cell QCA XOR gates are grown into 04 and 08 Xtime multiplier layouts for GF(2⁸). The 8-, 9- and 15-cell XOR bases provide circuit-level comparisons.',
      features: ['Two original standalone XOR layouts: 6 QCA cells and 7 QCA cells, each with two inputs and one output.', 'Built 04/08 Xtime circuits from both proposed bases: 81 / 653 cells (6-cell XOR) and 95 / 734 cells (7-cell XOR).', 'Compare with circuits using 8-, 9- and 15-cell literature-based XOR layouts; inspect real saved coordinates and download source .qca files.', 'Explore the XOR truth table and 8-bit ×04/×08 arithmetic in a local interactive study.'],
      engineering: 'In QCADesigner, original XOR-gate geometries are used as building blocks for binary finite-field arithmetic. Under the AES polynomial x⁸+x⁴+x³+x+1 (0x11B), ×04 is xtime twice and ×08 is xtime three times. The comparison includes 10 native 8-bit multiplier layouts and four standalone XOR files from the supplied source archive.',
      decision: 'Circuit layout quality is not decided by gate size alone. The 6-cell basis minimizes total cells for both multipliers, while the 7-cell basis has the smallest saved ×04 bounding envelope. Separate arithmetic validation from physical polarization and timing validation.',
      technologies: ['QCADesigner', 'Original 6-/7-cell XOR', 'GF(2⁸)', 'AES finite-field arithmetic', 'Clock-zone geometry'],
      sourceNote: 'Native .qca geometry is displayed exactly as saved. Arithmetic and XOR truth tables are mathematically checked in the browser; they do NOT verify the simulated QCA outputs, switching stability, delay, or energy. The 8/9/15-cell layouts are comparison bases, not original XOR claims.',
      reference: { label: 'AES arithmetic · NIST FIPS 197', url: 'https://csrc.nist.gov/pubs/fips/197/final' },
      demo: 'qca', repository: 'https://github.com/Copyrighted-Carrot/QCA-Designer-for-AES'
    },
    {
      id: 'civicflow', number: '07', title: 'CivicFlow',
      fullTitle: 'CivicFlow · City Issue & Response Analytics',
      category: 'Civic technology', kind: 'city', zone: 'reef',
      position: [50, 75], accent: '#91c9bc',
      tagline: 'A city gets better when every report leads somewhere.',
      question: 'How does a street-level complaint become accountable action?',
      description: 'A municipal issue-response prototype linking citizen photo and location reports, team workflows, prioritization, auditable SLAs, and analytics.',
      features: ['Flutter citizen and staff screens for issue reporting, photo evidence, GPS, status, and assignment.', 'FastAPI role-based workflows with duplicate detection, ownership rules, after-action evidence and audit history.', 'Six-factor incident priority model, complaint-pattern analytics, chronological ML evaluation and three dashboard report views.', 'Inspectable example: vary priority inputs and see the project formula update without sending a real complaint.'],
      engineering: 'A Flutter mobile client connects to FastAPI, SQLAlchemy models and authentication controls. The analytics workflow processes 3,600 project complaint records. PostgreSQL modeling, DAX measures and report-page visuals support the BI workflow alongside the API and an SQLite test path.',
      decision: 'A city issue needs both operational follow-through and understandable evidence. Priority is computed from severity, nearby reports, traffic, age, population and recurrence; audit records preserve the lifecycle.',
      technologies: ['Flutter', 'Dart', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Python', 'Power BI'],
      demo: 'civic', repository: 'https://github.com/Copyrighted-Carrot/Civic-Flow'
    },
    {
      id: 'retail-ops', number: '08', title: 'Retail Ops',
      fullTitle: 'Retail Operations Command Center',
      category: 'Data engineering / BI', kind: 'ledger', zone: 'reef',
      position: [76, 75], accent: '#d7b488',
      tagline: 'Turn a thousand moving parts into one clear decision.',
      question: 'Can raw retail data reveal what the business should do next?',
      description: 'An end-to-end retail intelligence system: 15 connected raw sources, validated ETL, a dimensional warehouse, SQL reporting marts and a seven-page management dashboard.',
      features: ['Validate and load 15 linked input datasets through Python and SQL into 8 dimensions and 7 fact tables.', 'Expose 13 reporting views covering margin, inventory, returns, supply chain, campaigns and management actions.', 'Develop a seven-page dashboard and a Power BI modeling kit around SQL reporting views.', 'Compare regional KPIs and priority actions in the interactive field note.'],
      engineering: 'Python, pandas, SQLAlchemy and SQL support repeatable ETL, schema validation and an SQLite warehouse with transactional replacement. PostgreSQL schema definitions and Power Query/DAX assets connect the data model to the business-intelligence reporting workflow.',
      decision: 'A useful dashboard should explain decisions, not just figures. The SQL marts connect regional margin shifts, critical stock positions, supplier delays and action priorities back to interpretable evidence.',
      technologies: ['Python', 'Pandas', 'SQL', 'SQLite', 'PostgreSQL', 'Power Query M', 'DAX', 'JavaScript'],
      demo: 'retail', repository: 'https://github.com/Copyrighted-Carrot/Retail-Ops'
    }
  ]
};
