import { CARPETS_LIVE } from './launch.js';

/**
 * Category landing pages, carried over from the old site's category pages
 * (furniconcepts.com/acoustic-pods.php, /office-furniture.php, ...) and served
 * at the same URLs. Category.jsx renders any entry: each page is a hero, an
 * optional row of key numbers, then `sections` — lists of content blocks
 * (heading, hook, intro, cards, table, panel, checklist, tags, links, badges,
 * gallery, photos, projects, buttons, faq, stats, columns, text) — and a closing
 * call to action. An optional `lead` is one more section, shown above the products.
 * A heading's `image` puts its section beside that photo; a short price list
 * (a table with no columns) sits beside its text the same way.
 *
 * The `faq` items are the page's only copy of its questions: the FAQ schema in
 * the page's head tags is made from them (lib/seo.js), so the two always match.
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
    "summary": "Furniconcepts supplies and installs acoustic pods in Dubai and across the UAE, for one person or a whole team. Musepod and Zumbooth pods are freestanding, so you get a quiet room in an open office without construction work.",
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
          "title": "Which size do you need?"
        },
        {
          "type": "cards",
          "items": [
            {
              "title": "One person",
              "body": [
                "Solo pods for calls and focused work, such as the Musepod MP Solo or the Zumbooth Solo."
              ]
            },
            {
              "title": "Two people",
              "body": [
                "Duo pods for one-to-one talks and interviews."
              ]
            },
            {
              "title": "Four people",
              "body": [
                "The Musepod Quartet for team meetings."
              ]
            },
            {
              "title": "Larger groups",
              "body": [
                "The Musepod Ensemble, which can include a media wall."
              ]
            }
          ]
        },
        {
          "type": "buttons",
          "items": [
            {
              "label": "Pods or phone booths: how to choose",
              "href": "/acoustic-pods-vs-phone-booths.php"
            },
            {
              "label": "Office phone booths",
              "href": "/office-pod-phone-booth-supplier-dubai-singapore-india.php"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "What to check before you order",
          "image": "/images/blog/office-pod-phone-booth-supplier-dubai-singapore-india/hero.webp"
        },
        {
          "type": "checklist",
          "items": [
            "Floor space, ceiling height and the width of your doors and lift",
            "A power socket close to the pod",
            "Where people walk, so the pod door can open freely",
            "How many people will use it at one time"
          ]
        },
        {
          "type": "text",
          "text": "Send us these details with a floor plan. We will suggest a size and a position."
        }
      ],
      [
        {
          "type": "heading",
          "eyebrow": "Projects by Furniconcepts",
          "title": "Al Futtaim head office",
          "sub": "Phone booths, Dubai",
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
              "q": "How much noise does an acoustic pod block?",
              "a": "Musepod pods reduce noise by up to 30dB. That is enough to keep a call private in a busy open office. No pod is completely silent, so ask us for the test data of the model you choose."
            },
            {
              "q": "Musepod or Zumbooth: which should I choose?",
              "a": "Choose Musepod if you want more sizes, from solo pods to team rooms, and FSC-certified boards. Choose Zumbooth if you want GREENGUARD certified booths with sensors that switch on the light and fresh air. Zumbooth booths have a 2-year warranty."
            },
            {
              "q": "Do acoustic pods have ventilation?",
              "a": "Yes. Both brands have it. Musepod uses dual air circulation, and Zumbooth starts its ventilation when someone enters."
            },
            {
              "q": "Do I need construction work for a pod?",
              "a": "No. The pods are freestanding and plug into a normal power supply. Check with your building management first, as some buildings have their own fit-out rules."
            },
            {
              "q": "Should I buy a pod or acoustic panels?",
              "a": "Buy a pod when people need privacy for calls and meetings. Buy panels when the whole room echoes. Many offices use both."
            },
            {
              "q": "Can we move the pod later?",
              "a": "Yes. Both brands are designed to be moved when your layout changes."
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
    "summary": "Furniconcepts supplies and installs acoustic wall and ceiling panels in Dubai and across the UAE. Panels reduce echo, so people can hear each other clearly in offices, meeting rooms and auditoriums.",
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
    "lead": [
      {
        "type": "heading",
        "title": "Acoustic Wall Panels and Ceiling Systems",
        "body": [
          "Glass-heavy offices and open-plan floors in Dubai often echo. Wall panels reduce echo and make speech clearer. Ceiling tiles, baffles and clouds absorb sound from above. Most rooms need both."
        ]
      },
      {
        "type": "photos",
        "items": [
          {
            "image": "/images/acoustic-panels/fabric-wall-and-ceiling-panels.webp",
            "caption": "Wall and ceiling panels in an open office"
          },
          {
            "image": "/images/acoustic-panels/boardroom-wall-panels.webp",
            "caption": "Wall panels in a boardroom"
          },
          {
            "image": "/images/acoustic-panels/classroom-ceiling-clouds.webp",
            "caption": "Ceiling clouds in a classroom"
          },
          {
            "image": "/images/acoustic-panels/wooden-slat-panels.webp",
            "caption": "Wooden slat panels in a restaurant"
          }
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
    "sections": [
      [
        {
          "type": "heading",
          "title": "Where should the panels go?"
        },
        {
          "type": "cards",
          "items": [
            {
              "title": "Meeting rooms",
              "body": [
                "Start with the wall facing the speaker, then the ceiling above the table."
              ]
            },
            {
              "title": "Open offices",
              "body": [
                "Use ceiling baffles or clouds above the desks, and panels on the longest bare wall."
              ]
            },
            {
              "title": "Auditoriums",
              "body": [
                "Treat the back wall and side walls, where sound bounces back to the stage."
              ]
            }
          ]
        },
        {
          "type": "text",
          "text": "Send us the room size, the ceiling height, photos and the wall and floor materials. We will suggest the type and the area to cover."
        },
        {
          "type": "buttons",
          "items": [
            {
              "label": "How to soundproof an office",
              "href": "/how-to-soundproof-office.php"
            },
            {
              "label": "Acoustic pods",
              "href": "/acoustic-pods.php"
            }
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
              "q": "Do acoustic panels make a room soundproof?",
              "a": "No. Panels reduce echo inside the room and make speech clearer. They do not stop sound passing through a wall. For private calls, use an acoustic pod or a phone booth."
            },
            {
              "q": "Which acoustic panel is best for an office?",
              "a": "Fabric panels are the most common choice and come in many colours. PET felt is lighter and has a modern look. Wooden panels suit lobbies and boardrooms."
            },
            {
              "q": "Do I need wall panels or ceiling panels?",
              "a": "Most rooms need both. Wall panels stop sound bouncing between hard walls. Ceiling tiles, baffles and clouds absorb sound from above, which helps most in open offices."
            },
            {
              "q": "Can panels match our brand colours?",
              "a": "Fabric and felt panels come in many colours. Send us your colour references, and we will confirm the closest match before you order."
            },
            {
              "q": "Do you install the panels?",
              "a": "Yes. We plan, supply and install acoustic panels in Dubai, Abu Dhabi, Sharjah and the other emirates."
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
    "summary": "Furniconcepts supplies airport and terminal seating in Dubai, Abu Dhabi and across the UAE. Our range covers beam seating for gates, lounge seating and recliners for VIP areas, from Leadcom and Parin.",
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
          "image": "/images/blog/airport-transport-furniture/hero.webp",
          "body": [
            "We supply terminal furniture for departure gates, arrivals halls, metro stations and bus stations: beam seating, lounge seating and recliners. Send us the terminal layout and the number of seats, and we will reply with options and a quote."
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "What does airport seating cost?",
          "body": [
            "These are typical ranges per seat from our cost guide. Quantity, upholstery and power sockets change the price."
          ]
        },
        {
          "type": "table",
          "columns": [],
          "rows": [
            [
              "Basic beam seating",
              "AED 300 to AED 900"
            ],
            [
              "Mid-range waiting chairs",
              "AED 900 to AED 2,000"
            ],
            [
              "Premium lounge seating",
              "AED 2,000 to AED 6,000 and above"
            ],
            [
              "Recliners and VIP seating",
              "AED 4,000 to AED 12,000 and above"
            ]
          ]
        },
        {
          "type": "buttons",
          "items": [
            {
              "label": "Airport seating cost guide",
              "href": "/airport-seating-cost-dubai.php"
            },
            {
              "label": "Waiting area seating",
              "href": "/waiting-area-furniture-guide.php"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "What to tell us for a quote",
          "image": "/images/categories/airport-seating-card.webp"
        },
        {
          "type": "checklist",
          "items": [
            "The terminal or station layout, or the size of the waiting area",
            "The number of seats, and how many need armrests or tables",
            "Metal, PU or upholstered seats",
            "Your delivery date and site access rules"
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
              "q": "What is beam seating?",
              "a": "Beam seating is a row of seats fixed to one steel beam. It keeps rows straight, leaves the floor clear for cleaning, and lets you replace one seat without changing the row."
            },
            {
              "q": "Which airport seating models do you supply?",
              "a": "Leadcom models include ACE Signature, TAB, Apex, Ferma, Infinite, Lucca and Carter. Parin models include Pelican, Platinnum and Pride."
            },
            {
              "q": "Metal or PU seats: which is better for an airport?",
              "a": "Metal seats are very strong and easy to wipe clean. PU seats are softer, so they suit gates with longer waits. Many terminals use both."
            },
            {
              "q": "Can airport seating have power sockets?",
              "a": "Some models can. Tell us how many sockets you need, because the power supply must be planned with the floor layout."
            },
            {
              "q": "Is airport seating used in other places?",
              "a": "Yes. The same seating is used in metro and bus stations, ferry terminals, hospitals and government service centres."
            },
            {
              "q": "Do you have airport seating in stock in Dubai?",
              "a": "Some Leadcom seating ships from our Dubai stock. Tell us the model and quantity, and we will check for you."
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
    "summary": "Furniconcepts supplies and installs auditorium seating in Dubai, Abu Dhabi and across the UAE. Choose fixed, retractable or VIP seats from Leadcom and Audia Italia, for schools, universities, company halls and theatres.",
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
          "title": "What does auditorium seating cost in Dubai?",
          "image": "/images/categories/auditorium-seating-card.webp",
          "body": [
            "Our cost guide puts auditorium seating at about AED 250 to AED 3,500 and above per seat. The seat type, fabric, writing tablet and quantity change the price. Retractable systems cost more than fixed seats."
          ]
        },
        {
          "type": "buttons",
          "items": [
            {
              "label": "Auditorium seating cost guide",
              "href": "/auditorium-seating-cost-dubai-2026-guide.php"
            },
            {
              "label": "Retractable or fixed auditorium seating",
              "href": "/retractable-vs-fixed-auditorium-seating.php"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "What to tell us for a quote",
          "image": "/images/blog/cinema-seating-manufacturers-india-complete-buying-guide-2026/hero.webp"
        },
        {
          "type": "checklist",
          "items": [
            "Room length, width and ceiling height, or a drawing",
            "Flat, sloped or stepped floor",
            "The number of seats, including wheelchair places",
            "Writing tablets, power or cup holders, if you need them",
            "Your opening date"
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Featured Project: Etisalat HQ Auditorium",
          "body": [
            "VIP auditorium seating from Audia Italia, supplied and installed by Furniconcepts in Abu Dhabi."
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
          "title": "Projects by Furniconcepts"
        },
        {
          "type": "projects",
          "items": [
            {
              "title": "Etisalat HQ",
              "sub": "VIP auditorium seating from Audia Italia, Abu Dhabi",
              "slug": "etisalat-hq-auditorium"
            },
            {
              "title": "Star Cinemas",
              "sub": "Mussafah, Abu Dhabi",
              "slug": "star-cinemas"
            },
            {
              "title": "Amity School auditorium",
              "sub": "Muscat, Oman",
              "slug": "amity"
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
              "q": "Should I choose fixed or retractable auditorium seating?",
              "a": "Choose fixed seating if the hall is always used with seats. It costs less and needs little maintenance. Choose retractable seating if the hall is also used for sports, exams or events."
            },
            {
              "q": "How much space does each auditorium seat need?",
              "a": "We usually plan 22 inches (about 56 cm) from the centre of one seat to the centre of the next. The space between rows depends on the seat model and the local safety rules for exits."
            },
            {
              "q": "Do you have auditorium chairs with writing tablets?",
              "a": "Yes. Leadcom models with tablets include Arcadia Elite Wood, Metropolis Plus and Hampton. They suit lecture halls and training rooms."
            },
            {
              "q": "How long does delivery take?",
              "a": "Seats in our Dubai stock can arrive in as little as 7 days. Seats made to order take longer, and we confirm the date in your quote."
            },
            {
              "q": "Do you plan the seating layout?",
              "a": "Yes. We draw the layout, check the number of seats and the walkways, and install the seats on site."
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
    "summary": "Furniconcepts supplies hotel furniture in Dubai, Abu Dhabi and across the UAE, from the lobby to the pool. We work with hotels, resorts, restaurants and cafés, with furniture from Scab Italy, Libero Italy and Worklyffe.",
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
          "title": "What we supply for each area"
        },
        {
          "type": "table",
          "columns": [],
          "rows": [
            [
              "Lobby and lounge",
              "Sofas, armchairs and coffee tables"
            ],
            [
              "Restaurant and bar",
              "Dining chairs, bar stools, tables and bases"
            ],
            [
              "Pool and terrace",
              "Outdoor chairs, sunbeds and umbrellas"
            ],
            [
              "Guest rooms",
              "Armchairs, benches and in-room safes"
            ],
            [
              "Back office and meeting rooms",
              "Desks, chairs and conference tables"
            ]
          ]
        },
        {
          "type": "buttons",
          "items": [
            {
              "label": "Benefits of custom hotel furniture",
              "href": "/custom-hotel-furniture-benefits.php"
            },
            {
              "label": "Cafe furniture",
              "href": "/cafe-furniture.php"
            },
            {
              "label": "Outdoor umbrellas",
              "href": "/outdoor-indoor-umbrella-supplier.php"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Working in an open hotel",
          "image": "/images/blog/sofa-desk-executive-chair-dubai-singapore-india/hero.webp",
          "body": [
            "If guests are staying while the furniture is changed, tell us about quiet hours, lift access and which floors are closed. We plan delivery floor by floor or area by area."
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
          "title": "Projects by Furniconcepts"
        },
        {
          "type": "projects",
          "items": [
            {
              "title": "Le Royal Meridien",
              "sub": "Dubai",
              "slug": "le-royal-meridian"
            },
            {
              "title": "Ritz Carlton",
              "sub": "Dubai",
              "slug": "ritz-carlton"
            },
            {
              "title": "Grosvenor House",
              "sub": "Dubai",
              "slug": "grosvenor"
            },
            {
              "title": "Sheraton SRG",
              "sub": "Dubai",
              "slug": "srg"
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
              "q": "Which hotel furniture brands do you supply?",
              "a": "Scab Italy for indoor and outdoor chairs, stools and sunbeds, Libero Italy for armchairs and sofas, Worklyffe for lounge and meeting furniture, and Safe Lockers for hotel room safes."
            },
            {
              "q": "Can you make furniture to our design?",
              "a": "Yes, for many items. Send drawings, sizes and finishes. We will confirm what can be made, the minimum quantity and the time it needs."
            },
            {
              "q": "Can indoor and outdoor furniture match?",
              "a": "Yes. Several Scab Italy chairs come in matching indoor and outdoor versions, so the restaurant and the terrace can look the same."
            },
            {
              "q": "Do you supply restaurants and cafés outside hotels?",
              "a": "Yes. We supply chairs, bar stools and tables to single restaurants and to chains."
            },
            {
              "q": "Do you supply furniture for the pool area?",
              "a": "Yes. We supply outdoor chairs, sunbeds and umbrellas. Tell us if the area is near the sea, because salt air affects which metal and fabric to choose."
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
          "image": "/images/blog/scab-furniture-dubai/hero.webp",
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
            },
            {
              "q": "How many tables fit in my cafe?",
              "a": "It depends on the table size and the walkways. Send us your floor plan and the number of guests you want to seat. We will suggest a mix of tables for two, tables for four and bar seats."
            },
            {
              "q": "What is the right height for a cafe bar stool?",
              "a": "About 65 cm for a kitchen-height counter, and 75 to 80 cm for a bar counter. Most Scab Italy stools come in both."
            },
            {
              "q": "Do cafe chairs stack?",
              "a": "Many Scab Italy models do. Stacking helps when you clean or close the terrace at night."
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
    "summary": "Furniconcepts supplies hospital and clinic furniture in Dubai, Abu Dhabi and across the UAE. Our range includes Nitrocare and Parin hospital beds, ICU beds, stretchers, examination chairs, carts and waiting room seating.",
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
          "title": "What does hospital furniture cost in Dubai?",
          "body": [
            "These are typical ranges from our cost guide."
          ]
        },
        {
          "type": "table",
          "columns": [],
          "rows": [
            [
              "Manual hospital beds",
              "AED 1,500 to AED 3,500"
            ],
            [
              "Semi-electric beds",
              "AED 3,500 to AED 7,000"
            ],
            [
              "ICU beds",
              "AED 10,000 to AED 30,000"
            ],
            [
              "Examination tables",
              "AED 1,000 to AED 4,000"
            ],
            [
              "Waiting chairs",
              "AED 300 to AED 1,500"
            ]
          ]
        },
        {
          "type": "buttons",
          "items": [
            {
              "label": "Hospital furniture cost guide",
              "href": "/hospital-furniture-cost-dubai-2026-guide.php"
            },
            {
              "label": "ICU bed or electric hospital bed",
              "href": "/icu-bed-vs-electric-hospital-bed.php"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "What to send us",
          "image": "/images/blog/hospital-furniture-cost-dubai-2026-guide/hero.webp"
        },
        {
          "type": "checklist",
          "items": [
            "A room list, with the number of beds and consultation rooms",
            "The type of care in each room",
            "The documents that your authority or tender asks for",
            "Your opening date"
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
          "type": "heading",
          "title": "Projects by Furniconcepts"
        },
        {
          "type": "projects",
          "items": [
            {
              "title": "HealthHub clinic",
              "sub": "Dubai",
              "slug": "healthhub"
            },
            {
              "title": "Fakeeh Health",
              "sub": "Jumeirah, 1st Avenue Mall, Dubai",
              "slug": "fakeeh-jumeirah"
            },
            {
              "title": "Le Royal Meridien Beach Resort clinic",
              "sub": "Dubai",
              "slug": "lemerdian"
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
              "q": "What hospital furniture do you supply?",
              "a": "Hospital and ICU beds, stretchers, examination chairs, bedside cabinets, overbed tables, medicine carts, and seating for waiting areas. We also furnish nurse stations and offices."
            },
            {
              "q": "What is the difference between an ICU bed and an electric hospital bed?",
              "a": "An ICU bed has more positions and controls for patients who need constant care. An electric hospital bed is for general wards, where patients need comfort and simple height and back adjustment."
            },
            {
              "q": "Which ICU bed do you supply?",
              "a": "The NITRO HB 8140 from Nitrocare. We also supply Parin ICU beds in fully motorised, semi-motorised and manual versions."
            },
            {
              "q": "What is a Trendelenburg position?",
              "a": "The whole bed tilts so that the head is lower than the feet. Staff use it in some procedures and emergencies."
            },
            {
              "q": "Do you supply beds for care at home?",
              "a": "Yes. The NITRO HB 7240 is made for home care."
            },
            {
              "q": "What awards has Nitrocare won?",
              "a": "Nitrocare lists design awards that include Red Dot, German Design Award, iF Design Award and Good Design."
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
    "summary": "Furniconcepts supplies lounge seating in Dubai and across the UAE for office receptions, hotel lobbies, cafés and clinics. Choose lounge chairs, armchairs and modular sofas from Scab Italy, Worklyffe, Libero Italy and Cavaletti.",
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
          "title": "How to plan a lounge area",
          "image": "/images/blog/how-to-choose-lounge-furniture/hero.webp"
        },
        {
          "type": "checklist",
          "items": [
            "Decide how long people will sit. Short waits need firmer, upright seats. Longer stays need deeper seats.",
            "Mix sofas with single chairs. Guests who come alone often prefer a chair.",
            "Leave clear walkways, including space for wheelchairs and luggage.",
            "Choose fabric by use. A busy lobby needs a fabric that is easy to clean."
          ]
        },
        {
          "type": "buttons",
          "items": [
            {
              "label": "How to choose lounge furniture",
              "href": "/how-to-choose-lounge-furniture.php"
            },
            {
              "label": "Waiting area seating",
              "href": "/waiting-area-furniture-guide.php"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Projects by Furniconcepts"
        },
        {
          "type": "projects",
          "items": [
            {
              "title": "Le Royal Meridien",
              "sub": "Dubai",
              "slug": "le-royal-meridian"
            },
            {
              "title": "Grosvenor House",
              "sub": "Dubai",
              "slug": "grosvenor"
            }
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
              "q": "Which lounge seating brands do you supply?",
              "a": "Scab Italy for designer chairs and sofas, Worklyffe for modular and collaborative seating, Libero Italy for armchairs and sofas, and Cavaletti for lounge chairs that match its office range."
            },
            {
              "q": "What is the best lounge seating for an office reception?",
              "a": "Two or three armchairs and one modular sofa suit most receptions. Choose a strong frame, firm cushions and a fabric that cleans easily."
            },
            {
              "q": "Do you supply modular sofas?",
              "a": "Yes. Modular sofas such as the Vortex come in sections, so you can build a curve, a corner or a straight row, and change it later."
            },
            {
              "q": "Can lounge furniture be used outdoors?",
              "a": "Only models made for outdoor use. Scab Italy has outdoor ranges in UV-resistant resin and aluminium. Tell us where the furniture will stand, and we will confirm the model."
            },
            {
              "q": "Can we choose the fabric and colour?",
              "a": "Yes. Most models come in several fabrics and colours. We can match them to your interior or brand."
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
          "title": "Common Marine Furniture Mistakes",
          "image": "/images/blog/cruise-ship-custom-made-furniture-supplier-dubai-india-singapore/hero.webp"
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
          "title": "Common Mistakes in Defence Furniture Procurement",
          "image": "/images/blog/control-room-monitoring-furniture/hero.webp"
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
    "summary": "Furniconcepts supplies and installs office furniture in Dubai, Abu Dhabi, Sharjah and across the UAE. You can furnish a whole office from one supplier: desks and workstations, ergonomic chairs, meeting tables, reception furniture and storage, from brands such as Markant, Gebbwork, Cavaletti and Forma5.",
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
          "title": "Modular Storage and Workstation Power"
        },
        {
          "type": "cards",
          "style": "media",
          "items": [
            {
              "title": "Konektra",
              "image": "/images/brands/konektra.webp",
              "body": [
                [
                  "Explore ",
                  { "label": "Konektra SYSTEM 01 modular furniture", "href": "/brands/konektra" },
                  " for low cabinets, open shelves and dividers that can move with your team."
                ]
              ],
              "link": { "label": "Explore Konektra", "href": "/brands/konektra" }
            },
            {
              "title": "CMS Electracom",
              "image": "/images/brands/cms-electracom.webp",
              "body": [
                [
                  "Plan sockets and cable routes around each desk with ",
                  { "label": "CMS Electracom workstation power", "href": "/brands/cms-electracom" },
                  "."
                ]
              ],
              "link": { "label": "Explore CMS Electracom", "href": "/brands/cms-electracom" }
            }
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
          "title": "What does office furniture cost in Dubai?",
          "body": [
            "These are typical starting ranges from our cost guide. Your quote depends on the brand, finish and quantity."
          ]
        },
        {
          "type": "table",
          "columns": [],
          "rows": [
            [
              "Office chairs",
              "AED 250 to AED 2,500 and above"
            ],
            [
              "Desks",
              "AED 500 to AED 4,000 and above"
            ],
            [
              "Workstations",
              "AED 1,200 to AED 6,000 and above per unit"
            ],
            [
              "Storage cabinets",
              "AED 300 to AED 2,500 and above"
            ]
          ]
        },
        {
          "type": "buttons",
          "items": [
            {
              "label": "Office furniture cost guide",
              "href": "/office-furniture-cost-dubai.php"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "How an office project works"
        },
        {
          "type": "cards",
          "style": "steps",
          "items": [
            {
              "body": [
                "Send your floor plan, the number of staff and your move-in date."
              ]
            },
            {
              "body": [
                "We suggest a layout with products from more than one brand and price level."
              ]
            },
            {
              "body": [
                "You approve the products, finishes and quote."
              ]
            },
            {
              "body": [
                "Our team delivers and installs."
              ]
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
          "type": "heading",
          "title": "Projects by Furniconcepts"
        },
        {
          "type": "projects",
          "items": [
            {
              "title": "Al Ansari Exchange",
              "sub": "Admin office, Dubai",
              "slug": "al-ansari"
            },
            {
              "title": "Tristar",
              "sub": "Shipping headquarters, Dubai",
              "slug": "tristar"
            },
            {
              "title": "Etisalat HQ",
              "sub": "Management office, Abu Dhabi",
              "slug": "etisalat-hq"
            },
            {
              "title": "AW Rostamani",
              "sub": "Head office, Dubai",
              "slug": "aw-rostamani"
            },
            {
              "title": "Open Text",
              "sub": "Dubai",
              "slug": "open-text"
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
              "q": "Which office furniture brands do you supply?",
              "a": "Desks and workstations come from Markant, Gebbwork and Versalink. Chairs come from Cavaletti and Forma5. We also supply Worklyffe meeting and training furniture, Broad Power monitor arms and cable management, and Safe Lockers safes."
            },
            {
              "q": "How much does it cost to furnish an office in Dubai?",
              "a": "Our cost guide puts it at about AED 1,500 to AED 3,500 per employee for a basic setup, AED 3,500 to AED 8,000 for a mid-range one, and AED 8,000 to AED 20,000 and above for a premium one. Send us your headcount and floor plan for an exact quote."
            },
            {
              "q": "What makes an office chair ergonomic?",
              "a": "It adjusts to the person. Look for adjustable lumbar support, armrests, headrest and seat depth. A synchro-tilt mechanism moves the back and seat together, which reduces pressure on the spine when you recline."
            },
            {
              "q": "Do you have sit-stand desks?",
              "a": "Yes. Markant Matrix and MOx desks have silent motors and programmable height presets. The Matrix PRO comes in widths from 120 to 200 cm, with corner and two-person versions."
            },
            {
              "q": "Can the furniture be customised?",
              "a": "Yes. You can choose desk sizes, finishes, chair models and add-ons such as monitor arms. Tell us your brand colours when you ask for a quote."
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
    "summary": "Furniconcepts supplies and installs outdoor and indoor umbrellas in Dubai and across the UAE. Choose cantilever, centre-pole, wall-mounted and large commercial umbrellas for hotels, pools, restaurants and cafés.",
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
          "title": "What does a commercial umbrella cost?",
          "body": [
            "These are typical ranges from our pricing guide."
          ]
        },
        {
          "type": "table",
          "columns": [],
          "rows": [
            [
              "Basic",
              "AED 500 to AED 1,500"
            ],
            [
              "Commercial",
              "AED 1,500 to AED 4,000"
            ],
            [
              "Premium",
              "AED 4,000 to AED 12,000 and above"
            ]
          ]
        },
        {
          "type": "buttons",
          "items": [
            {
              "label": "Commercial umbrella pricing guide",
              "href": "/commercial-umbrella-pricing-guide.php"
            },
            {
              "label": "Cantilever or centre-pole umbrella",
              "href": "/cantilever-vs-center-pole-umbrellas.php"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Wind matters as much as sun",
          "image": "/images/blog/cantilever-vs-center-pole-umbrellas/hero.webp",
          "body": [
            "Before you choose, tell us if the umbrella will stand on a rooftop, a beach or a sheltered courtyard. Open places need a stronger frame and a heavier base or a fixed floor anchor. Every umbrella should be closed in strong wind."
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Indoor umbrellas",
          "image": "/images/umbrellas/lux-telescopic.webp",
          "imageFit": "contain",
          "body": [
            "Hotels, malls and cafés use indoor umbrellas to make a large hall feel smaller and to mark a seating area. They do not need UV fabric, so you can choose the fabric for its look."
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
              "q": "What is a cantilever umbrella?",
              "a": "The pole stands at the side, not in the middle. Nothing blocks the table or the sunbeds, so it is popular by pools and over lounge seating."
            },
            {
              "q": "Which umbrella is best for a restaurant terrace?",
              "a": "Centre-pole umbrellas suit single tables and cost less. Cantilever umbrellas suit sofas and larger groups. Wall-mounted umbrellas save space on narrow terraces."
            },
            {
              "q": "Can we print our logo on the umbrella?",
              "a": "Yes. You can choose the size, fabric colour, frame finish and branding."
            },
            {
              "q": "Do you install the umbrellas?",
              "a": "Yes. We check the position and the fixing, then supply and install in all seven emirates."
            },
            {
              "q": "How do I care for a commercial umbrella?",
              "a": "Close it in strong wind and at night. Brush off dust, and wash the fabric with mild soap and water. Let it dry fully before you close it."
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
    "summary": "Furniconcepts supplies stadium seating in Dubai and across the UAE for sports grounds, arenas and school fields. We supply fixed seats, benches, retractable stands and VIP seats from Jwesys and Leadcom.",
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
          "title": "What does stadium seating cost in Dubai?",
          "body": [
            "These are typical ranges per seat from our cost guide."
          ]
        },
        {
          "type": "table",
          "columns": [],
          "rows": [
            [
              "Basic stadium chairs",
              "AED 120 to AED 400"
            ],
            [
              "Mid-range seating",
              "AED 400 to AED 1,000"
            ],
            [
              "Premium VIP seating",
              "AED 1,000 to AED 3,000 and above"
            ],
            [
              "Retractable systems",
              "AED 1,500 to AED 4,500 and above"
            ]
          ]
        },
        {
          "type": "buttons",
          "items": [
            {
              "label": "Stadium seating cost guide",
              "href": "/stadium-seating-cost-dubai-2026-guide.php"
            },
            {
              "label": "Retractable or fixed stadium seating",
              "href": "/retractable-vs-fixed-stadium-seating.php"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Outdoor stadiums in the UAE",
          "image": "/images/categories/stadium-seating-card.webp",
          "body": [
            "Sun and heat are the hardest test for a stadium seat here. Ask for UV-stable plastic, rust-protected metal parts and a light seat colour, which stays cooler. Near the sea, ask about extra protection against salt. We confirm the material details for the model you choose."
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
              "q": "How much does stadium seating cost per seat?",
              "a": "Our cost guide gives about AED 120 to AED 4,500 and above per seat. Simple plastic chairs are at the low end. VIP and retractable seats are at the high end."
            },
            {
              "q": "What is the cheapest type of stadium seating?",
              "a": "Bench seating, also called bleachers. It fits the most people in each row and has few parts to maintain."
            },
            {
              "q": "Are your seats suitable for outdoor use in the UAE?",
              "a": "It depends on the model. Tell us if the stand is open, shaded or indoors, and we will quote only seats with the right UV and rust protection."
            },
            {
              "q": "Can the seats be in our team colours?",
              "a": "Yes. You can choose seat colours to match your team or venue, and many venues use colours to form a pattern or a name."
            },
            {
              "q": "Fixed or retractable stadium seating?",
              "a": "Fixed seats cost less per seat and suit a permanent stand. Retractable stands cost more, but they clear the floor for training, exams or events."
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
    "summary": "Furniconcepts supplies school furniture in Dubai, Abu Dhabi, Sharjah and across the UAE. We furnish classrooms, lecture halls and training rooms with chairs, desks and seating from Leadcom, Worklyffe and Phoenix.",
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
          "image": "/images/brands/teachmint.webp",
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
          "title": "Choose the right size for each age",
          "image": "/images/blog/classroom-chair-guide/hero.webp",
          "body": [
            "A chair that is too high or too low makes it hard for a child to sit still. Seat height, seat depth and desk height should match the age group. Send us the number of students in each grade, and we will suggest sizes for each classroom."
          ]
        },
        {
          "type": "buttons",
          "items": [
            {
              "label": "Classroom chair guide",
              "href": "/classroom-chair-guide.php"
            },
            {
              "label": "School furniture guide",
              "href": "/school-furniture-dubai-guide.php"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Plan the work around the school year",
          "image": "/images/categories/school-furniture-card.webp",
          "body": [
            "Most schools want new furniture installed in the holidays. Orders for the summer need time for samples, production and delivery, so please contact us early. We can also work room by room during term."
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
          "title": "Projects by Furniconcepts"
        },
        {
          "type": "projects",
          "items": [
            {
              "title": "Amity School Qusais",
              "sub": "Dubai",
              "slug": "amity-school"
            },
            {
              "title": "Arcadia School",
              "sub": "Al Furjan, Dubai",
              "slug": "arcadia"
            },
            {
              "title": "Raha International School",
              "sub": "Telescopic seating, Abu Dhabi",
              "slug": "telescopic"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "Furniture for Educational Institutions",
          "image": "/images/projects/amity/01.webp",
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
              "q": "What school furniture do you supply?",
              "a": "Classroom chairs, student desks, training tables, lecture seating and auditorium seating. We also supply Teachmint interactive flat panels for smart classrooms."
            },
            {
              "q": "Can the desks be moved from rows to groups?",
              "a": "Yes. Modular desks can stand in rows for exams and in groups for project work. Teachers can move them in a few minutes."
            },
            {
              "q": "Do the chairs stack?",
              "a": "Several models do, including Educomfort Pro. Stacking makes cleaning easier and frees the room for other activities."
            },
            {
              "q": "Do you supply furniture for nurseries?",
              "a": "Yes. Phoenix makes polypropylene kids chairs and tables that are light and washable."
            },
            {
              "q": "Can you furnish the school hall too?",
              "a": "Yes. We supply fixed and telescopic seating for halls. We supplied telescopic seating to Raha International School in Abu Dhabi."
            },
            {
              "q": "Can we see a sample before we order?",
              "a": "Ask our Dubai team. Tell us the model and the number of classrooms, and we will tell you what we can show you."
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
    "title": "Telescopic Seating Supplier",
    "titleAccent": "in Dubai & the UAE",
    "eyebrow": "Telescopic",
    "summary": "Furniconcepts supplies and installs telescopic seating in Dubai, Abu Dhabi and across the UAE. The rows of seats fold back against a wall, so one hall can be a theatre in the morning and a sports hall or exam room in the afternoon.",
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
    "lead": [
      {
        "type": "heading",
        "eyebrow": "Projects by Furniconcepts",
        "title": "Raha International School",
        "sub": "Telescopic seating, Abu Dhabi"
      },
      {
        "type": "gallery",
        "images": [
          "/images/projects/telescopic/02.webp",
          "/images/projects/telescopic/04.webp",
          "/images/projects/telescopic/01.webp"
        ]
      },
      {
        "type": "buttons",
        "items": [
          {
            "label": "View the project",
            "href": "/projects/telescopic"
          }
        ]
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
          "title": "Is your hall right for telescopic seating?",
          "image": "/images/projects/telescopic/03.webp"
        },
        {
          "type": "checklist",
          "items": [
            "There is a flat, strong floor. We check the load with your contractor.",
            "There is free wall space or a recess where the closed unit can stand.",
            "The ceiling is high enough for the people sitting in the last row.",
            "Power is available, if you want a motor."
          ]
        },
        {
          "type": "buttons",
          "items": [
            {
              "label": "Auditorium seating",
              "href": "/auditorium-seating.php"
            },
            {
              "label": "Retractable or fixed stadium seating",
              "href": "/retractable-vs-fixed-stadium-seating.php"
            }
          ]
        }
      ],
      [
        {
          "type": "heading",
          "title": "What to Tell Us for a Quote",
          "image": "/images/blog/telescopic-cinema-seating-manufacturer-dubai-india/hero.webp"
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
              "a": "Telescopic seating is a set of seat rows on steel platforms that slide under each other. When it is closed, it stands against the wall and the floor is free. It is also called retractable seating."
            },
            {
              "q": "Manual or motorised: which should I choose?",
              "a": "A motorised system suits large units and halls that change often. A manual system costs less and suits small units that are moved now and then."
            },
            {
              "q": "Where is telescopic seating used?",
              "a": "In school halls, sports halls, universities, theatres, community halls and event venues. We supplied it to Raha International School in Abu Dhabi."
            },
            {
              "q": "Which brands do you supply?",
              "a": "Jwesys and Leadcom. Jwesys systems have steel frames and quiet mechanisms made for daily use."
            },
            {
              "q": "How long does a telescopic seating project take?",
              "a": "Production usually takes 40 to 45 days. Delivery and installation come after that, and we confirm the full timeline in your quote."
            },
            {
              "q": "Do you maintain the seating?",
              "a": "Yes. We offer maintenance, including yearly contracts (AMC), to keep the system moving smoothly."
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
          "title": "What we supply",
          "image": "/images/blog/technology-enabled-office-furniture/hero.webp"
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
          "image": "/images/projects/cushman/banner.webp",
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
