import { CARPETS_LIVE } from './launch.js';

/**
 * Category landing pages, carried over from the old site's category pages
 * (furniconcepts.com/acoustic-pods.php, /office-furniture.php, ...) and served
 * at the same URLs. Category.jsx renders any entry: each page is a hero, an
 * optional row of key numbers, then `sections` — lists of content blocks
 * (heading, hook, intro, cards, table, panel, checklist, tags, links,
 * badges, gallery, buttons, faq, stats, columns, text) — and a closing call to action.
 *
 * Rich text is either a string or a list of strings and {label, href} links.
 *
 * A page with a `parent` (e.g. the Dubai / India / Singapore umbrella pages)
 * sits under that category: it is routed, but left out of the menus. Head
 * tags for every page live in data/seo.json (see lib/seo.js).
 * An optional `card` replaces `hero` on the category cards (home page and
 * /categories) where the banner doesn't suit a tall card.
 */
export const CATEGORY_PAGES = [
  {
    "path": "/acoustic-pods.php",
    "name": "Acoustic Pods",
    "hero": "/images/projects/al-futtaim-ho-phone-booth/banner.webp",
    "title": "Acoustic Pods",
    "titleAccent": "in Dubai & the UAE",
    "eyebrow": "Acoustic Pods & Solutions",
    "summary": "Musepod and Zumbooth acoustic pods, phone booths and panels, supplied in Dubai, Abu Dhabi, Sharjah and across the UAE.",
    "stats": [
      {
        "value": "Up to 30dB",
        "label": "Noise reduction with Musepod"
      },
      {
        "value": "GREENGUARD",
        "label": "Certified indoor air quality with Zumbooth"
      },
      {
        "value": "Pods + Panels",
        "label": "Private booths and whole-floor noise control"
      }
    ],
    "sections": [
      [
        {
          "type": "hook",
          "text": "Open-plan offices are great until someone takes a call next to you. Give your team a quiet place to think, talk and focus."
        },
        {
          "type": "intro",
          "text": [
            "We're the regional distributor for ",
            {
              "label": "Musepod",
              "href": "/brands/musepod"
            },
            " and ",
            {
              "label": "Zumbooth",
              "href": "/brands/zumbooth"
            },
            ", two pod makers with very different strengths, plus acoustic panels for the wider floor."
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Pods, Booths & Panels"
        },
        {
          "type": "cards",
          "items": [
            {
              "title": "Musepod",
              "body": [
                "Focus pods for one, meeting pods for small groups, and larger collaboration spaces. Cuts noise by up to 30dB, is made with recycled and FSC-certified materials, and can be finished to match your office."
              ],
              "link": {
                "label": "Explore Musepod",
                "href": "/brands/musepod"
              }
            },
            {
              "title": "Zumbooth",
              "body": [
                "Smart booths that switch lighting and ventilation on when someone steps in. Over 90% recycled materials, GREENGUARD certified for indoor air quality, an aluminium frame, occupancy lights, 200+ colour options and a 2-year warranty."
              ],
              "link": {
                "label": "Explore Zumbooth",
                "href": "/brands/zumbooth"
              }
            },
            {
              "title": "Acoustic Panels & Ceilings",
              "body": [
                "Wall and ceiling treatments that calm the noise across a whole floor, no booth required."
              ]
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Brands"
        },
        {
          "type": "links",
          "items": [
            {
              "label": "Musepod",
              "href": "/brands/musepod"
            },
            {
              "label": "Zumbooth",
              "href": "/brands/zumbooth"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Featured Project: Al Futtaim HO Phone Booth",
          "body": [
            "Office phone booths supplied and installed by Furniconcepts."
          ]
        },
        {
          "type": "gallery",
          "images": [
            "/images/projects/al-futtaim-ho-phone-booth/01.webp",
            "/images/projects/al-futtaim-ho-phone-booth/02.webp",
            "/images/projects/al-futtaim-ho-phone-booth/03.webp"
          ]
        },
        {
          "type": "buttons",
          "items": [
            {
              "label": "View the project",
              "href": "/projects/al-futtaim-ho-phone-booth"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Where to Buy Acoustic Pods in the UAE",
          "body": [
            [
              "Visit or call our Dubai office on ",
              {
                "label": "+971 4 257 9447",
                "href": "tel:+97142579447"
              },
              ", or ",
              {
                "label": "send us your project details",
                "href": "/contact"
              },
              ". We supply and install in Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain."
            ],
            [
              "In India or Singapore? See acoustic pods in ",
              {
                "label": "India",
                "href": "https://www.furniconceptsindia.com/acoustic-pods.php"
              },
              " or ",
              {
                "label": "Singapore",
                "href": "https://furniconcepts.sg/categories/acoustic-pods"
              },
              "."
            ]
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "FAQ"
        },
        {
          "type": "faq",
          "items": [
            {
              "q": "Musepod or Zumbooth?",
              "a": "Musepod leads on sustainable materials and flexible sizes. Zumbooth leads on smart sensors and certified air quality."
            },
            {
              "q": "How much noise do pods block?",
              "a": "Musepod blocks up to 30dB."
            },
            {
              "q": "Are they eco-certified?",
              "a": "Yes. Zumbooth is GREENGUARD certified, and Musepod uses FSC-certified boards."
            },
            {
              "q": "Pod or panel?",
              "a": "A pod gives full privacy. Panels reduce noise across the room at a lower cost."
            },
            {
              "q": "Do pods have ventilation?",
              "a": "Zumbooth has sensor-controlled ventilation."
            },
            {
              "q": "How many pods does an office need?",
              "a": "It depends on headcount and how often people take calls. We'll help you size it."
            },
            {
              "q": "Can pods be moved later?",
              "a": "Musepod's modular design allows reconfiguration."
            }
          ]
        }
      ]
    ],
    "cta": {
      "title": "Your team needs somewhere to hear themselves think.",
      "body": [
        "Let's find the right pod."
      ],
      "buttons": [
        {
          "label": "Find Your Team's Quiet Space",
          "href": "/contact"
        }
      ]
    }
  },
  {
    "path": "/acoustic-solutions.php",
    "name": "Acoustic Solutions",
    "hero": "/images/projects/al-futtaim-ho-phone-booth/06.webp",
    "title": "Acoustic Panels & Sound Solutions",
    "titleAccent": "in Dubai & the UAE",
    "eyebrow": "Workspace Acoustics",
    "summary": "Acoustic wall and ceiling panels, silent pods and phone booths for quieter offices, meeting rooms and auditoriums in Dubai, Abu Dhabi, Sharjah and across the UAE.",
    "stats": [
      {
        "value": "Across the UAE",
        "label": "Dubai, Abu Dhabi, Sharjah and the Northern Emirates"
      },
      {
        "value": "Pods + Panels",
        "label": "Privacy enclosures and broader sound-control systems"
      },
      {
        "value": "End-to-End",
        "label": "Planning, product selection, supply, and execution support"
      }
    ],
    "sections": [
      [
        {
          "type": "heading",
          "title": "Acoustic Wall Panels and Ceiling Systems",
          "body": [
            "Glass-heavy offices and open-plan floors in Dubai often echo. Wall panels reduce echo and make speech clearer. Ceiling tiles, baffles and clouds absorb sound from above. Most rooms need both."
          ]
        },
        {
          "type": "cards",
          "style": "features",
          "items": [
            {
              "title": "Fabric panels",
              "body": [
                "The most common choice, with many colours."
              ],
              "icon": "grid"
            },
            {
              "title": "PET felt panels",
              "body": [
                "An eco-friendly option with a modern look."
              ],
              "icon": "leaf"
            },
            {
              "title": "Wooden panels",
              "body": [
                "A premium finish for lobbies, boardrooms and auditoriums."
              ],
              "icon": "gem"
            },
            {
              "title": "Foam panels",
              "body": [
                "A budget choice for rooms where looks matter less."
              ],
              "icon": "box"
            }
          ]
        },
        {
          "type": "text",
          "text": [
            "Looking for a private space for calls? See our ",
            {
              "label": "acoustic pods",
              "href": "/acoustic-pods.php"
            },
            " and ",
            {
              "label": "office phone booths",
              "href": "/office-pod-phone-booth-supplier-dubai-singapore-india.php"
            },
            "."
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Where to Buy Acoustic Solutions in the UAE",
          "body": [
            [
              "Need a private booth for calls? See our ",
              {
                "label": "office pod and phone booth supplier page",
                "href": "/office-pod-phone-booth-supplier-dubai-singapore-india.php"
              },
              " for sizes, prices and branding options."
            ],
            [
              "Visit or call our Dubai office on ",
              {
                "label": "+971 4 257 9447",
                "href": "tel:+97142579447"
              },
              ", or ",
              {
                "label": "send us your project details",
                "href": "/contact"
              },
              ". We supply and install in Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain."
            ],
            [
              "In India or Singapore? See acoustic solutions in ",
              {
                "label": "India",
                "href": "https://www.furniconceptsindia.com/acoustic-solutions.php"
              },
              " or ",
              {
                "label": "Singapore",
                "href": "https://furniconcepts.sg/categories/acoustic-pods"
              },
              "."
            ]
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "FAQs",
          "body": [
            "Quick answers to common questions about acoustic pods, phone booths, and panel systems."
          ]
        },
        {
          "type": "faq",
          "items": [
            {
              "q": "What is an acoustic pod?",
              "a": "An acoustic pod is a sound-insulated enclosure used for focused work, calls, or meetings inside larger shared spaces."
            },
            {
              "q": "Are office phone booths soundproof?",
              "a": "Office phone booths reduce external noise significantly and improve privacy, though performance depends on the booth design and acoustic specification."
            },
            {
              "q": "What is the cost of acoustic pods in Dubai?",
              "a": "Pricing depends on the pod's size, finish and features. Contact us for a quotation for your project."
            },
            {
              "q": "Do acoustic panels reduce noise?",
              "a": "Yes, acoustic panels reduce echo and improve sound quality, but they do not provide the same enclosed privacy as pods or booths."
            },
            {
              "q": "Which is better: pods or panels?",
              "a": "Pods are better for privacy and enclosed work, while panels are better for broader ambient noise control and speech clarity."
            }
          ]
        }
      ]
    ],
    "cta": {
      "title": "Request Acoustic Consultation Today",
      "body": [
        "Get customized acoustic solutions to fit your workspace needs, whether you need silent pods, office phone booths, acoustic wall panels, or ceiling systems."
      ],
      "buttons": [
        {
          "label": "Contact Us",
          "href": "/contact"
        },
        {
          "label": "Explore Silent Pods Supplier Dubai Solutions",
          "href": "/acoustic-pods-vs-phone-booths.php"
        }
      ]
    }
  },
  {
    "path": "/airport-seating.php",
    "name": "Airport Seating",
    "hero": "/images/categories/airport-seating-hero.webp",
    "card": "/images/categories/airport-seating-card.webp",
    "title": "Airport Seating Supplier",
    "titleAccent": "in Dubai & the UAE",
    "eyebrow": "Airport Seating",
    "summary": "Beam seating, lounge seating and recliners for airports, metro stations and waiting areas in Dubai, Abu Dhabi, Sharjah and across the UAE.",
    "sections": [
      [
        {
          "type": "hook",
          "text": "Travellers sit in a terminal for hours. The seating has to stay comfortable for them and stand up to thousands of people a day."
        },
        {
          "type": "intro",
          "text": [
            "We supply beam seating, lounge seating and recliners for airport terminals, metro stations, hospitals and public waiting areas in Dubai, Abu Dhabi, Sharjah and across the UAE, including ",
            {
              "label": "Leadcom",
              "href": "/brands/leadcom"
            },
            " seating that ships from Dubai stock."
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Where to Buy Airport Seating in the UAE",
          "body": [
            [
              "Visit or call our Dubai office on ",
              {
                "label": "+971 4 257 9447",
                "href": "tel:+97142579447"
              },
              ", or ",
              {
                "label": "send us your project details",
                "href": "/contact"
              },
              ". We supply and install in Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain."
            ],
            [
              "In India or Singapore? See airport seating in ",
              {
                "label": "India",
                "href": "https://www.furniconceptsindia.com/airport-seating.php"
              },
              " or ",
              {
                "label": "Singapore",
                "href": "https://furniconcepts.sg/categories/airport-seating"
              },
              "."
            ]
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Seating for Every Part of the Terminal",
          "body": [
            "Each area of a terminal is used differently, so each one needs its own kind of seat."
          ]
        },
        {
          "type": "cards",
          "style": "features",
          "items": [
            {
              "title": "Departures and Gates",
              "body": [
                "Beam seating in neat rows that takes constant use and keeps walkways clear."
              ],
              "icon": "people"
            },
            {
              "title": "Airport Lounges",
              "body": [
                "Lounge chairs, modular sofas and recliners for VIP and business class areas."
              ],
              "icon": "sofa"
            },
            {
              "title": "Arrivals and Transit",
              "body": [
                "Simple, strong seating for baggage halls and shorter waits."
              ],
              "icon": "clock"
            },
            {
              "title": "Other Terminals",
              "body": [
                "The same seating works in metro, train, bus and ferry terminals."
              ],
              "icon": "globe"
            }
          ]
        }
      ],
      [
        {
          "type": "columns",
          "columns": [
            [
              {
                "type": "heading",
                "title": "How to Choose Airport Seating"
              },
              {
                "type": "panel",
                "blocks": [
                  {
                    "type": "checklist",
                    "items": [
                      "Busy terminal? Choose metal frames and hard-wearing seats.",
                      "Long waits? Look for shaped seats with good back support.",
                      "Layout likely to change? Modular rows can be rearranged.",
                      "Cleaning day and night? Pick smooth surfaces that wipe down fast.",
                      "Premium lounge? Add recliners and soft seating."
                    ]
                  }
                ]
              }
            ],
            [
              {
                "type": "heading",
                "title": "Built For Busy Waiting Areas"
              },
              {
                "type": "tags",
                "items": [
                  "Airport terminals",
                  "VIP and business class lounges",
                  "Metro and train stations",
                  "Bus stations",
                  "Ferry terminals",
                  "Hospitals and public waiting areas"
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Terminal Furniture for Airports, Metro and Bus Stations",
          "body": [
            "We supply terminal furniture for departure gates, arrivals halls, metro stations and bus stations: beam seating, lounge seating and recliners. Send us the terminal layout and the number of seats, and we will reply with options and a quote."
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "FAQ"
        },
        {
          "type": "faq",
          "items": [
            {
              "q": "What types of airport seating do you supply?",
              "a": "Beam seating, lounge seating and recliners."
            },
            {
              "q": "Where in an airport is seating used?",
              "a": "In departure lounges, boarding gates, baggage halls, transit areas and VIP lounges."
            },
            {
              "q": "What is airport seating made from?",
              "a": "Mostly metal frames with hard-wearing seats that are easy to clean. The exact materials depend on the model."
            },
            {
              "q": "Can airport seating be customised?",
              "a": "Yes. We plan the seat type, number of seats and layout around your terminal."
            },
            {
              "q": "Do you have airport seating in stock in Dubai?",
              "a": "Yes, we have Leadcom seating that ships from Dubai stock. Contact us to check the model and quantity you need."
            }
          ]
        }
      ]
    ]
  },
  {
    "path": "/auditorium-seating.php",
    "name": "Auditorium Seating",
    "hero": "/images/projects/etisalat-hq-auditorium/banner.webp",
    "card": "/images/categories/auditorium-seating-card.webp",
    "title": "Auditorium Seating Supplier",
    "titleAccent": "in Dubai & the UAE",
    "eyebrow": "Auditorium Seating",
    "summary": "Fixed, retractable and VIP auditorium seating from Leadcom and Audia Italia, with layout planning and installation in Dubai, Abu Dhabi, Sharjah and across the UAE.",
    "stats": [
      {
        "value": "7 Days",
        "label": "Delivery from Dubai warehouse stock"
      },
      {
        "value": "Up to 50 Rows",
        "label": "Folded flat by Leadcom retractable systems"
      },
      {
        "value": "3D Planned",
        "label": "Layout planning, BIFMA-standard build and on-site installation"
      }
    ],
    "sections": [
      [
        {
          "type": "hook",
          "text": "A three-hour conference is long. A three-hour conference in a bad seat feels endless. We make sure your audience remembers the talk, not the chair."
        },
        {
          "type": "intro",
          "text": [
            "As the regional distributor for ",
            {
              "label": "Leadcom",
              "href": "/brands/leadcom"
            },
            " and ",
            {
              "label": "Audia Italia",
              "href": "/brands/audia-italia"
            },
            ", we supply and install fixed, retractable and custom auditorium seating in Dubai, Abu Dhabi, Sharjah and across the UAE. We plan the layout in 3D, build to BIFMA standards and handle installation ourselves."
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Auditorium Seating Types"
        },
        {
          "type": "cards",
          "items": [
            {
              "title": "Fixed Auditorium Seating",
              "body": [
                "Built for dedicated halls. A 22-inch seat pitch fits the most seats your space legally allows, curved backs support the lower back through long sessions, and the cushioning keeps its shape after 100,000 compressions. Aisle seats come with wider armrests for easy entry."
              ]
            },
            {
              "title": "Retractable (Telescopic) Seating",
              "body": [
                "Need the hall for a conference today and an exhibition tomorrow? Leadcom's motorised systems fold up to 50 rows flat against the wall at the press of a button. Safety sensors, a manual backup and a 5-year mechanism warranty come standard. We pre-assemble seat banks off-site, cutting installation time by around 40%, and keep stock in Dubai for 7-day delivery."
              ]
            },
            {
              "title": "Custom / VIP Theatre Seating (Audia Italia)",
              "body": [
                "Italian-made seating tailored to your venue: finishes, sizes, armrests and upholstery. You'll see the full layout in 3D before anything goes into production."
              ]
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Brands"
        },
        {
          "type": "links",
          "items": [
            {
              "label": "Leadcom",
              "href": "/brands/leadcom"
            },
            {
              "label": "Audia Italia",
              "href": "/brands/audia-italia"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Featured Project: Etisalat HQ Auditorium",
          "body": [
            "VIP auditorium seating from Audia Italia, supplied and installed by Furniconcepts in Dubai."
          ]
        },
        {
          "type": "gallery",
          "images": [
            "/images/projects/etisalat-hq-auditorium/01.webp",
            "/images/projects/etisalat-hq-auditorium/02.webp",
            "/images/projects/etisalat-hq-auditorium/03.webp"
          ]
        },
        {
          "type": "buttons",
          "items": [
            {
              "label": "View the project",
              "href": "/projects/etisalat-hq-auditorium"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Where to Buy Auditorium Seating in the UAE",
          "body": [
            [
              "Visit or call our Dubai office on ",
              {
                "label": "+971 4 257 9447",
                "href": "tel:+97142579447"
              },
              ", or ",
              {
                "label": "send us your project details",
                "href": "/contact"
              },
              ". We supply and install in Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain."
            ],
            [
              "In India or Singapore? See auditorium seating in ",
              {
                "label": "India",
                "href": "https://www.furniconceptsindia.com/auditorium-seating.php"
              },
              " or ",
              {
                "label": "Singapore",
                "href": "https://furniconcepts.sg/categories/auditorium"
              },
              "."
            ]
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "FAQ"
        },
        {
          "type": "faq",
          "items": [
            {
              "q": "Fixed or retractable, which do I need?",
              "a": "Fixed seating gives you maximum capacity and durability. Retractable seating lets one room do many jobs, with a more involved installation."
            },
            {
              "q": "What is telescopic seating?",
              "a": "Seating mounted on platforms that fold and stack against a wall, turning a seated hall into open floor space."
            },
            {
              "q": "What seat pitch do you use?",
              "a": "22 inches centre to centre, to get the most seats within legal spacing."
            },
            {
              "q": "How long does it take?",
              "a": "Retractable systems take 40–45 days, or 15–18 days for premium UAE projects."
            },
            {
              "q": "Can you supply seating for an opening date?",
              "a": "Yes. Dubai warehouse stock supports 7-day delivery."
            },
            {
              "q": "Is installation included?",
              "a": "Yes. We handle 3D planning, manufacturing, delivery and on-site installation."
            },
            {
              "q": "Can seating be customised?",
              "a": "Yes. Audia Italia is fully tailored per venue, and Leadcom offers tablet arms, continental layouts and reinforced backs."
            },
            {
              "q": "Do you work outside the UAE?",
              "a": "Yes. Our India and Singapore teams handle projects there, and this page covers seating for the UAE."
            }
          ]
        }
      ]
    ],
    "cta": {
      "title": "Planning a hall?",
      "body": [
        "Let's map out every seat together."
      ],
      "buttons": [
        {
          "label": "Plan Your Auditorium",
          "href": "/contact"
        }
      ]
    }
  },
  {
    "path": "/hotel-furniture-manufacturers.php",
    "name": "Hotel Furniture",
    "hero": "/images/projects/le-royal-meridian/banner.webp",
    "title": "Hotel & Hospitality Furniture Supplier",
    "titleAccent": "in Dubai & the UAE",
    "eyebrow": "Hospitality Furniture",
    "summary": "Hotel, restaurant and café furniture from SCAB Italy and Worklyffe, plus outdoor umbrellas, in Dubai, Abu Dhabi, Sharjah and across the UAE.",
    "stats": [
      {
        "value": "Lobby to Poolside",
        "label": "Indoor and outdoor spaces planned together"
      },
      {
        "value": "SCAB Italy",
        "label": "Designer lounge seating for lobbies and lounges"
      },
      {
        "value": "Hotel + Cruise",
        "label": "Commercial-grade and marine-grade furniture"
      }
    ],
    "sections": [
      [
        {
          "type": "hook",
          "text": "Guests judge a hotel within seconds of walking in. Make sure the lobby, the lounge and the poolside all say the right thing."
        },
        {
          "type": "intro",
          "text": [
            "We furnish hotels, resorts and restaurants in Dubai, Abu Dhabi, Sharjah and across the UAE, with ",
            {
              "label": "SCAB Italy",
              "href": "/brands/scab-italy"
            },
            " for designer lounge seating and ",
            {
              "label": "Worklyffe",
              "href": "/brands/worklyffe"
            },
            " for lobby and café furniture."
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "What We Offer"
        },
        {
          "type": "cards",
          "items": [
            {
              "title": "Lounge & Lobby Seating",
              "body": [
                "Designer lounge seating from SCAB Italy for lobbies, lounges and waiting areas."
              ],
              "link": {
                "label": "See Lounge Seating",
                "href": "/lounge-seating.php"
              }
            },
            {
              "title": "Guest & Public-Area Furniture",
              "body": [
                "Pieces that reflect your brand, keep guests comfortable, make the most of your space and hold up to heavy footfall."
              ]
            },
            {
              "title": "Outdoor & Poolside Umbrellas",
              "body": [
                "Shade systems for pools and terraces. The Marlin Custom Umbrella features 360° rotation and a concealed-rib, accordion-fold canopy."
              ],
              "link": {
                "label": "See Outdoor & Indoor Umbrellas",
                "href": "/outdoor-indoor-umbrella-supplier.php"
              }
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Brands"
        },
        {
          "type": "links",
          "items": [
            {
              "label": "SCAB Italy",
              "href": "/brands/scab-italy"
            },
            {
              "label": "Worklyffe",
              "href": "/brands/worklyffe"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Featured Project: Le Royal Méridien",
          "body": [
            "Hospitality furniture supplied and installed by Furniconcepts."
          ]
        },
        {
          "type": "gallery",
          "images": [
            "/images/projects/le-royal-meridian/01.webp",
            "/images/projects/le-royal-meridian/02.webp",
            "/images/projects/le-royal-meridian/03.webp"
          ]
        },
        {
          "type": "buttons",
          "items": [
            {
              "label": "View the project",
              "href": "/projects/le-royal-meridian"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Where to Buy Hotel Furniture in the UAE",
          "body": [
            [
              "Visit or call our Dubai office on ",
              {
                "label": "+971 4 257 9447",
                "href": "tel:+97142579447"
              },
              ", or ",
              {
                "label": "send us your project details",
                "href": "/contact"
              },
              ". We supply and install in Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain."
            ],
            [
              "In India or Singapore? See hotel furniture in ",
              {
                "label": "India",
                "href": "https://www.furniconceptsindia.com/hotel-furniture-manufacturers.php"
              },
              " or ",
              {
                "label": "Singapore",
                "href": "https://furniconcepts.sg/categories/hotel-furniture"
              },
              "."
            ]
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "FAQ"
        },
        {
          "type": "faq",
          "items": [
            {
              "q": "Which brands do you supply?",
              "a": "SCAB Italy and Worklyffe."
            },
            {
              "q": "Can you furnish a whole hotel?",
              "a": "Yes, from lobby to poolside."
            },
            {
              "q": "Do you furnish outdoor and pool areas?",
              "a": "Yes, including umbrella systems."
            },
            {
              "q": "Do you supply restaurants?",
              "a": "Yes, restaurants and bars are part of our hospitality work."
            },
            {
              "q": "Is hotel furniture different from cruise furniture?",
              "a": "Yes. Cruise furniture needs marine-grade steel, IMO/SOLAS compliance and salt-resistant finishes. We supply both."
            }
          ]
        }
      ]
    ],
    "cta": {
      "title": "Want guests to feel at home from the moment they arrive?",
      "body": [
        "Let's design it."
      ],
      "buttons": [
        {
          "label": "Elevate Your Guest Spaces",
          "href": "/contact"
        }
      ]
    }
  },
  {
    "path": "/cafe-furniture.php",
    "name": "Cafe Furniture",
    "hero": "/images/categories/cafe-furniture-hero.webp",
    "card": "/images/categories/cafe-furniture-card.webp",
    "title": "Cafe Furniture Supplier",
    "titleAccent": "in Dubai & the UAE",
    "eyebrow": "Cafe Furniture",
    "summary": "Furniconcepts supplies cafe furniture in Dubai, Abu Dhabi, Sharjah and across the UAE. Choose chairs, bar stools and tables from Scab Italy and Worklyffe, for indoor seating and for the terrace.",
    "sections": [
      [
        {
          "type": "heading",
          "title": "What we supply"
        },
        {
          "type": "cards",
          "style": "features",
          "items": [
            {
              "title": "Cafe chairs and armchairs",
              "body": [
                "Brezza, Hug, Koala, Mentha and more from Scab Italy."
              ],
              "icon": "chair"
            },
            {
              "title": "Bar stools",
              "body": [
                "Scab Italy stools in two heights, for counters and high tables."
              ],
              "icon": "stool"
            },
            {
              "title": "Cafe tables and bases",
              "body": [
                "Fixed and folding tables, plus table bases, from Scab Italy."
              ],
              "icon": "grid"
            },
            {
              "title": "Sofas and booth-style seating",
              "body": [
                "Sofas and soft seats from Scab Italy and Worklyffe."
              ],
              "icon": "sofa"
            },
            {
              "title": "Outdoor chairs and tables",
              "body": [
                "Seats and tables for the terrace. We confirm the right model for your spot."
              ],
              "icon": "leaf"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Cafes in the UAE work inside and out",
          "body": [
            "Outdoor seats must stand up to sun and humidity, and indoor seats must be quick to clean between guests. Send us your floor plan and number of covers. Our Dubai team will suggest a mix of tables for two, tables for four and bar seating.",
            [
              "Call our Dubai office: ",
              {
                "label": "+971 4 257 9447",
                "href": "tel:+97142579447"
              },
              "."
            ]
          ]
        },
        {
          "type": "links",
          "items": [
            {
              "label": "Hotel furniture",
              "href": "/hotel-furniture-manufacturers.php"
            },
            {
              "label": "Outdoor umbrellas",
              "href": "/outdoor-indoor-umbrella-supplier.php"
            },
            {
              "label": "Scab Italy furniture",
              "href": "/brands/scab-italy"
            },
            {
              "label": "How to choose restaurant furniture",
              "href": "/how-to-choose-restaurant-furniture.php"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "FAQ"
        },
        {
          "type": "faq",
          "items": [
            {
              "q": "Can I use the same chairs inside and outside?",
              "a": "Many Scab Italy models are made for both. Tell us where the chairs will stand, and we will confirm the right model."
            },
            {
              "q": "Do you supply one cafe or a chain?",
              "a": "Both. For several branches, we keep the same models and finishes on file for the next opening."
            }
          ]
        }
      ]
    ]
  },
  {
    "path": "/hospital-furniture.php",
    "name": "Hospital Furniture",
    "hero": "/images/categories/hospital-furniture-hero.webp",
    "card": "/images/categories/hospital-furniture-card.webp",
    "title": "Hospital & Healthcare Furniture Supplier",
    "titleAccent": "in Dubai & the UAE",
    "eyebrow": "Healthcare Furniture",
    "summary": "Award-winning Nitrocare hospital beds, ICU beds, stretchers and exam chairs, supplied in Dubai, Abu Dhabi, Sharjah and across the UAE.",
    "stats": [
      {
        "value": "60,000m²",
        "label": "Nitrocare production facility"
      },
      {
        "value": "7 Design Awards",
        "label": "Including Red Dot, German Design and iF"
      },
      {
        "value": "Home to ICU",
        "label": "Beds, stretchers, exam chairs and lab furniture"
      }
    ],
    "sections": [
      [
        {
          "type": "hook",
          "text": "In a hospital, every second and every movement counts. Your furniture should help your staff, not slow them down."
        },
        {
          "type": "intro",
          "text": [
            "We're the regional distributor for ",
            {
              "label": "Nitrocare",
              "href": "/brands/nitrocare"
            },
            ", an award-winning medical furniture maker with a 60,000m² production facility. We supply hospital beds, stretchers, ICU furniture and exam chairs in Dubai, Abu Dhabi, Sharjah and across the UAE."
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Hospital Beds & Other Products"
        },
        {
          "type": "cards",
          "items": [
            {
              "title": "Hospital Beds",
              "body": [
                "From home care to ICU. The NITRO HB 7240 is a four-motor home care bed, and the NITRO HB 8140 is a height-adjustable ICU bed. Features include Trendelenburg positioning, CPR quick-release and an 18cm X-ray extension so patients can be imaged without being moved."
              ]
            },
            {
              "title": "Stretchers & Trolleys",
              "body": [
                "Fast, safe patient movement, built to the same standard as our beds."
              ]
            },
            {
              "title": "Exam Chairs",
              "body": [
                "Easy access for doctors, comfort for patients."
              ]
            },
            {
              "title": "Laboratory Furniture",
              "body": [
                "Built to meet healthcare, school and industrial regulations."
              ]
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Nitrocare Awards"
        },
        {
          "type": "badges",
          "items": [
            "Red Dot",
            "German Design Award",
            "iF Design Award",
            "Good Design Award",
            "Good Industrial Design",
            "International Design Award",
            "Product Design Award"
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Brand"
        },
        {
          "type": "links",
          "items": [
            {
              "label": "Nitrocare",
              "href": "/brands/nitrocare"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Furniture for Every Hospital Area",
          "body": [
            "Beds are only the start. We help you furnish the rooms around them too."
          ]
        },
        {
          "type": "cards",
          "style": "features",
          "items": [
            {
              "title": "Patient Rooms",
              "body": [
                "Hospital beds, bedside cabinets, overbed tables and patient chairs that are easy to clean."
              ],
              "icon": "person"
            },
            {
              "title": "Consultation Rooms",
              "body": [
                "Examination tables, doctors' desks, chairs and storage that keep appointments moving."
              ],
              "icon": "posture"
            },
            {
              "title": "Waiting Areas",
              "body": [
                "Comfortable, hard-wearing seats for patients and visitors."
              ],
              "icon": "chair"
            },
            {
              "title": "Nurse Stations and Storage",
              "body": [
                "Nurse stations, carts and supply cabinets that keep everything within reach."
              ],
              "icon": "box"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Featured Project: HealthHub",
          "body": [
            "Healthcare furniture supplied and installed by Furniconcepts."
          ]
        },
        {
          "type": "gallery",
          "images": [
            "/images/projects/healthhub/01.webp",
            "/images/projects/healthhub/02.webp",
            "/images/projects/healthhub/03.webp"
          ]
        },
        {
          "type": "buttons",
          "items": [
            {
              "label": "View the project",
              "href": "/projects/healthhub"
            }
          ]
        }
      ],
      [
        {
          "type": "columns",
          "columns": [
            [
              {
                "type": "heading",
                "title": "How to Choose Hospital Furniture"
              },
              {
                "type": "panel",
                "blocks": [
                  {
                    "type": "checklist",
                    "items": [
                      "Cleaned many times a day? Choose smooth surfaces that wipe down easily.",
                      "Staff on long shifts? Look for ergonomic nurse stations and chairs.",
                      "In use day and night? Pick strong frames made for constant use.",
                      "Patients staying longer? Adjustable beds help them rest.",
                      "Planning a new ward? Start with how patients move through it."
                    ]
                  }
                ]
              }
            ],
            [
              {
                "type": "heading",
                "title": "Built For Healthcare Spaces"
              },
              {
                "type": "tags",
                "items": [
                  "Hospitals",
                  "Clinics",
                  "Diagnostic centres",
                  "Medical laboratories",
                  "Rehabilitation centres",
                  "Specialist care centres"
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Where to Buy Hospital Furniture in the UAE",
          "body": [
            [
              "Visit or call our Dubai office on ",
              {
                "label": "+971 4 257 9447",
                "href": "tel:+97142579447"
              },
              ", or ",
              {
                "label": "send us your project details",
                "href": "/contact"
              },
              ". We supply and install in Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain."
            ],
            [
              "In India or Singapore? See hospital furniture in ",
              {
                "label": "India",
                "href": "https://www.furniconceptsindia.com/hospital-furniture.php"
              },
              " or ",
              {
                "label": "Singapore",
                "href": "https://furniconcepts.sg/categories/hospital"
              },
              "."
            ]
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "FAQ"
        },
        {
          "type": "faq",
          "items": [
            {
              "q": "What do you supply?",
              "a": "Hospital beds, stretchers, trolleys, ICU furniture and exam chairs."
            },
            {
              "q": "What awards has Nitrocare won?",
              "a": "Red Dot, German Design Award, iF Design Award, Good Design Award and more."
            },
            {
              "q": "Do you have ICU beds?",
              "a": "Yes, the NITRO HB 8140."
            },
            {
              "q": "What is a Trendelenburg bed?",
              "a": "A bed that tilts head-down, used during certain procedures and emergencies."
            },
            {
              "q": "Is home care furniture available?",
              "a": "Yes, the NITRO HB 7240."
            },
            {
              "q": "Can you furnish a clinic, not just a hospital?",
              "a": "Yes, including exam chairs and lighter-acuity furniture."
            },
            {
              "q": "Do you supply lab furniture?",
              "a": "Yes."
            }
          ]
        }
      ]
    ],
    "cta": {
      "title": "Equipping a ward or a whole facility?",
      "body": [
        "Let's talk about what your staff need."
      ],
      "buttons": [
        {
          "label": "Equip Your Facility With Nitrocare",
          "href": "/contact"
        }
      ]
    }
  },
  {
    "path": "/lounge-seating.php",
    "name": "Lounge Seating",
    "hero": "/images/projects/etisalat-hq/banner.webp",
    "card": "/images/categories/lounge-seating-card.webp",
    "title": "Lounge Seating Supplier",
    "titleAccent": "in Dubai & the UAE",
    "eyebrow": "Lounge Seating",
    "summary": "Lounge chairs, modular sofas and collaborative seating from SCAB Italy and Worklyffe, in Dubai, Abu Dhabi, Sharjah and across the UAE.",
    "stats": [
      {
        "value": "SCAB Italy",
        "label": "Designer lounge seating built from tough materials"
      },
      {
        "value": "Sofa Vortex",
        "label": "Curved, modular sofa for receptions and lounges"
      },
      {
        "value": "Lobby to Café",
        "label": "Hotels, offices, coworking spaces and cafés"
      }
    ],
    "sections": [
      [
        {
          "type": "hook",
          "text": "The best conversations rarely happen at a desk. Give people a lounge worth lingering in."
        },
        {
          "type": "intro",
          "text": [
            "Lounge chairs, modular sofas and collaborative seating for hotel lobbies, offices, coworking spaces and cafés in Dubai, Abu Dhabi, Sharjah and across the UAE, from ",
            {
              "label": "SCAB Italy",
              "href": "/brands/scab-italy"
            },
            " and ",
            {
              "label": "Worklyffe",
              "href": "/brands/worklyffe"
            },
            "."
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "What We Offer"
        },
        {
          "type": "cards",
          "items": [
            {
              "title": "Designer Lounge Seating",
              "body": [
                "SCAB Italy's collection combines innovative moulding with tough materials, so the same piece works in a hotel lobby or an office breakout area."
              ],
              "link": {
                "label": "Explore SCAB Italy",
                "href": "/brands/scab-italy"
              }
            },
            {
              "title": "Modular Sofas",
              "body": [
                "The curved Sofa Vortex rearranges to fit any reception or lounge. Worklyffe adds furniture for lobbies and cafés."
              ],
              "link": {
                "label": "Explore Worklyffe",
                "href": "/brands/worklyffe"
              }
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Brands"
        },
        {
          "type": "links",
          "items": [
            {
              "label": "SCAB Italy",
              "href": "/brands/scab-italy"
            },
            {
              "label": "Worklyffe",
              "href": "/brands/worklyffe"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Everything Your Lounge Needs",
          "body": [
            "A good lounge is more than one sofa. Bring the whole space together with pieces that match."
          ]
        },
        {
          "type": "cards",
          "style": "features",
          "items": [
            {
              "title": "Lounge Chairs",
              "body": [
                "Comfortable chairs for reception rooms, quiet corners and executive lounges."
              ],
              "icon": "chair"
            },
            {
              "title": "Lounge Sofas",
              "body": [
                "Reception, corner and modular sofas for lobbies and shared spaces."
              ],
              "icon": "sofa"
            },
            {
              "title": "Waiting Area Seating",
              "body": [
                "Welcoming seats for guests, made for busy public areas."
              ],
              "icon": "people"
            },
            {
              "title": "Coffee and Side Tables",
              "body": [
                "Tables that finish the setting and give guests a place for a cup or a laptop."
              ],
              "icon": "grid"
            }
          ]
        }
      ],
      [
        {
          "type": "columns",
          "columns": [
            [
              {
                "type": "heading",
                "title": "How to Choose Lounge Seating"
              },
              {
                "type": "panel",
                "blocks": [
                  {
                    "type": "checklist",
                    "items": [
                      "Guests staying a while? Look for good back support and soft cushions.",
                      "Busy lobby? Choose strong frames and tough fabric.",
                      "Space changes often? Modular pieces are easy to move around.",
                      "Awkward corner? A corner or curved sofa makes use of it.",
                      "Want it to feel like your brand? Match the fabric and colours to your interior."
                    ]
                  }
                ]
              }
            ],
            [
              {
                "type": "heading",
                "title": "Built For Welcoming Spaces"
              },
              {
                "type": "tags",
                "items": [
                  "Hotel lobbies",
                  "Office receptions",
                  "Airport lounges",
                  "Clinics and medical centres",
                  "Coworking spaces",
                  "Cafés and restaurants"
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Where to Buy Lounge Seating in the UAE",
          "body": [
            [
              "Visit or call our Dubai office on ",
              {
                "label": "+971 4 257 9447",
                "href": "tel:+97142579447"
              },
              ", or ",
              {
                "label": "send us your project details",
                "href": "/contact"
              },
              ". We supply and install in Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain."
            ],
            [
              "In India or Singapore? See lounge seating in ",
              {
                "label": "India",
                "href": "https://www.furniconceptsindia.com/lounge-seating.php"
              },
              " or ",
              {
                "label": "Singapore",
                "href": "https://furniconcepts.sg/categories/lounge-seating"
              },
              "."
            ]
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "FAQ"
        },
        {
          "type": "faq",
          "items": [
            {
              "q": "Which brands do you use?",
              "a": "SCAB Italy and Worklyffe."
            },
            {
              "q": "Is lounge seating just for hotels?",
              "a": "No. It works just as well in offices, coworking spaces and cafés."
            },
            {
              "q": "Can lounge seating work in an office?",
              "a": "Yes, especially in breakout and reception areas."
            },
            {
              "q": "Do you supply modular sofas?",
              "a": "Yes, including the Sofa Vortex."
            },
            {
              "q": "Is modular seating better?",
              "a": "It's easier to rearrange as your needs change."
            }
          ]
        }
      ]
    ],
    "cta": {
      "title": "Turn your lobby into a place people want to be.",
      "body": [],
      "buttons": [
        {
          "label": "Design Your Lounge Space",
          "href": "/contact"
        }
      ]
    }
  },
  {
    "path": "/marine-cruise-ship-furniture.php",
    "name": "Marine & Cruise Ship Furniture",
    "hero": "/images/categories/marine-cruise-ship-furniture-uae-hero.webp",
    "card": "/images/categories/marine-cruise-ship-furniture-uae-card.webp",
    "title": "Marine Furniture Supplier for Cruise Ships, Yachts and Boats",
    "titleAccent": "in the UAE",
    "eyebrow": "Marine & Cruise Ship",
    "summary": "Marine furniture uses marine-grade stainless steel and salt-resistant finishes, and ship furniture must meet IMO and SOLAS safety requirements.",
    "stats": [
      {
        "value": "Marine-Grade",
        "label": "Stainless steel frames with salt-resistant finishes"
      },
      {
        "value": "IMO & SOLAS",
        "label": "Cruise ship furniture designed to meet safety requirements"
      },
      {
        "value": "360°",
        "label": "Rotation on the Marlin Custom Cruise Umbrella"
      }
    ],
    "sections": [
      [
        {
          "type": "heading",
          "title": "Marine Furniture for Cruise Ships, Yachts and Boats",
          "body": [
            "Furniconcepts supplies marine furniture in the UAE, from cruise ship deck seating to custom pieces for yachts. Our cruise ship furniture is built from marine-grade stainless steel with salt-resistant finishes, designed to meet IMO and SOLAS safety requirements. For yachts and boats, send your brief and we will confirm what we can build for your vessel."
          ]
        },
        {
          "type": "cards",
          "items": [
            {
              "title": "Cruise Lines and Shipyards",
              "body": [
                "Deck plans and specifications, quoted area by area."
              ],
              "link": {
                "label": "Request a Marine Quote",
                "href": "/contact"
              }
            },
            {
              "title": "Yacht Owners, Captains and Refit Teams",
              "body": [
                "Photos, measurements or drawings of your vessel are enough to start."
              ],
              "link": {
                "label": "Send Your Brief",
                "href": "/contact"
              }
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Marine Furniture We Quote"
        },
        {
          "type": "cards",
          "items": [
            {
              "title": "Cruise Ship Furniture",
              "body": [
                "Deck seating, dining and bar furniture, public-area pieces and custom shade for passenger vessels. Pieces are specified area by area from your deck plans and the standards your class society requires."
              ]
            },
            {
              "title": "Custom Umbrellas and Shade",
              "body": [
                "Our Marlin Custom Cruise Umbrella turns through 360°, hides its ribs and folds its canopy in an accordion style. Shade is sized to the deck and quoted with the seating."
              ],
              "link": {
                "label": "Outdoor Umbrellas",
                "href": "/outdoor-indoor-umbrella-supplier.php"
              }
            },
            {
              "title": "Yacht and Boat Furniture",
              "body": [
                "Deck chairs, cockpit and dining tables, loungers, sofas and cushions, made to your drawings or measurements. Each brief is reviewed and we tell you plainly what we can build."
              ]
            },
            {
              "title": "Refit and Replacement Pieces",
              "body": [
                "Pieces matched to existing deck layouts and fixing points, so a refit does not mean redesigning the deck."
              ]
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Choosing Seating by Area"
        },
        {
          "type": "table",
          "columns": [
            "Area",
            "What matters most",
            "Typical choice"
          ],
          "rows": [
            [
              "Sun deck",
              "UV, wind, salt spray",
              "Stainless steel frames, UV-stable fabric"
            ],
            [
              "Pool deck",
              "Wet and dry cycles, non-slip",
              "Quick-drying, drainable seating"
            ],
            [
              "Alfresco dining",
              "Stability when the vessel moves",
              "Heavier chairs, fixed or weighted tables"
            ],
            [
              "Cockpit or helm area (yachts)",
              "Space, safe fixing, easy cleaning",
              "Custom-made, fixed seating"
            ],
            [
              "Lounges and public areas",
              "Fire-test compliance, humidity, heavy use",
              "Specified with your class society"
            ],
            [
              "Cabins and crew areas",
              "Space, fixing",
              "Compact or built-in pieces"
            ]
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Materials and Finishes: A Buying Guide",
          "body": [
            "General guidance. Confirm the exact specification for your vessel with us and your class society."
          ]
        },
        {
          "type": "table",
          "columns": [
            "Material",
            "Where it works",
            "What to watch"
          ],
          "rows": [
            [
              "Marine-grade stainless steel",
              "Frames, fixings and fittings exposed to salt",
              "Grades differ in salt resistance. Ask which grade is quoted"
            ],
            [
              "Powder-coated metal",
              "Frames that need colour",
              "Coating quality decides how long it lasts at sea"
            ],
            [
              "Teak and hardwood",
              "Decks, tables, a natural look",
              "Needs maintenance and turns grey if left untreated"
            ],
            [
              "Marine fabrics and foam",
              "Cushions, upholstery",
              "UV fade, mould, water retention"
            ],
            [
              "Synthetic weave and moulded plastics",
              "Light outdoor seating",
              "UV stability and fire-test requirements"
            ]
          ]
        }
      ],
      [
        {
          "type": "columns",
          "columns": [
            [
              {
                "type": "heading",
                "eyebrow": "Safety & Approvals",
                "title": "Ask Early, Because These Affect Design"
              },
              {
                "type": "panel",
                "blocks": [
                  {
                    "type": "checklist",
                    "items": [
                      "IMO and SOLAS requirements for your vessel type",
                      "Fire-test requirements for upholstery and finishes, set by your class society or flag state",
                      "How each piece is secured, and what must be stowed in rough weather",
                      "The test reports and certificates your project file needs",
                      "Tell us which standards apply and we will confirm what we can document"
                    ]
                  }
                ]
              }
            ],
            [
              {
                "type": "heading",
                "eyebrow": "Our Process",
                "title": "How an Enquiry Works"
              },
              {
                "type": "tags",
                "items": [
                  "Send the brief: vessel type, areas, drawings or photos, quantities, standards, delivery port and date.",
                  "We review. We confirm what we can supply and raise any material or compliance questions.",
                  "You receive a quote with the specification for each area.",
                  "Approve details. Finishes, dimensions and fixing methods are confirmed before production.",
                  "Delivery to your port or yard. Timelines depend on the order, and we confirm them in the quote."
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Buyer-Specific Routes"
        },
        {
          "type": "cards",
          "items": [
            {
              "title": "Cruise Lines and Ship Operators",
              "body": [
                "Specifications that stay consistent across vessels, and quotes by deck."
              ]
            },
            {
              "title": "Shipyards and Fit-Out Contractors",
              "body": [
                "Quotes built from your drawing package and build schedule."
              ]
            },
            {
              "title": "Yacht Owners, Captains and Managers",
              "body": [
                "A smaller brief, usually with photos and measurements."
              ]
            },
            {
              "title": "Refit Contractors",
              "body": [
                "Replacement and matching pieces for existing layouts."
              ]
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Common Marine Furniture Mistakes"
        },
        {
          "type": "checklist",
          "items": [
            "Choosing by indoor specification instead of salt and UV exposure",
            "Overlooking how pieces are fixed when the vessel moves",
            "Leaving fire-test requirements until after design approval",
            "Ordering cushions and frames separately with no shared finish plan",
            "Skipping a maintenance plan for teak and fabrics"
          ]
        },
        {
          "type": "text",
          "text": [
            "Looking for land-based outdoor furniture? For hotels, resorts and waterfront restaurants, see ",
            {
              "label": "Hospitality Furniture",
              "href": "/hotel-furniture-manufacturers.php"
            },
            "."
          ]
        },
        {
          "type": "buttons",
          "items": [
            {
              "label": "Request a Marine Quote",
              "href": "/contact"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Frequently Asked Questions",
          "body": [
            "Answers on marine-grade materials, IMO and SOLAS, yachts, refits and quotes in the UAE."
          ]
        },
        {
          "type": "faq",
          "items": [
            {
              "q": "What does marine grade mean for furniture?",
              "a": "It means the materials and finishes are chosen to resist salt, moisture and UV. For metal frames, that usually means marine-grade stainless steel with a protective finish."
            },
            {
              "q": "Do you build to IMO and SOLAS requirements?",
              "a": "Our ship furniture is designed to meet IMO and SOLAS safety requirements. Send your class society’s specification and we will confirm what applies."
            },
            {
              "q": "Do you supply yachts and small boats?",
              "a": "Send your brief with drawings or photos. We will tell you clearly what we can build for your vessel."
            },
            {
              "q": "Can you make custom pieces?",
              "a": "Yes. The Marlin Custom Cruise Umbrella is an example of our custom engineering. Share drawings for other pieces and we will review them."
            },
            {
              "q": "How do I choose between stainless steel and teak?",
              "a": "Stainless steel suits salt-exposed frames and fittings. Teak suits decks and tables where a natural finish matters and maintenance is planned. Many vessels use both."
            },
            {
              "q": "Can you match furniture to existing deck fixings in a refit?",
              "a": "Send photos and measurements of the current layout and we will review them."
            },
            {
              "q": "Can seating and umbrellas be quoted together?",
              "a": "Yes. We can quote seating, tables and shade for the same deck in one enquiry."
            },
            {
              "q": "How are cushions and fabrics chosen?",
              "a": "By area. Sun decks need UV-stable fabric, and wet areas need quick-drying materials. Tell us the area and we will advise."
            },
            {
              "q": "What should I send to get an accurate quote?",
              "a": "Vessel type, drawings, quantities, standards, finishes, delivery port and target date."
            },
            {
              "q": "How long does a marine order take?",
              "a": "It depends on the items and quantities. We confirm the timeline in your quote."
            },
            {
              "q": "Do you serve Abu Dhabi as well as Dubai?",
              "a": "Send your delivery port and project location with your enquiry."
            },
            {
              "q": "How do I request a quote?",
              "a": "Use the contact form, email letstalk@furniconcepts.com or call +971 50 378 2215."
            }
          ]
        }
      ]
    ],
    "cta": {
      "title": "Request a Marine Quote",
      "body": [
        "UAE +971 50 378 2215, letstalk@furniconcepts.com"
      ],
      "buttons": [
        {
          "label": "Request a Marine Quote",
          "href": "/contact"
        }
      ]
    }
  },
  {
    "path": "/military-defence-furniture.php",
    "name": "Military & Defence Furniture",
    "hero": "/images/projects/etisalat-hq-auditorium/banner.webp",
    "title": "Military, Army and Defence Furniture Supplier",
    "titleAccent": "in the UAE",
    "eyebrow": "Military & Defence",
    "summary": "Defence furniture is built for continuous use, strict specifications and secure sites. Furniconcepts supplies control room workstations, ergonomic seating, briefing hall seating and secure storage in the UAE.",
    "stats": [
      {
        "value": "Control Rooms",
        "label": "Desks, sit-stand desks, monitor arms and cable spines"
      },
      {
        "value": "1hr & 2hr",
        "label": "Fire-rated safes, plus gun safes and vault doors"
      },
      {
        "value": "ISO 9001:2015",
        "label": "Certified for how projects are scoped and delivered"
      }
    ],
    "sections": [
      [
        {
          "type": "heading",
          "title": "Furniture for Military, Defence and Security Facilities",
          "body": [
            "Furniconcepts supplies furniture for military, defence and security facilities in the UAE: operations and control rooms, briefing and training halls, secure storage, headquarters offices and accommodation. We work from your specification or tender, supply products from authorised brand partners, and confirm in writing what we can and cannot supply before you commit."
          ]
        },
        {
          "type": "cards",
          "items": [
            {
              "title": "Defence Procurement Teams",
              "body": [
                "Send your tender or specification and we will answer it line by line."
              ],
              "link": {
                "label": "Send Your Tender or Brief",
                "href": "/contact"
              }
            },
            {
              "title": "Main Contractors and Fit-Out Partners",
              "body": [
                "Send drawings and quantities for a quote by room or line item."
              ],
              "link": {
                "label": "Request a Quote",
                "href": "/contact"
              }
            },
            {
              "title": "Facilities and Security Managers",
              "body": [
                "Replacing or topping up existing furniture? Send photos and quantities."
              ],
              "link": {
                "label": "Ask About Replacements",
                "href": "/contact"
              }
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Why Defence Furniture Is Judged Differently",
          "body": [
            "Furniture in a defence facility is rarely bought for looks. It is bought to survive three things most offices never face together: continuous use, strict specifications and security restrictions. We build our quotes around these realities rather than treating a defence enquiry as a standard office order."
          ]
        },
        {
          "type": "cards",
          "style": "features",
          "items": [
            {
              "title": "Continuous Use",
              "icon": "clock",
              "body": [
                "An operations desk may be occupied across shifts, so one chair can be used by several people in a day instead of one person for eight hours."
              ]
            },
            {
              "title": "Formal Specifications",
              "icon": "grid",
              "body": [
                "Many defence buyers specify materials, finishes, fire behaviour and documentation in the tender, and expect a supplier to answer line by line."
              ]
            },
            {
              "title": "Security Rules",
              "icon": "people",
              "body": [
                "Delivery, installation and even photography can be restricted, so a supplier needs to plan access and clearance early."
              ]
            },
            {
              "title": "Long Service Life",
              "icon": "gem",
              "body": [
                "Replacement is costly and disruptive on a secure site, so lifetime cost matters more than purchase price."
              ]
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Military Control Room Furniture",
          "body": [
            [
              "For control rooms outside defence, such as security, traffic or trading rooms, see our ",
              {
                "label": "control room furniture page",
                "href": "/control-room-monitoring-furniture.php"
              },
              "."
            ],
            "Control rooms, command centres and operations rooms are the most demanding workstation environments. Operators watch several screens for long periods, often in dim light, and mistakes cost more than in a normal office. This is what we look at when we plan a control room workstation."
          ]
        },
        {
          "type": "cards",
          "items": [
            {
              "title": "Screen Position",
              "body": [
                [
                  "Screens should sit at a comfortable eye height and distance, and an operator should be able to see all of them without twisting. Our ",
                  {
                    "label": "Broad Power",
                    "href": "/brands/broad-power"
                  },
                  " monitor arms come in single, dual and multi-monitor configurations with articulating and rotating adjustment, and desk-clamp or grommet mounting for different desk edges."
                ]
              ]
            },
            {
              "title": "Cable Control",
              "body": [
                "A control room has many cables. Broad Power height-adjustable cable spines route and hide cabling vertically, and they keep cables tidy as desk height changes."
              ]
            },
            {
              "title": "Height Adjustment",
              "body": [
                [
                  {
                    "label": "Markant",
                    "href": "/brands/markant"
                  },
                  " sit-stand desks (Matrix and MOx) have silent motors and programmable height presets, so operators can change posture across a long shift without disturbing the room."
                ]
              ]
            },
            {
              "title": "Seating for Long Shifts",
              "body": [
                [
                  "Our office brands cover task, operator and executive chairs with synchro-tilt mechanisms, adjustable lumbar support, armrests and seat depth adjustment on higher-tier models. ",
                  {
                    "label": "Merryfair",
                    "href": "/brands/merryfair"
                  },
                  "’s range includes a category named 24/Seven, which we can review with you for round-the-clock use. See ",
                  {
                    "label": "Office Furniture",
                    "href": "/office-furniture.php"
                  },
                  "."
                ]
              ]
            },
            {
              "title": "Layout and Sightlines",
              "body": [
                "We plan desk positions around the video wall, the supervisor’s view and the walkways between operators."
              ]
            }
          ]
        },
        {
          "type": "text",
          "text": "We supply the desks, chairs, monitor arms and cable management. If your project needs purpose-built consoles, send the drawings and we will tell you what we can supply and what needs a specialist."
        }
      ],
      [
        {
          "type": "heading",
          "title": "Briefing, Training and Lecture Halls",
          "body": [
            "A defence site often needs rooms where many people sit for long periods: briefings, classroom training, conferences and ceremonies."
          ]
        },
        {
          "type": "cards",
          "items": [
            {
              "title": "Fixed Seating",
              "body": [
                [
                  "Fixed seating for permanent halls, supplied through our auditorium partners ",
                  {
                    "label": "Leadcom",
                    "href": "/brands/leadcom"
                  },
                  " and ",
                  {
                    "label": "Audia Italia",
                    "href": "/brands/audia-italia"
                  },
                  "."
                ]
              ]
            },
            {
              "title": "Retractable Seating",
              "body": [
                "Telescopic seating where a hall must switch between seated and open-floor use, for example a training hall that also holds drills or events."
              ],
              "link": {
                "label": "Telescopic Seating",
                "href": "/telescopic-cinema-seating-manufacturer-dubai.php"
              }
            },
            {
              "title": "Stand Seating",
              "body": [
                [
                  "Stand seating for parade grounds and sports fields through ",
                  {
                    "label": "Jwesys",
                    "href": "/brands/jwesys"
                  },
                  " and Leadcom."
                ]
              ],
              "link": {
                "label": "Stadium Seating",
                "href": "/stadium-seating.php"
              }
            },
            {
              "title": "Training Rooms",
              "body": [
                "Tablet-arm seats for classroom-style teaching, available in Leadcom configurations."
              ]
            }
          ]
        },
        {
          "type": "text",
          "text": [
            "See ",
            {
              "label": "Auditorium & Stadium Seating",
              "href": "/auditorium-seating.php"
            },
            " for details and projects."
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Secure Storage",
          "body": [
            [
              "Not everything can sit on an open shelf. Our ",
              {
                "label": "Safe Lockers",
                "href": "/brands/safe-lockers"
              },
              " range covers eight categories of security storage."
            ]
          ]
        },
        {
          "type": "cards",
          "items": [
            {
              "title": "Fireproof Safes",
              "body": [
                "One-hour and two-hour fire-rated models, with digital password, key and combination lock options."
              ]
            },
            {
              "title": "Gun Safes",
              "body": [
                "Compact handgun safes and biometric quick-access boxes with fingerprint and digital combination locking."
              ]
            },
            {
              "title": "Business Safes",
              "body": [
                "TB-900, TB-670 and TB-608k for office and commercial cash handling."
              ]
            },
            {
              "title": "Vault Doors",
              "body": [
                "Including anti-theft security doors for bank-grade installations."
              ]
            },
            {
              "title": "Custom Safes",
              "body": [
                "DZ-1, DZ-2 and DZ-3 for specialised storage layouts and project-specific requirements."
              ]
            }
          ]
        },
        {
          "type": "text",
          "text": "If your site has an official security classification or accreditation requirement for storage, send it with your enquiry. We make no accreditation claim unless a product’s documents state it."
        }
      ],
      [
        {
          "type": "heading",
          "title": "Headquarters, Accommodation and Medical Rooms"
        },
        {
          "type": "cards",
          "items": [
            {
              "title": "Headquarters, Administration and Meeting Rooms",
              "body": [
                "Defence headquarters are offices with extra rules. We supply desks, workstations, executive and visitor seating, meeting tables, storage and front-desk furniture through the same brand partners we use for corporate clients."
              ],
              "link": {
                "label": "Office Furniture",
                "href": "/office-furniture.php"
              }
            },
            {
              "title": "Accommodation, Messes and Welfare Areas",
              "body": [
                "Living and dining areas take daily wear from many users. Send your layout and numbers, and we will quote furniture for rooms, shared areas and canteens. Where a product falls outside our brand partners’ ranges, we will say so instead of guessing."
              ],
              "link": {
                "label": "Send Your Layout",
                "href": "/contact"
              }
            },
            {
              "title": "Medical and Welfare Rooms",
              "body": [
                [
                  "On-site clinics and sick bays need durable, cleanable furniture: beds, trolleys and clinical seating from ",
                  {
                    "label": "Nitrocare",
                    "href": "/brands/nitrocare"
                  },
                  " and our other healthcare lines."
                ]
              ],
              "link": {
                "label": "Hospital Furniture",
                "href": "/hospital-furniture.php"
              }
            }
          ]
        }
      ],
      [
        {
          "type": "columns",
          "columns": [
            [
              {
                "type": "heading",
                "eyebrow": "Your Brief",
                "title": "What to Tell Us in Your Brief"
              },
              {
                "type": "panel",
                "blocks": [
                  {
                    "type": "checklist",
                    "items": [
                      "Tender or specification reference, and any standards named in it",
                      "Rooms to furnish and their purpose (control room, hall, office, accommodation)",
                      "Quantities and a room plan or drawings",
                      "Fire, security and durability requirements",
                      "Finish, colour and marking restrictions",
                      "Delivery site, access rules and installer clearance",
                      "Installation or supply-only",
                      "Documents needed for your procurement file",
                      "Required delivery date"
                    ]
                  }
                ]
              }
            ],
            [
              {
                "type": "heading",
                "eyebrow": "Our Process",
                "title": "How an Enquiry Works"
              },
              {
                "type": "tags",
                "items": [
                  "Send your brief or tender. We review it against our brand partners’ ranges.",
                  "We respond in writing with what we can supply, what we cannot, and any questions.",
                  "You receive a quote by room or line item, matched to your specification.",
                  "Details are confirmed before ordering: finishes, dimensions, fixing methods and documents.",
                  "Delivery and installation are planned around your site’s access rules. Timelines vary by item and quantity, and we confirm them in the quote."
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Choosing Furniture for a Defence Site: A Practical Guide"
        },
        {
          "type": "table",
          "columns": [
            "Question",
            "Why it matters",
            "What to ask the supplier"
          ],
          "rows": [
            [
              "How many people use each seat per day?",
              "Shared seats wear faster",
              "Is the chair suited to multiple users in a day?"
            ],
            [
              "Is the room dim or screen-heavy?",
              "Glare and posture affect fatigue",
              "Can monitors be positioned at the right height and angle?"
            ],
            [
              "Are cables numerous?",
              "Loose cables are a trip and clutter risk",
              "How are they routed and hidden?"
            ],
            [
              "Is the item fixed or movable?",
              "Affects layout flexibility",
              "How is it fixed, and can it be reconfigured?"
            ],
            [
              "What is the delivery restriction?",
              "Late clearance delays installation",
              "What does installation need from us?"
            ],
            [
              "What does the tender require in writing?",
              "Missing documents can disqualify a bid",
              "Which documents come with the product?"
            ]
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Common Mistakes in Defence Furniture Procurement"
        },
        {
          "type": "checklist",
          "items": [
            "Buying a standard office chair for a 24-hour operations desk",
            "Planning screens after the desks are fixed",
            "Leaving cable routing to the end",
            "Forgetting installer clearance and site access rules",
            "Asking for documents after the order is placed",
            "Choosing the lowest unit price and ignoring service life"
          ]
        },
        {
          "type": "buttons",
          "items": [
            {
              "label": "Request a Military & Defence Quote",
              "href": "/contact"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Frequently Asked Questions",
          "body": [
            "Answers on control rooms, seating, secure storage, tenders and site access for defence facilities in the UAE."
          ]
        },
        {
          "type": "faq",
          "items": [
            {
              "q": "Do you supply furniture for military and defence facilities?",
              "a": "Send your brief or tender, and we will confirm in writing what we can supply."
            },
            {
              "q": "What can you supply for a control or operations room?",
              "a": "Desks, sit-stand desks, ergonomic chairs, and Broad Power monitor arms and cable management for multi-screen workstations. For purpose-built consoles, send drawings and we will confirm what we can supply."
            },
            {
              "q": "Which chairs suit long shifts?",
              "a": "Chairs with synchro-tilt, adjustable lumbar support, armrests and seat depth adjustment suit long shifts. We will recommend options from Cavaletti, Forma5, Merryfair, Bestuhl and Jwesys for your use."
            },
            {
              "q": "Can desks change height during a shift?",
              "a": "Yes. Markant sit-stand desks have silent motors and programmable height presets."
            },
            {
              "q": "How do you keep cables under control?",
              "a": "Broad Power cable spines route and hide cabling vertically, and they adjust with the desk height."
            },
            {
              "q": "Can you supply multi-monitor setups?",
              "a": "Yes. Broad Power monitor arms come in single, dual and multi-monitor configurations."
            },
            {
              "q": "What seating do you offer for briefing halls?",
              "a": "Fixed seating from Leadcom and Audia Italia, and retractable seating where a hall needs to convert."
            },
            {
              "q": "Can you supply seating for parade grounds or stands?",
              "a": "Yes. We supply stand seating through Jwesys and Leadcom."
            },
            {
              "q": "Do you supply safes and vault doors?",
              "a": "Yes. Safe Lockers covers fireproof safes, gun safes, business safes, vault doors and custom safes."
            },
            {
              "q": "What fire ratings do your safes have?",
              "a": "Fireproof models are available with one-hour and two-hour fire ratings."
            },
            {
              "q": "Do your safes support fingerprint access?",
              "a": "Fingerprint locking is available on several models, including gun safes."
            },
            {
              "q": "Can you make a custom safe for our site?",
              "a": "Yes. The DZ series covers custom-made safes for project-specific requirements."
            },
            {
              "q": "Can you work to a government tender?",
              "a": "Send the tender documents and we will tell you what we can quote against."
            },
            {
              "q": "Do your products meet specific military standards?",
              "a": "We do not claim any military standard on this page. Send the standard you need and we will check what documentation exists for each product."
            },
            {
              "q": "Do you hold ISO certification?",
              "a": "Furniconcepts holds ISO 9001:2015 certification covering how projects are scoped, manufactured and delivered."
            },
            {
              "q": "Can you supply accommodation and mess furniture?",
              "a": "Send your layout and quantities, and we will tell you what we can quote."
            },
            {
              "q": "Is installation included?",
              "a": "Tell us whether you need installation or supply only. We confirm this in your quote."
            },
            {
              "q": "Can your installers work on restricted sites?",
              "a": "Send your access and clearance requirements with the brief, and we will plan around them."
            },
            {
              "q": "Can you replace or top up existing furniture?",
              "a": "Send photos, quantities and the current model if you know it, and we will review."
            },
            {
              "q": "Do you supply historic campaign furniture?",
              "a": "No. Our range is for working facilities. Replica campaign furniture is a separate specialist category."
            },
            {
              "q": "Do you serve Abu Dhabi, Dubai and other emirates?",
              "a": "Send your delivery site and we will confirm."
            },
            {
              "q": "How long does an order take?",
              "a": "It depends on the items and quantity. We confirm the timeline in your quote."
            },
            {
              "q": "What documents can you provide?",
              "a": "Product documents vary by brand. Tell us what your file needs and we will confirm what we can provide."
            },
            {
              "q": "How do I request a quote?",
              "a": "Send the brief above through the contact form, email letstalk@furniconcepts.com or call +971 50 378 2215."
            }
          ]
        }
      ]
    ],
    "cta": {
      "title": "Request a Military & Defence Quote",
      "body": [
        "Send your tender or brief. UAE +971 50 378 2215, letstalk@furniconcepts.com"
      ],
      "buttons": [
        {
          "label": "Send Your Tender or Brief",
          "href": "/contact"
        }
      ]
    }
  },
  {
    "path": "/office-furniture.php",
    "name": "Office Furniture",
    "hero": "/images/projects/cushman/banner.webp",
    "title": "Office Furniture Supplier",
    "titleAccent": "in Dubai & the UAE",
    "eyebrow": "Office & Workplace Furniture",
    "summary": "Desks, ergonomic chairs, meeting furniture and storage from Gebbwork, Cavaletti, Forma5 and more, planned and installed across the UAE.",
    "stats": [
      {
        "value": "10+ Brands",
        "label": "Desks, seating, storage and accessories under one roof"
      },
      {
        "value": "Startup to HQ",
        "label": "From a single desk to a full headquarters fit-out"
      },
      {
        "value": "Across the UAE",
        "label": "Dubai, Abu Dhabi, Sharjah and the Northern Emirates"
      }
    ],
    "sections": [
      [
        {
          "type": "hook",
          "text": "Back pain by 4 pm. Cables everywhere. Nowhere to take a quiet call. Most office problems start with the furniture. We fix them from the floor up."
        },
        {
          "type": "intro",
          "text": "From a single startup desk to a full headquarters fit-out, we bring together trusted brands for desks, seating, storage and accessories in Dubai, Abu Dhabi, Sharjah and across the UAE."
        }
      ],
      [
        {
          "type": "heading",
          "title": "Office Furniture Categories"
        },
        {
          "type": "cards",
          "items": [
            {
              "title": "Desks & Workstations",
              "body": [
                "Durable desk lines from Gebbwork, Markant, Libero Italy and Versalink. Markant's Matrix and MOx sit-stand desks have silent motors and saved height presets to keep your team moving. Versalink is our reliable, budget-friendly pick."
              ]
            },
            {
              "title": "Ergonomic & Task Seating",
              "body": [
                "Executive, task and visitor chairs from Cavaletti, Forma5, Bestuhl, Merryfair and Jwesys. Look for synchro-tilt, adjustable lumbar support, headrests and seat-depth adjustment on higher-end models."
              ]
            },
            {
              "title": "Meeting & Training Furniture",
              "body": [
                "Worklyffe tables built for meeting rooms, training spaces and team areas."
              ]
            },
            {
              "title": "Storage",
              "body": [
                "Gebbwork cabinets and bookcases for everyday storage, Safe Lockers for secure personal storage."
              ]
            },
            {
              "title": "Power & Cable Management",
              "body": [
                "Broad Power monitor arms, cable organisers and desk power modules. Clean desks, safer cables."
              ]
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Brands"
        },
        {
          "type": "links",
          "items": [
            {
              "label": "Gebbwork",
              "href": "/brands/gebbwork"
            },
            {
              "label": "Markant",
              "href": "/brands/markant"
            },
            {
              "label": "Cavaletti",
              "href": "/brands/cavaletti"
            },
            {
              "label": "Forma5",
              "href": "/brands/forma5"
            },
            {
              "label": "Worklyffe",
              "href": "/brands/worklyffe"
            },
            {
              "label": "Broad Power",
              "href": "/brands/broad-power"
            },
            {
              "label": "Versalink",
              "href": "/download-profiles/versalink"
            },
            {
              "label": "Safe Lockers",
              "href": "/brands/safe-lockers"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Modular Storage and Workstation Power",
          "body": [
            [
              "Explore ",
              { "label": "Konektra SYSTEM 01 modular furniture", "href": "/brands/konektra" },
              " for low cabinets, open shelves and dividers that can move with your team."
            ],
            [
              "Plan sockets and cable routes around each desk with ",
              { "label": "CMS Electracom workstation power", "href": "/brands/cms-electracom" },
              "."
            ]
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Furniture for Every Part of the Office",
          "body": [
            "From the front door to the last filing cabinet, we can furnish the whole workplace."
          ]
        },
        {
          "type": "cards",
          "style": "features",
          "items": [
            {
              "title": "Reception",
              "body": [
                "Reception desks, visitor chairs and lounge seating that give guests a good first impression."
              ],
              "icon": "sofa"
            },
            {
              "title": "Open Work Areas",
              "body": [
                "Modular workstations and shared bench desks that fit your floor plan."
              ],
              "icon": "people"
            },
            {
              "title": "Offices and Meeting Rooms",
              "body": [
                "Executive desks and chairs, meeting tables and comfortable meeting seats."
              ],
              "icon": "crown"
            },
            {
              "title": "Filing and Storage",
              "body": [
                "Filing cabinets, cupboards, mobile pedestals and lockers that keep the office tidy."
              ],
              "icon": "box"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Featured Project: Open Text",
          "body": [
            "Office furniture supplied and installed by Furniconcepts."
          ]
        },
        {
          "type": "gallery",
          "images": [
            "/images/projects/open-text/01.webp",
            "/images/projects/open-text/02.webp",
            "/images/projects/open-text/03.webp"
          ]
        },
        {
          "type": "buttons",
          "items": [
            {
              "label": "View the project",
              "href": "/projects/open-text"
            }
          ]
        }
      ],
      [
        {
          "type": "columns",
          "columns": [
            [
              {
                "type": "heading",
                "title": "How to Choose Office Furniture"
              },
              {
                "type": "panel",
                "blocks": [
                  {
                    "type": "checklist",
                    "items": [
                      "Long hours at a desk? Choose adjustable lumbar support.",
                      "Prefer a cooler seat? Mesh backs let air through.",
                      "Team still growing? Modular workstations are easy to add to.",
                      "Want people to move more? Height-adjustable desks let them sit or stand.",
                      "Short on floor space? Bench desks and mobile pedestals use less of it."
                    ]
                  }
                ]
              }
            ],
            [
              {
                "type": "heading",
                "title": "Built For Every Workplace"
              },
              {
                "type": "tags",
                "items": [
                  "Corporate offices",
                  "Coworking spaces",
                  "Government offices",
                  "Schools and universities",
                  "Training centres",
                  "Commercial buildings"
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Where to Buy Office Furniture in the UAE",
          "body": [
            [
              "Visit or call our Dubai office on ",
              {
                "label": "+971 4 257 9447",
                "href": "tel:+97142579447"
              },
              ", or ",
              {
                "label": "send us your project details",
                "href": "/contact"
              },
              ". We supply and install in Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain."
            ],
            [
              "In India or Singapore? See office furniture in ",
              {
                "label": "India",
                "href": "https://www.furniconceptsindia.com/office-furniture.php"
              },
              " or ",
              {
                "label": "Singapore",
                "href": "https://furniconcepts.sg/categories/office-furniture"
              },
              "."
            ]
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "FAQ"
        },
        {
          "type": "faq",
          "items": [
            {
              "q": "Which brands do you supply?",
              "a": "Gebbwork, Markant, Cavaletti, Forma5, Worklyffe, Broad Power, Versalink and Safe Lockers."
            },
            {
              "q": "What makes a chair ergonomic?",
              "a": "Adjustable lumbar support, armrests, headrest and seat depth. Synchro-tilt on higher-end chairs reduces spinal pressure when you recline."
            },
            {
              "q": "Do you have sit-stand desks?",
              "a": "Yes, Markant's Matrix and MOx."
            },
            {
              "q": "Are sit-stand desks worth it?",
              "a": "They encourage movement and posture changes through the day, which is why many hybrid and health-focused offices choose them."
            },
            {
              "q": "Can furniture be customised?",
              "a": "Yes, including desk height, chair selection and add-ons like monitor arms."
            },
            {
              "q": "Do you work with startups?",
              "a": "Yes, from budget lines like Versalink to premium Forma5 and Markant."
            },
            {
              "q": "Can you furnish a whole floor at once?",
              "a": "Yes, from workstations to meeting rooms and storage."
            }
          ]
        }
      ]
    ],
    "cta": {
      "title": "Ready for an office your team actually enjoys?",
      "body": [
        "Let's plan it."
      ],
      "buttons": [
        {
          "label": "Furnish Your Office With Us",
          "href": "/contact"
        }
      ]
    }
  },
  {
    "path": "/outdoor-indoor-umbrella-supplier.php",
    "name": "Outdoor & Indoor Umbrellas",
    "hero": "/images/blog/outdoor-umbrellas/hero.webp",
    "title": "Outdoor & Indoor Umbrella Supplier",
    "eyebrow": "Outdoor & Indoor Umbrellas",
    "summary": "Cantilever, centre-pole and Marlin custom umbrellas for hotels, pool decks, restaurants and hospitals, supplied and installed in Dubai, Abu Dhabi, Sharjah and across the UAE.",
    "sections": [
      [
        {
          "type": "heading",
          "title": "Features of Our Umbrella Systems",
          "body": [
            "Each system is chosen for the climate it will face, the space it has to fit and the look the venue needs."
          ]
        },
        {
          "type": "cards",
          "style": "features",
          "items": [
            {
              "title": "UV, Heat & Weather Protection",
              "body": [
                "Fabrics and frames selected for intense UAE sun, summer heat above 45°C and coastal humidity."
              ],
              "icon": "sparkle"
            },
            {
              "title": "Commercial Durability",
              "body": [
                "Frames and canopies built for daily use in hotels, restaurants, hospitals and campuses."
              ],
              "icon": "gear"
            },
            {
              "title": "Premium Presentation",
              "body": [
                "Designs suited to hospitality, rooftop dining and branded guest spaces."
              ],
              "icon": "gem"
            },
            {
              "title": "Space Efficiency",
              "body": [
                "Cantilever, wall-mounted and compact systems for tight urban layouts and busy walkways."
              ],
              "icon": "grid"
            },
            {
              "title": "Customization",
              "body": [
                "Size, fabric, colour, finish and branding matched to each project."
              ],
              "icon": "leaf"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Which Umbrella Suits Your Space?"
        },
        {
          "type": "cards",
          "style": "features",
          "items": [
            {
              "title": "Centre-pole umbrellas",
              "body": [
                "Shade for single tables on terraces and in restaurants."
              ],
              "icon": "globe"
            },
            {
              "title": "Cantilever umbrellas",
              "body": [
                "The pole stands at the side, so nothing blocks the seats. Popular by pools."
              ],
              "icon": "sparkle"
            },
            {
              "title": "Large commercial umbrellas",
              "body": [
                "Cover courtyards, rooftops and beach areas with fewer poles."
              ],
              "icon": "people"
            },
            {
              "title": "Wall-mounted umbrellas",
              "body": [
                "Save floor space on narrow terraces and walkways."
              ],
              "icon": "box"
            }
          ]
        },
        {
          "type": "links",
          "items": [
            {
              "label": "Cantilever or centre-pole: compare",
              "href": "/cantilever-vs-center-pole-umbrellas.php"
            },
            {
              "label": "Commercial umbrella pricing guide",
              "href": "/commercial-umbrella-pricing-guide.php"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Where to Buy Outdoor umbrellas in the UAE",
          "body": [
            [
              "Visit or call our Dubai office on ",
              {
                "label": "+971 4 257 9447",
                "href": "tel:+97142579447"
              },
              ", or ",
              {
                "label": "send us your project details",
                "href": "/contact"
              },
              ". We supply and install in Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain."
            ],
            [
              "In India or Singapore? See outdoor umbrellas in ",
              {
                "label": "India",
                "href": "https://www.furniconceptsindia.com/outdoor-indoor-umbrella-supplier.php"
              },
              " or ",
              {
                "label": "Singapore",
                "href": "https://furniconcepts.sg/categories/outdoor-indoor"
              },
              "."
            ]
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "FAQs",
          "body": [
            "Quick answers for hospitality, healthcare and commercial umbrella projects in Dubai and across the UAE."
          ]
        },
        {
          "type": "faq",
          "items": [
            {
              "q": "Which umbrella works best in the UAE?",
              "a": "Choose strong UV protection and heat-ready fabrics and frames. Cantilever umbrellas are popular on pool decks and terraces because the pole sits to one side and keeps the layout clear."
            },
            {
              "q": "Do you supply umbrellas for hotels, restaurants and hospitals?",
              "a": "Yes. Furniconcepts supplies umbrellas for hotels, resorts, restaurants, cafés, rooftop venues, hospitals and campuses."
            },
            {
              "q": "Can umbrellas be customized for branding?",
              "a": "Yes. Umbrellas can be customized in size, colour, canopy fabric, structure and branding to suit each project."
            },
            {
              "q": "Where in the UAE do you deliver?",
              "a": "We supply and install commercial umbrellas in Dubai, Abu Dhabi, Sharjah and every other emirate."
            },
            {
              "q": "Do you handle installation?",
              "a": "Yes. Furniconcepts coordinates supply planning and installation for commercial umbrella projects."
            }
          ]
        }
      ]
    ],
    "titleAccent": "in Dubai & the UAE",
    "stats": [
      {
        "value": "Climate Ready",
        "label": "Built for UAE heat, sun and coastal humidity"
      },
      {
        "value": "Hospitality Focus",
        "label": "Shade for pools, terraces, rooftops and outdoor dining"
      },
      {
        "value": "Project Support",
        "label": "Sizing, branding, supply and installation coordination"
      }
    ],
    "cta": {
      "title": "Looking for a Commercial Umbrella Supplier?",
      "body": [
        "Furniconcepts supplies umbrella systems for hotels, restaurants, hospitals and outdoor commercial spaces in Dubai, Abu Dhabi, Sharjah and across the UAE. Contact us for a project consultation and quotation."
      ],
      "buttons": [
        {
          "label": "Contact Us",
          "href": "/contact"
        }
      ]
    }
  },
  {
    "path": "/stadium-seating.php",
    "name": "Stadium Seating",
    "hero": "/images/cavaletti/auditorium.jpg",
    "card": "/images/categories/stadium-seating-card.webp",
    "title": "Stadium Seating Supplier",
    "titleAccent": "in Dubai & the UAE",
    "eyebrow": "Stadium Seating",
    "summary": "Fixed, bleacher, retractable and VIP stadium seating from Jwesys and Leadcom, for sports venues in Dubai and across the UAE.",
    "stats": [
      {
        "value": "4 Seating Types",
        "label": "Fixed, bleacher, retractable and VIP"
      },
      {
        "value": "Across the UAE",
        "label": "Dubai, Abu Dhabi, Sharjah and the Northern Emirates"
      }
    ],
    "sections": [
      [
        {
          "type": "hook",
          "text": "Fans will stand for a goal. They shouldn't have to stand because the seats are uncomfortable. We give every stand, from school grounds to arenas, seating that lasts."
        },
        {
          "type": "intro",
          "text": [
            "As the regional distributor for ",
            {
              "label": "Jwesys",
              "href": "/brands/jwesys"
            },
            " and ",
            {
              "label": "Leadcom",
              "href": "/brands/leadcom"
            },
            ", we supply fixed, bleacher, retractable and VIP stadium seating in Dubai, Abu Dhabi, Sharjah and across the UAE."
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Seating Options"
        },
        {
          "type": "cards",
          "items": [
            {
              "title": "Fixed Stadium Chairs",
              "body": [
                "Individual seats for permanent stands, the go-to for most arenas and school grounds."
              ]
            },
            {
              "title": "Bleacher / Bench Seating",
              "body": [
                "Maximum capacity at the lowest cost, ideal for schools and training grounds."
              ]
            },
            {
              "title": "Retractable Seating",
              "body": [
                "Stands that fold away when you need the floor for something else."
              ]
            },
            {
              "title": "VIP / Premium Seating",
              "body": [
                "Better comfort and better sightlines for premium stands and boxes."
              ]
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Brands"
        },
        {
          "type": "links",
          "items": [
            {
              "label": "Jwesys",
              "href": "/brands/jwesys"
            },
            {
              "label": "Leadcom",
              "href": "/brands/leadcom"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "What Good Stadium Seating Needs",
          "body": [
            "Thousands of people use these seats in a single event. These four things keep them comfortable and safe."
          ]
        },
        {
          "type": "cards",
          "style": "features",
          "items": [
            {
              "title": "Clear Views",
              "body": [
                "We plan the rows so everyone can see the pitch, court or stage, and crowds can move in and out easily."
              ],
              "icon": "audience"
            },
            {
              "title": "Strong Build",
              "body": [
                "Tough seats on metal frames, made for big crowds and constant use."
              ],
              "icon": "gear"
            },
            {
              "title": "Easy to Clean",
              "body": [
                "Smooth surfaces that clean quickly between one event and the next."
              ],
              "icon": "sparkle"
            },
            {
              "title": "Your Team Colours",
              "body": [
                "Choose seat colours or branding to match your team or venue."
              ],
              "icon": "gem"
            }
          ]
        }
      ],
      [
        {
          "type": "columns",
          "columns": [
            [
              {
                "type": "heading",
                "title": "How to Choose Stadium Seating"
              },
              {
                "type": "panel",
                "blocks": [
                  {
                    "type": "checklist",
                    "items": [
                      "Permanent stand? Fixed seats give every fan their own place.",
                      "Narrow rows? Folding seats leave more room to pass.",
                      "Need the most capacity? Bench seating fits more people in each row.",
                      "Floor used for other events? Retractable stands fold away.",
                      "Planning a premium area? VIP seats add comfort and legroom."
                    ]
                  }
                ]
              }
            ],
            [
              {
                "type": "heading",
                "title": "Built For Sports and Event Venues"
              },
              {
                "type": "tags",
                "items": [
                  "Football and cricket grounds",
                  "Basketball courts and sports halls",
                  "Indoor arenas",
                  "Concert halls",
                  "Schools and training grounds",
                  "Multipurpose event venues"
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Where to Buy Stadium Seating in the UAE",
          "body": [
            [
              "Visit or call our Dubai office on ",
              {
                "label": "+971 4 257 9447",
                "href": "tel:+97142579447"
              },
              ", or ",
              {
                "label": "send us your project details",
                "href": "/contact"
              },
              ". We supply and install in Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain."
            ],
            [
              "In India or Singapore? See stadium seating in ",
              {
                "label": "India",
                "href": "https://www.furniconceptsindia.com/stadium-seating.php"
              },
              " or ",
              {
                "label": "Singapore",
                "href": "https://furniconcepts.sg/categories/stadium"
              },
              "."
            ]
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "FAQ"
        },
        {
          "type": "faq",
          "items": [
            {
              "q": "What types do you supply?",
              "a": "Fixed, bleacher, retractable and VIP seating."
            },
            {
              "q": "How much does it cost?",
              "a": "It depends on the seating type, quantity and finish. Contact us for a quotation for your venue."
            },
            {
              "q": "What's the cheapest stadium seating?",
              "a": "Bleacher or bench seating, which gives the most capacity per square metre."
            },
            {
              "q": "Which brands do you use?",
              "a": "Jwesys and Leadcom."
            },
            {
              "q": "Fixed or retractable?",
              "a": "Fixed costs less per seat at scale. Retractable costs more but frees up the floor."
            },
            {
              "q": "Can one venue mix seating types?",
              "a": "Yes. Many venues combine fixed stands with a VIP section."
            },
            {
              "q": "Which cities do you serve?",
              "a": "Dubai, Abu Dhabi, Sharjah and every other emirate."
            }
          ]
        }
      ]
    ],
    "cta": {
      "title": "Filling a stand?",
      "body": [
        "Tell us the capacity and we'll do the rest."
      ],
      "buttons": [
        {
          "label": "Get a Stadium Seating Quote",
          "href": "/contact"
        }
      ]
    }
  },
  {
    "path": "/school-furniture.php",
    "name": "School Furniture",
    "hero": "/images/projects/philiphines/banner.webp",
    "card": "/images/categories/school-furniture-card.webp",
    "title": "School & Classroom Furniture Supplier",
    "titleAccent": "in Dubai & the UAE",
    "eyebrow": "Education & School Furniture",
    "summary": "Classroom chairs, modular desks and training seating for schools and colleges in Dubai, Abu Dhabi, Sharjah and across the UAE.",
    "stats": [
      {
        "value": "Rows to Groups",
        "label": "Modular desks that rearrange in minutes"
      },
      {
        "value": "Stackable",
        "label": "Educomfort Pro chairs with optional writing tablet"
      },
      {
        "value": "K-12 to College",
        "label": "Schools, universities and training institutes"
      }
    ],
    "sections": [
      [
        {
          "type": "hook",
          "text": "Rows today, group work tomorrow, exams next week. Classrooms change constantly. Your furniture should keep up."
        },
        {
          "type": "intro",
          "text": "We supply classroom desks, chairs and modular furniture for schools, colleges and training institutes in Dubai, Abu Dhabi, Sharjah and across the UAE, designed to be comfortable for students, tough enough for daily use and easy to rearrange."
        }
      ],
      [
        {
          "type": "heading",
          "title": "Classroom Seating & Other Products"
        },
        {
          "type": "cards",
          "items": [
            {
              "title": "Classroom Seating",
              "body": [
                "The Teachease Chair has a padded seat and a sturdy metal frame for classrooms and training rooms. The Educomfort Pro Chair stacks for easy storage and comes with an optional writing tablet."
              ]
            },
            {
              "title": "Modular Desks & Layouts",
              "body": [
                "Set up rows, groups or open spaces in minutes, and change them whenever your teaching does."
              ]
            },
            {
              "title": "Training & Lecture Seating",
              "body": [
                "Built for training rooms and lecture-style teaching."
              ]
            },
            {
              "title": "Storage",
              "body": [
                "Gebbwork storage lines, as on our Office Furniture page."
              ],
              "link": {
                "label": "See Office Furniture",
                "href": "/office-furniture.php"
              }
            }
          ]
        },
        {
          "type": "intro",
          "text": [
            "Looking for school auditorium or sports ground seating? See ",
            {
              "label": "Auditorium Seating",
              "href": "/auditorium-seating.php"
            },
            " and ",
            {
              "label": "Stadium Seating",
              "href": "/stadium-seating.php"
            },
            "."
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Classroom Layouts Supported"
        },
        {
          "type": "badges",
          "items": [
            "Traditional rows for lectures and exams",
            "Small groups for collaborative work",
            "Open floor for activities, with chairs stacked away"
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Planning a Smart Classroom?",
          "body": [
            [
              "Match the display to the distance from the board to the back row. Explore ",
              { "label": "Teachmint X interactive flat panels", "href": "/brands/teachmint" },
              " alongside your seating plan."
            ]
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Featured Project: Amity School Qusais",
          "body": [
            "School furniture supplied and installed by Furniconcepts in Dubai."
          ]
        },
        {
          "type": "gallery",
          "images": [
            "/images/projects/amity-school/01.webp",
            "/images/projects/amity-school/02.webp",
            "/images/projects/amity-school/03.webp"
          ]
        },
        {
          "type": "buttons",
          "items": [
            {
              "label": "View the project",
              "href": "/projects/amity-school"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Furniture for Educational Institutions",
          "body": [
            "We supply educational institution furniture for schools, colleges, universities and training institutes across the UAE: classroom chairs, student desks, lecture seating and training tables. Tell us the number of rooms and students, and we will plan the layout with you."
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Where to Buy School Furniture in the UAE",
          "body": [
            [
              "Visit or call our Dubai office on ",
              {
                "label": "+971 4 257 9447",
                "href": "tel:+97142579447"
              },
              ", or ",
              {
                "label": "send us your project details",
                "href": "/contact"
              },
              ". We supply and install in Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain."
            ],
            [
              "In India or Singapore? See school furniture in ",
              {
                "label": "India",
                "href": "https://www.furniconceptsindia.com/school-furniture.php"
              },
              " or ",
              {
                "label": "Singapore",
                "href": "https://furniconcepts.sg/categories/school"
              },
              "."
            ]
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "FAQ"
        },
        {
          "type": "faq",
          "items": [
            {
              "q": "What products do you supply?",
              "a": "Teachease and Educomfort Pro chairs, plus modular desk systems."
            },
            {
              "q": "Is the furniture reconfigurable?",
              "a": "Yes, for both row and group layouts."
            },
            {
              "q": "Why choose modular classroom furniture?",
              "a": "It lets teachers switch between rows, groups and open layouts to suit each lesson."
            },
            {
              "q": "Do you supply training institutes?",
              "a": "Yes, with space-saving, stackable seating."
            },
            {
              "q": "Do you supply auditorium seating for schools?",
              "a": "Yes, see Auditorium Seating."
            },
            {
              "q": "Do you supply sports ground seating?",
              "a": "Yes, see Stadium Seating."
            }
          ]
        }
      ]
    ],
    "cta": {
      "title": "Building classrooms students want to learn in?",
      "body": [
        "Let's start with the seating plan."
      ],
      "buttons": [
        {
          "label": "Furnish Your Classrooms",
          "href": "/contact"
        }
      ]
    }
  },
  {
    "path": "/telescopic-cinema-seating-manufacturer-dubai.php",
    "name": "Telescopic Seating",
    "hero": "/images/projects/telescopic/banner.webp",
    "title": "Telescopic Cinema Seating Manufacturer",
    "titleAccent": "in Dubai",
    "eyebrow": "Telescopic",
    "summary": "Retractable seating for cinemas, auditoriums and multi-purpose venues, supplied and installed across the UAE.",
    "stats": [
      {
        "value": "30+",
        "label": "Years of seating and project expertise"
      },
      {
        "value": "15,000+",
        "label": "Global projects delivered across sectors"
      },
      {
        "value": "40-45",
        "label": "Days manufacturing timeline for custom systems"
      }
    ],
    "sections": [
      [
        {
          "type": "heading",
          "title": "Global Brands, Local Expertise",
          "body": [
            "To remain a top telescopic cinema seating manufacturer in Dubai, we work with global leaders whose products meet demanding performance and comfort expectations."
          ]
        },
        {
          "type": "cards",
          "style": "brands",
          "items": [
            {
              "title": "Leadcom Seating",
              "body": [
                "Industry-leading durability, ergonomics, and auditorium-focused engineering for large-format venues."
              ],
              "link": {
                "label": "Explore Leadcom",
                "href": "/brands/leadcom"
              }
            },
            {
              "title": "Audia Italia",
              "body": [
                "Premium European cinema seating with luxury finishes for elevated audience experience."
              ],
              "link": {
                "label": "Explore Audia Italia",
                "href": "/brands/audia-italia"
              }
            },
            {
              "title": "Cavaletti",
              "body": [
                "Advanced auditorium and workspace seating solutions with refined performance and design quality."
              ],
              "link": {
                "label": "Explore Cavaletti",
                "href": "/brands/cavaletti"
              }
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Our Specialized Seating Solutions",
          "body": [
            "From cinema halls to educational auditoriums, Furniconcepts supports venue transformation with seating programs built around comfort, flexibility, and operational performance."
          ]
        },
        {
          "type": "cards",
          "style": "media",
          "items": [
            {
              "title": "Auditorium & Educational Seating",
              "image": "/images/projects/etisalat-hq-auditorium/01.webp",
              "body": [
                "We are among the leading auditorium seating suppliers in Dubai, delivering ergonomic seating with better sightlines and high-density comfort for educational and performance spaces."
              ],
              "list": [
                "High-density foam seating",
                "Ergonomic lumbar support",
                "Enhanced sightlines"
              ]
            },
            {
              "title": "Cinema & Entertainment Seating",
              "image": "/images/projects/star-cinemas/banner.webp",
              "body": [
                "As a trusted cinema seating supplier in the UAE, we deliver everything from standard cinema chairs to luxury recliners and stadium-style seating solutions."
              ],
              "list": [
                "Cinema chairs with cup holders",
                "Luxury recliner seating",
                "Custom home theater seating",
                "Stadium seating solutions"
              ]
            },
            {
              "title": "Telescopic & Retractable Seating Systems",
              "image": "/images/projects/telescopic/02.webp",
              "body": [
                "Our retractable seating systems are built to transform venues quickly without compromising safety, comfort, or finish quality."
              ],
              "list": [
                "Motorized retractable seating",
                "Manual telescopic systems",
                "Custom finishes in fabric, wood, or plastic"
              ]
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Key Features of Our Telescopic Seating Systems",
          "body": [
            "Every system is engineered for daily usability, high audience expectations, and smoother venue operations."
          ]
        },
        {
          "type": "cards",
          "style": "features",
          "items": [
            {
              "title": "Durability",
              "icon": "gem",
              "body": [
                "Heavy-duty steel structure with powder-coated finish for long-term reliability."
              ]
            },
            {
              "title": "Automation",
              "icon": "gear",
              "body": [
                "Motorized operation with smooth folding and dependable transition performance."
              ]
            },
            {
              "title": "Customization",
              "icon": "sparkle",
              "body": [
                "Tailored colors, materials, branding, and finish options for each venue."
              ]
            },
            {
              "title": "Comfort",
              "icon": "posture",
              "body": [
                "Ergonomic form and high-density cushioning built for better audience experience."
              ]
            },
            {
              "title": "Safety",
              "icon": "people",
              "body": [
                "Anti-pinch detailing and internationally aligned compliance-focused specifications."
              ]
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Fixed or Telescopic Seating: Which Do You Need?"
        },
        {
          "type": "cards",
          "style": "features",
          "items": [
            {
              "title": "Fixed seating",
              "body": [
                "Choose fixed seating if the room is used the same way every day, such as a cinema or lecture theatre."
              ],
              "icon": "chair"
            },
            {
              "title": "Telescopic (retractable) seating",
              "body": [
                "Choose telescopic seating if the hall also hosts sports, exams, exhibitions or events. The rows fold back against the wall and the floor is free again."
              ],
              "icon": "audience"
            }
          ]
        },
        {
          "type": "text",
          "text": "Some venues use both."
        }
      ],
      [
        {
          "type": "heading",
          "title": "What to Tell Us for a Quote"
        },
        {
          "type": "checklist",
          "items": [
            "Room size and ceiling height",
            "The number of seats",
            "The floor type",
            "The seat finish (plastic, wood or fabric)",
            "Manual or motorised operation",
            "Your opening date"
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "FAQs",
          "body": [
            "Quick answers about retractable seating systems, customization, timelines, and ongoing support."
          ]
        },
        {
          "type": "faq",
          "items": [
            {
              "q": "What is telescopic seating?",
              "a": "Telescopic seating is a retractable seating system used to create flexible venue layouts by allowing seat rows to fold and stack when not in use."
            },
            {
              "q": "Do you provide customization?",
              "a": "Yes. Furniconcepts offers custom retractable seating solutions based on venue layout, finish requirements, audience capacity, and branding needs."
            },
            {
              "q": "Do you offer maintenance?",
              "a": "Yes. AMC and maintenance support are available to help preserve long-term performance and smooth operation."
            },
            {
              "q": "What is the delivery timeline in the UAE?",
              "a": "Typical production takes 40-45 days. UAE delivery is generally 15-18 days, depending on project scope."
            }
          ]
        }
      ]
    ],
    "cta": {
      "title": "Get a Free Consultation",
      "body": [
        "Looking for the best telescopic cinema seating manufacturer in Dubai or India? Furniconcepts delivers custom design, competitive pricing, expert installation, and project-focused technical support."
      ],
      "buttons": [
        {
          "label": "Get a Free Quote",
          "href": "/contact"
        },
        {
          "label": "WhatsApp Us",
          "href": "https://api.whatsapp.com/send?phone=971503782215&text=I%20want%20a%20quote%20for%20telescopic%20cinema%20seating"
        }
      ]
    }
  },
  {
    "path": "/carpets.php",
    "hidden": !CARPETS_LIVE,
    "name": "Carpets",
    "hero": "/images/projects/etisalat-hq/banner.webp",
    "title": "Commercial Carpet Supplier",
    "titleAccent": "in Dubai & the UAE",
    "eyebrow": "Carpets",
    "summary": "Furniconcepts supplies and installs commercial carpets in Dubai, Abu Dhabi, Sharjah and across the UAE. We work on offices, hotels, auditoriums and showrooms, and can plan the carpet together with the furniture.",
    "sections": [
      [
        {
          "type": "heading",
          "title": "What we supply"
        },
        {
          "type": "checklist",
          "items": [
            "Carpets for offices and meeting rooms",
            "Carpets for hotels, lobbies and corridors",
            "Carpets for auditoriums, cinemas and prayer rooms",
            "Measuring, supply and installation"
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "One team for floor and furniture",
          "body": [
            "When the carpet and the furniture come from one supplier, the colours match and the work follows one schedule. Send us your floor area, the use of the room and your move-in date. Our Dubai team will visit, measure and quote.",
            [
              "Call our Dubai office: ",
              {
                "label": "+971 4 257 9447",
                "href": "tel:+97142579447"
              },
              "."
            ]
          ]
        },
        {
          "type": "links",
          "items": [
            {
              "label": "Office furniture",
              "href": "/office-furniture.php"
            },
            {
              "label": "Hotel furniture",
              "href": "/hotel-furniture-manufacturers.php"
            },
            {
              "label": "Auditorium seating",
              "href": "/auditorium-seating.php"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "FAQ"
        },
        {
          "type": "faq",
          "items": [
            {
              "q": "Do you install the carpet?",
              "a": "Yes. We measure, supply and install."
            },
            {
              "q": "Can you replace a carpet in a working office?",
              "a": "Tell us which areas are in use. We will plan the work floor by floor or outside working hours."
            }
          ]
        }
      ]
    ]
  }
];

/** Hidden pages (`hidden: true`) are kept in the data but not served, listed or linked. */
export const getCategoryByPath = (path) => CATEGORY_PAGES.find((c) => c.path === path && !c.hidden);

/** The top-level categories, for menus and the home page. */
export const TOP_CATEGORIES = CATEGORY_PAGES.filter((c) => !c.parent && !c.hidden);
