// Learn Differently: all website content lives in this file.
// Every text field has a Khmer (km) and an English (en) version.
// If one is empty, the site shows the other with a small "English only" / "Khmer only" label.
// See content/README.md for step-by-step instructions.

export default {
  site: {
    // true while the team is reviewing: shows the feedback button and hides the site from search engines.
    preview: true,
    name: "Learn Differently",
    // The address of the live site, used for sharing previews and the sitemap. No slash at the end.
    url: "",
    headline: { km: "", en: "Use the English you already know." },
    tagline: { km: "", en: "Short videos that turn what you studied into something you can say in real life." },
    // Shown on the About page: 2 or 3 short paragraphs.
    // Draft taken from the prototype: the team still needs to confirm it.
    mission: {
      km: ["យើងជាច្រើននាក់រៀនភាសាច្រើនឆ្នាំ ប៉ុន្តែនៅតែស្ទាក់ស្ទើរពេលត្រូវប្រើវា។ ជារឿយៗ បញ្ហាមិនមែននៅត្រង់ការខិតខំទេ គឺនៅត្រង់របៀបដែលយើងត្រូវបានបង្រៀនឱ្យរៀន។ Learn Differently ពន្យល់ជាភាសាខ្មែរ អំពីរបៀបដែលការរៀនដំណើរការ និងរបៀបបញ្ចូលវាទៅក្នុងជីវិតប្រចាំថ្ងៃ។"],
      en: ["Many of us study a language for years and still freeze when we need to use it. Often the problem isn’t effort, it’s how we were taught to learn. Learn Differently explains, in Khmer, how learning works and how to build it into everyday life."]
    },
    // Shown on the About page: one line for each step.
    approach: {
      why: { km: "ហេតុអ្វីការរៀនហាក់ដូចជាជាប់គាំង។", en: "Why learning feels stuck, and how to think about it." },
      what: { km: "អ្វីដែលគួរហាត់មុន។", en: "What to practise first." },
      how: { km: "របៀបហាត់ជាជំហានតូចៗប្រចាំថ្ងៃ។", en: "How to practise in small daily steps." },
      application: { km: "ប្រើវាក្នុងការសន្ទនាពិត។", en: "Using it in real conversations." }
    },
    // One line on the About page saying this is a student-led project.
    studentLed: { km: "", en: "" },
    social: { youtube: "", facebook: "", tiktok: "" },
    contactEmail: ""
  },

  // Newest episodes can go anywhere in the list: the site sorts them by number.
  episodes: [
    {
      id: "ep01",
      number: 1,
      status: "coming-soon", // "published" | "coming-soon"
      releaseMonth: "2027-01", // placeholder, team to confirm
      youtubeId: "",
      lengthMinutes: null,
      thumbnail: "assets/images/ld-hero.webp", // replace with assets/images/ep01-thumbnail.webp when it exists
      // Draft title, summary and key idea taken from the prototype: the team still needs to confirm them.
      title: { km: "និយាយអំពីថ្ងៃម្សិលមិញរបស់អ្នក", en: "Talk about your yesterday" },
      summary: {
        km: "ប្រើកាលអតីតដែលអ្នកធ្លាប់រៀន ដើម្បីនិទានរឿងតូចមួយអំពីថ្ងៃរបស់អ្នក។",
        en: "Use the past tense you already learned to tell one small story about your day."
      },
      keyIdea: {
        km: [
          "យើងភាគច្រើនបានរៀនកាលអតីតនៅសាលា ប៉ុន្តែកម្រប្រើវាក្រៅពីលំហាត់។ វគ្គនេះប្រែក្លាយចំណុចវេយ្យាករណ៍មួយ ទៅជាការសន្ទនាពិតមួយ។",
          "អ្នកមិនចាំបាច់និយាយប្រយោគល្អឥតខ្ចោះទេ។ អ្នកត្រូវការប្រយោគមួយ ដែលអ្នកអាចនិយាយទៅកាន់នរណាម្នាក់បានថ្ងៃនេះ។"
        ],
        en: [
          "Most of us learned the past tense in school, but we rarely use it outside a worksheet. This episode turns one grammar point into one real conversation.",
          "You don’t need perfect sentences. You need one sentence you can actually say to someone today."
        ]
      }, // paragraphs
      transcript: { km: "", en: "" },
      credits: [
        // { role: { km: "", en: "Script" }, name: "" }
      ],
      needsReview: true
    }
  ],

  // Newest articles can go anywhere in the list: the site sorts them by date.
  articles: [
    {
      slug: "start-with-words-you-know",
      category: "mindset", // "mindset" | "study-habits" | "reflection"
      date: "2026-12-05",
      author: "",
      image: "assets/images/ld-hero.webp",
      title: { km: "ចាប់ផ្តើមជាមួយពាក្យដែលអ្នកចេះស្រាប់", en: "You can start with words you already know" },
      summary: { km: "បញ្ជីទិញទំនិញអាចជាចំណុចចាប់ផ្តើមនៃការសន្ទនា។", en: "A shopping list can be a first conversation." },
      body: {
        km: [
          "លីណាស្គាល់ពាក្យ “mango” និង “two” ប៉ុន្តែនាងបារម្ភពីការសន្ទនា។ មុនទៅតូបផ្លែឈើ នាងហាត់និយាយថា “Two mangoes, please.”",
          "ឃ្លាខ្លីនេះជួយឱ្យនាងប្រើពាក្យដែលចេះ។ ទោះអ្នកលក់ឆ្លើយជាខ្មែរក៏ដោយ នាងបានសាកសួរជាអង់គ្លេស។ លើកក្រោយ នាងអាចសួរថា “How much?”"
        ],
        en: [
          "Imagine Lina at a fruit stall. She knows “mango” and “two”, but the whole conversation feels too big. Before she goes, she rehearses one request: “Two mangoes, please.”",
          "That short request gives the words a job. If the seller answers in Khmer, Lina can still name the thing she managed to ask for. Her next step could be one more question: “How much?”"
        ]
      },
      needsReview: true
    },
    {
      slug: "give-english-a-place-in-your-day",
      category: "study-habits",
      date: "2026-12-05",
      author: "",
      image: "assets/images/ld-map.webp",
      title: { km: "រកពេលប្រើភាសាអង់គ្លេសក្នុងជីវិតប្រចាំថ្ងៃ", en: "Give English a place in your day" },
      summary: { km: "ភ្ជាប់សកម្មភាពតូចមួយទៅនឹងអ្វីដែលអ្នកធ្វើស្រាប់។", en: "Tie a small action to something you already do." },
      body: {
        km: [
          "បន្ទាប់ពីចតកង់ ដារាពណ៌នាអ្វីមួយដែលបានឃើញតាមផ្លូវ។ ថ្ងៃចន្ទ គាត់និយាយពីស្ពាន។ ថ្ងៃអង្គារ ស្ពាននោះមានមនុស្សច្រើន។ ផ្លូវដដែលផ្តល់អ្វីថ្មីឱ្យគាត់និយាយ។"
        ],
        en: [
          "After Dara parks his bike, he describes one thing he passed. On Monday it is a bridge. On Tuesday the bridge is busy. The same route gives him something new to say."
        ]
      },
      needsReview: true
    },
    {
      slug: "notice-what-you-can-do-now",
      category: "reflection",
      date: "2026-12-05",
      author: "",
      image: "assets/images/ld-audio.webp",
      title: { km: "សង្កេតមើលអ្វីដែលអ្នកអាចធ្វើបានឥឡូវនេះ", en: "Notice what you can do now" },
      summary: { km: "រក្សាទុកគំរូមួយដែលអ្នកអាចមើលឡើងវិញ។", en: "Keep an example you can return to." },
      body: {
        km: [
          "ពេលដើរលើកដំបូង សូរិយាសរសេរថា “I see a shop.” មួយសប្ដាហ៍ក្រោយ នាងសរសេរថា “I pass the shop where my aunt buys rice.” ពេលអានទាំងពីរ នាងឃើញថាខ្លួនបន្ថែមព័ត៌មានបាន។"
        ],
        en: [
          "On her first walk Soriya wrote, “I see a shop.” A week later she tried the same prompt: “I pass the shop where my aunt buys rice.” Reading both lines helped her notice the extra detail."
        ]
      },
      needsReview: true
    }
  ],

  resources: [
    {
      title: { km: "ការពិសោធន៍ប្រើភាសា ៧ ថ្ងៃ", en: "Seven-Day Language-Use Experiment" },
      description: { km: "កិច្ចការតូចៗ ៧ ក្នុងមួយសប្ដាហ៍។", en: "Seven small daily tasks, one week." },
      type: "pdf", // "pdf" | "google-doc" | "worksheet" | "link"
      url: ""
    }
  ],

  // role: "coordinator" | "writer" | "researcher" | "creative" | "community" | "mentor"
  // Members with no name are not shown. photo is optional: without one, the site shows initials.
  team: [
    { name: "", role: "coordinator", photo: "" },
    { name: "", role: "writer", photo: "" },
    { name: "", role: "researcher", photo: "" },
    { name: "", role: "creative", photo: "" },
    { name: "", role: "community", photo: "" },
    { name: "Soley", role: "mentor", photo: "" }
  ],

  // Words used by the site itself: menus, buttons and labels.
  // Most Khmer here comes from the prototype. Labels the prototype did not have were added
  // by the developer and need checking by the team.
  ui: {
    langName: { km: "ខ្មែរ", en: "EN" },
    switchTo: { km: "Khmer", en: "English" },
    skip: { km: "រំលងទៅមាតិកា", en: "Skip to content" },
    nav: {
      home: { km: "ទំព័រដើម", en: "Home" },
      videos: { km: "វីដេអូ", en: "Videos" },
      articles: { km: "អត្ថបទ", en: "Articles" },
      resources: { km: "ធនធាន", en: "Resources" },
      about: { km: "អំពីយើង", en: "About" }
    },
    mainNav: { km: "ម៉ឺនុយមេ", en: "Main" },
    watchLatest: { km: "មើលវីដេអូចុងក្រោយ", en: "Watch the latest video" },
    latestVideo: { km: "វីដេអូថ្មីបំផុត", en: "Latest video" },
    latestArticles: { km: "អត្ថបទថ្មីៗ", en: "Latest articles" },
    freeResource: { km: "ធនធានឥតគិតថ្លៃ", en: "Free resource" },
    followUs: { km: "តាមដានយើង", en: "Follow us" },
    comingSoon: { km: "ឆាប់ៗនេះ", en: "Coming soon" },
    play: { km: "ចាក់", en: "Play" },
    minutes: { km: "នាទី", en: "min" },
    minRead: { km: "នាទីអាន", en: "min read" },
    keyIdea: { km: "គំនិតសំខាន់", en: "Key idea" },
    transcript: { km: "អត្ថបទវីដេអូ", en: "Transcript" },
    credits: { km: "អ្នករួមចំណែក", en: "Credits" },
    previous: { km: "មុន", en: "Previous" },
    next: { km: "បន្ទាប់", en: "Next" },
    allVideos: { km: "វីដេអូទាំងអស់", en: "All videos" },
    allArticles: { km: "អត្ថបទទាំងអស់", en: "All articles" },
    by: { km: "ដោយ", en: "By" },
    open: { km: "បើក", en: "Open" },
    mission: { km: "បេសកកម្ម", en: "Mission" },
    approach: { km: "វិធីសាស្ត្ររបស់យើង", en: "Our approach" },
    team: { km: "ក្រុមស្ថាបនិក", en: "The founding team" },
    contact: { km: "ទំនាក់ទំនង", en: "Contact" },
    englishOnly: { km: "មានតែភាសាអង់គ្លេស", en: "English only" },
    khmerOnly: { km: "មានតែភាសាខ្មែរ", en: "Khmer only" },
    notFound: { km: "រកមិនឃើញទំព័រនេះទេ", en: "Page not found" },
    backHome: { km: "ត្រឡប់ទៅទំព័រដើម", en: "Back to home" },
    approachSteps: {
      why: { km: "ហេតុអ្វី", en: "Why" },
      what: { km: "អ្វី", en: "What" },
      how: { km: "របៀប", en: "How" },
      application: { km: "ការអនុវត្ត", en: "Application" }
    },
    categories: {
      mindset: { km: "ផ្នត់គំនិត", en: "Mindset" },
      "study-habits": { km: "ទម្លាប់រៀន", en: "Study habits" },
      reflection: { km: "ការឆ្លុះបញ្ចាំង", en: "Reflection" }
    },
    resourceTypes: {
      pdf: { km: "PDF", en: "PDF" },
      "google-doc": { km: "Google Doc", en: "Google Doc" },
      worksheet: { km: "សន្លឹកកិច្ចការ", en: "Worksheet" },
      link: { km: "តំណ", en: "Link" }
    },
    roles: {
      coordinator: { km: "អ្នកសម្របសម្រួលគម្រោង", en: "Project coordinator" },
      writer: { km: "អ្នកសរសេរខ្លឹមសារ", en: "Content writer" },
      researcher: { km: "អ្នកស្រាវជ្រាវ", en: "Researcher" },
      creative: { km: "ក្រុមច្នៃប្រឌិត៖ ស្តូរីប៊ត និងរូបភាព", en: "Creative (storyboard and visuals)" },
      community: { km: "សហគមន៍ និងបណ្ដាញសង្គម", en: "Community and social media" },
      mentor: { km: "អ្នកណែនាំ", en: "Mentor" }
    },
    feedback: {
      button: { km: "ផ្ដល់មតិយោបល់", en: "Leave feedback" },
      title: { km: "មតិយោបល់របស់ក្រុមស្ថាបនិក", en: "Founding team feedback" },
      intro: {
        km: "តើអ្វីដែលល្អ? តើអ្នកចង់ផ្លាស់ប្ដូរអ្វី? ចម្លង ឬទាញយកកំណត់ចំណាំ ដើម្បីចែករំលែកជាមួយក្រុម។",
        en: "What feels right? What would you change? Copy or download your notes to share with the team."
      },
      label: { km: "កំណត់ចំណាំរបស់អ្នក", en: "Your notes" },
      copy: { km: "ចម្លងកំណត់ចំណាំ", en: "Copy notes" },
      copied: { km: "បានចម្លង។", en: "Copied." },
      copyFailed: { km: "សូមជ្រើសអត្ថបទ ហើយចម្លង។", en: "Select the text and copy it." },
      download: { km: "ទាញយកកំណត់ចំណាំ", en: "Download notes" },
      close: { km: "បិទ", en: "Close" }
    }
  }
};
