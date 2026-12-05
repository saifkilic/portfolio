/* Project data. To add a project: add an entry here and put its images in images/<slug>/ (cover.jpg, hero.jpg, 1.jpg, 2.jpg ...). */
window.PROJECTS = [
  {
    "slug": "pak-weather",
    "tl": "Pak|Weather",
    "t": "Pak Weather",
    "cat": "UX Design",
    "tech": [],
    "demo": "",
    "gh": "",
    "d": "A weather app designed for the Pakistan Meteorological Department (PMD), giving the public clear forecasts and conditions.",
    "story": [
      {
        "h": "Overview",
        "p": "The previous app stacked current, hourly and weekly weather in cards over a photo background. The redesign leads with today’s temperature, then an hourly strip and a seven-day forecast, in a dark and a light theme."
      },
      {
        "h": "What’s in the app",
        "l": [
          "Home screen with the current temperature, an hourly strip and a 7-day forecast",
          "Humidity, UV index, visibility, pressure and air quality at a glance",
          "A notification centre for severe weather warnings, rain alerts, temperature drops and UV alerts",
          "Weather maps, advisories and videos in the main navigation"
        ]
      },
      {
        "h": "Process",
        "p": "I started with low-fidelity wireframes for the whole app, more than 15 screens, including splash, home, current weather, hourly forecast, 7-day forecast, weather maps, earthquake history, location search and settings. Then I moved on to the visual design."
      },
      {
        "h": "Project details",
        "kv": [
          [
            "Client",
            "Pakistan Meteorological Department (PMD)"
          ],
          [
            "Platform",
            "Mobile app"
          ],
          [
            "Themes",
            "Dark and light"
          ],
          [
            "Deliverables",
            "Wireframes and UI design"
          ]
        ]
      }
    ],
    "shots": [
      {
        "c": "Wireframes, a selection of the screens"
      },
      {
        "c": "Current conditions and 24-hour forecast"
      },
      {
        "c": "7-day forecast and air quality"
      },
      {
        "c": "Notifications and weather alerts"
      },
      {
        "c": "Before and after"
      }
    ]
  },
  {
    "slug": "dgdp-website",
    "tl": "DGDP|Website",
    "t": "DGDP Website",
    "cat": "UX Design and Full-Stack",
    "tech": [
      "Laravel",
      "PHP"
    ],
    "demo": "",
    "gh": "",
    "d": "A redesigned website and custom CMS for the Directorate General Defence Purchase (DGDP), Ministry of Defence, Pakistan.",
    "story": [
      {
        "h": "Overview",
        "p": "DGDP now works under the Ministry of Defence, following a restructuring, and its website was rebuilt to match. The old site opened on a photo of armoured vehicles under a small logo header. The new one opens on a full-screen hero with a clear main navigation, in a green and white palette."
      },
      {
        "h": "The problem",
        "p": "DGDP had no CMS. Whenever they needed to post news or update the site, they had to file a petition with NITB, and it took days to go through."
      },
      {
        "h": "The solution",
        "p": "Alongside the redesign, I built a custom CMS, so the DGDP team can publish news and update the site themselves, without filing a petition."
      },
      {
        "h": "What’s included",
        "l": [
          "A home page with a full-screen hero",
          "Main navigation: About Us, Departments, Firm Registration, Downloads and Contact Us, plus Login",
          "Inner pages such as History, with a banner and a clean reading layout",
          "A CMS for posting news and managing pages, hero slides, departments, contact offices, data tables, documents and auctions"
        ]
      },
      {
        "h": "Tech stack",
        "kv": [
          [
            "Framework",
            "Laravel"
          ],
          [
            "Language",
            "PHP"
          ]
        ]
      },
      {
        "h": "Project details",
        "kv": [
          [
            "Client",
            "Ministry of Defence, Pakistan (DGDP)"
          ],
          [
            "Platform",
            "Website with a custom CMS"
          ],
          [
            "Role",
            "UX design and full-stack development"
          ],
          [
            "Deliverables",
            "Website redesign and CMS"
          ]
        ]
      }
    ],
    "shots": [
      {
        "c": "History page"
      },
      {
        "c": "CMS dashboard"
      },
      {
        "c": "Before and after"
      }
    ]
  },
  {
    "slug": "brain-tumor-detection",
    "tl": "Brain|Tumor|Detection",
    "t": "Brain Tumor Detection",
    "cat": "Machine Learning",
    "tech": [
      "Python",
      "HOG",
      "GLCM",
      "LBP",
      "Streamlit"
    ],
    "demo": "",
    "gh": "https://github.com/AliBokhari101/Brain-Tumor-Detection-from-MRI-Images",
    "d": "A classical ML pipeline using HOG, GLCM, and LBP feature extraction to detect brain tumors from MRI scans, paired with a Streamlit app for real-time predictions.",
    "bg": "#fff",
    "fill": true,
    "story": [
      {
        "h": "Overview",
        "p": "The model sorts MRI scans into three tumor types: meningioma, glioma and pituitary. It uses hand-crafted image features and classical models, not deep learning."
      },
      {
        "h": "Pipeline",
        "l": [
          "Extract HOG, GLCM and LBP features from each MRI scan",
          "Train and compare four classifiers: Naive Bayes, KNN, SVM and XGBoost",
          "Tune the SVM, the best performer",
          "Serve predictions in a Streamlit app"
        ]
      },
      {
        "h": "Accuracy on 613 scans",
        "kv": [
          [
            "SVM (tuned)",
            "95.8%"
          ],
          [
            "KNN",
            "91.7%"
          ],
          [
            "XGBoost",
            "89.2%"
          ],
          [
            "Naive Bayes",
            "81.4%"
          ]
        ]
      },
      {
        "h": "Tech stack",
        "kv": [
          [
            "Language",
            "Python"
          ],
          [
            "Features",
            "HOG, GLCM, LBP"
          ],
          [
            "Models",
            "Naive Bayes, KNN, SVM, XGBoost"
          ],
          [
            "App",
            "Streamlit"
          ]
        ]
      }
    ],
    "shots": [
      {
        "c": "MRI scans of meningioma, glioma and pituitary tumor in sagittal, coronal and axial views",
        "r": "4/3"
      },
      {
        "c": "Naive Bayes confusion matrix",
        "r": "4/3"
      },
      {
        "c": "KNN confusion matrix",
        "r": "4/3"
      },
      {
        "c": "SVM (tuned) confusion matrix",
        "r": "4/3"
      },
      {
        "c": "XGBoost confusion matrix",
        "r": "4/3"
      }
    ]
  },
  {
    "slug": "youtube-video-downloader",
    "tl": "YouTube|Video|Downloader",
    "t": "YouTube Video Downloader",
    "cat": "Full-Stack",
    "tech": [
      "React",
      "FastAPI"
    ],
    "demo": "",
    "gh": "https://github.com/saifkilic/youtube-video-downloader",
    "d": "A self-hosted downloader that gives you high-quality video with its audio in one file. Most online tools can’t do that, so it downloads the audio and video separately and merges them. Built with React and FastAPI for personal use.",
    "story": [
      {
        "h": "Overview",
        "p": "Paste a YouTube link, pick a quality, and the app gives you a single file with the video and its audio together. It is built for personal use and runs on your own server."
      },
      {
        "h": "The problem",
        "p": "Most online downloaders can’t deliver high-quality video with its audio. At the higher qualities they give you the video without the sound."
      },
      {
        "h": "The fix",
        "p": "The app downloads the audio and the video separately, combines them, and hands you one finished file."
      },
      {
        "h": "How it works",
        "l": [
          "Paste a link and press Show qualities",
          "Pick a quality from 144p to 2160p, with the approximate size shown",
          "Download in one click: the audio and video are fetched separately and combined into one file",
          "A status indicator shows when the app is ready"
        ]
      },
      {
        "h": "Tech stack",
        "kv": [
          [
            "Frontend",
            "React"
          ],
          [
            "Backend",
            "FastAPI"
          ],
          [
            "Hosting",
            "Self-hosted"
          ]
        ]
      }
    ],
    "shots": [
      {
        "c": "Paste a link"
      },
      {
        "c": "Choose a quality"
      },
      {
        "c": "How a download works"
      },
      {
        "c": "Mobile screens"
      }
    ]
  },
  {
    "slug": "gitsearch",
    "tl": "GitSearch",
    "t": "GitSearch",
    "cat": "Frontend",
    "tech": [
      "JavaScript",
      "GitHub API"
    ],
    "demo": "https://gitsearch-kilic.netlify.app/",
    "gh": "https://github.com/saifkilic/Gitsearch",
    "d": "A minimalist dashboard for discovering GitHub talent, allowing users to explore developer profiles, compare users side by side, and save favorite creators.",
    "story": [
      {
        "h": "Overview",
        "p": "Search any GitHub username or keyword. A username opens the person behind the account, with their stats and recent work. A keyword returns repositories whose name or description matches."
      },
      {
        "h": "Features",
        "l": [
          "Developer profiles with public repositories, followers, following and recent repositories",
          "Compare two developers side by side",
          "Bookmark developers and keep them in a saved list stored on the device",
          "Trending developers",
          "A responsive layout for mobile"
        ]
      },
      {
        "h": "Tech stack",
        "kv": [
          [
            "Language",
            "JavaScript"
          ],
          [
            "Data",
            "Public GitHub API"
          ],
          [
            "Privacy",
            "No sign-in, no tracking"
          ]
        ]
      }
    ],
    "shots": [
      {
        "c": "Search"
      },
      {
        "c": "Developer profile"
      },
      {
        "c": "Compare two developers"
      },
      {
        "c": "Saved developers"
      },
      {
        "c": "Mobile screens"
      }
    ]
  },
  {
    "slug": "mantikyolu",
    "tl": "MantikYolu",
    "t": "MantikYolu",
    "cat": "Frontend",
    "tech": [
      "React"
    ],
    "demo": "https://mantikyolu.netlify.app/",
    "gh": "https://github.com/saifkilic/MantikYolu",
    "d": "A logic-building learning platform offering coding challenges, curated resources, and step-by-step guidance for developers sharpening their fundamentals.",
    "bg": "#0b1f1a",
    "story": [
      {
        "h": "Overview",
        "p": "A calm, free place to prepare for interviews, with no sign-up. Students used it to understand data structures and prepare for their DSA exams. Each topic has the intuition first, then runnable code and a video walkthrough."
      },
      {
        "h": "What’s inside",
        "l": [
          "9 data structures and 16 algorithms, each with intuition, runnable code and a video",
          "A timed quiz: ten questions, one subject (data structures, algorithms or logic building) and a difficulty from Easy to Psychopath",
          "Notes: 8 note sets and 11 cheatsheets for quick revision",
          "Curated resources in three tracks: AI field, Web development and Software engineering"
        ]
      },
      {
        "h": "Tech stack",
        "kv": [
          [
            "Frontend",
            "React"
          ],
          [
            "Design",
            "Jade green palette with light and dark themes"
          ]
        ]
      }
    ],
    "shots": [
      {
        "c": "Landing page",
        "r": "1792/592",
        "full": true
      },
      {
        "c": "Quiz setup",
        "r": "1792/592",
        "full": true
      },
      {
        "c": "Software engineering resources",
        "r": "1792/592",
        "full": true
      },
      {
        "c": "Notes and cheatsheets",
        "r": "1792/592",
        "full": true
      },
      {
        "c": "Mobile screens",
        "r": "1312/816",
        "full": true
      }
    ]
  }
];
