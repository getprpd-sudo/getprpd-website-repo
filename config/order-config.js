const ORDER_CONFIG = {
  "batch": {
    "number": 23,
    "published": true,
    "remindersEnabled": false,
    "deliveryDate": "Saturday, December 12, 2026",
    "cutoffIso": "2026-12-09T18:00:00-06:00",
    "cutoffLabel": "Wednesday, Dec 9 at 6:00 PM CT"
  },
  "policies": {
    "minimumOrder": 60,
    "freeDeliveryThreshold": 90,
    "deliveryFee": 9.99,
    "deliveryZones": {
      "pickup": {
        "id": "pickup",
        "label": "Pickup",
        "city": "The Colony",
        "state": "TX",
        "minimumOrder": 50,
        "freeDeliveryThreshold": 50,
        "deliveryFee": 0
      },
      "core": {
        "id": "core",
        "label": "Local Delivery",
        "minimumOrder": 60,
        "freeDeliveryThreshold": 90,
        "deliveryFee": 9.99
      },
      "regional": {
        "id": "regional",
        "label": "Regional Delivery",
        "minimumOrder": 70,
        "freeDeliveryThreshold": 125,
        "deliveryFee": 12.99
      },
      "extended": {
        "id": "extended",
        "label": "Extended Delivery",
        "minimumOrder": 100,
        "freeDeliveryThreshold": 150,
        "deliveryFee": 14.99
      }
    },
    "maxQtyPerItem": 50,
    "maxTotalItems": 250
  },
  "sauceProgram": {
    "enabled": false,
    "allowanceMode": "meal-tiered",
    "servingGrams": 40,
    "extraPrice": 1,
    "maxExtraCups": 50,
    "taxClass": "taxable-prepared-food",
    "policyStatus": "One free optional 40 g sauce cup per two eligible meals, rounded up. Additional selected cups are $1 each. Recipe-required cups are included separately.",
    "choices": [],
    "creditsByDishId": {},
    "reservedByDishId": {}
  },
  "promotions": {
    "remote": true,
    "codes": []
  },
  "prices": {
    "standard": {
      "lean": 10.99,
      "bulk": 12.99
    },
    "beef": {
      "lean": 13.99,
      "bulk": 15.99
    },
    "premium": {
      "lean": 24.99,
      "bulk": 31.99
    },
    "dessert": {
      "single": 6.99
    },
    "addon": {
      "single": 7.99
    },
    "seafood": {
      "lean": 14.99,
      "bulk": 16.99
    },
    "thai": {
      "lean": 15.99,
      "bulk": 18.99
    },
    "enchilada": {
      "lean": 12.99,
      "bulk": 15.99
    },
    "wings": {
      "lean": 14.99,
      "bulk": 17.99
    }
  },
  "menu": {
    "breakfasts": [
      {
        "id": "b1",
        "name": "Beef Breakfast Skillet",
        "category": "beef",
        "description": "Seasoned beef, potato, egg, red onion, and fat-free cheese.",
        "image": "/assets/images/meals/menu/beef-breakfast-skillet.jpg",
        "newThisWeek": false,
        "sauceEligible": true,
        "taxClass": "exempt-reheatable-meal",
        "macros": {
          "cal": 565,
          "protein": 59,
          "carbs": 23,
          "fat": 25,
          "fiber": 3
        },
        "bulkMacros": {
          "cal": 790,
          "protein": 83,
          "carbs": 24,
          "fat": 39,
          "fiber": 3
        },
        "sizeTiers": [
          "lean",
          "bulk"
        ]
      },
      {
        "id": "b2",
        "name": "Breakfast Quesadilla",
        "category": "standard",
        "description": "Seasoned chicken thighs, egg, egg whites and mozzarella in toasted tortillas.",
        "image": "/assets/images/meals/menu/breakfast-quesadilla-lean.jpg",
        "newThisWeek": false,
        "bulkImage": "/assets/images/meals/menu/breakfast-quesadilla-bulk.jpg",
        "sauceEligible": true,
        "taxClass": "exempt-reheatable-meal",
        "macros": {
          "cal": 450,
          "protein": 57,
          "carbs": 41,
          "fat": 17,
          "fiber": 30
        },
        "bulkMacros": {
          "cal": 595,
          "protein": 75,
          "carbs": 61,
          "fat": 22,
          "fiber": 45
        },
        "sizeTiers": [
          "lean",
          "bulk"
        ]
      },
      {
        "id": "b3",
        "name": "Power Bowl",
        "category": "standard",
        "description": "Seasoned chicken, roasted potatoes, and eggs with a separate cup of PRPD Sweet Heat Sauce.",
        "image": "",
        "newThisWeek": false,
        "laterWeek": true,
        "macros": {
          "cal": 610,
          "protein": 54,
          "carbs": 35,
          "fat": 27,
          "fiber": 2
        },
        "bulkMacros": {
          "cal": 710,
          "protein": 67,
          "carbs": 35,
          "fat": 32,
          "fiber": 2
        },
        "sizeTiers": [
          "lean",
          "bulk"
        ]
      },
      {
        "id": "b4",
        "name": "Blueberry Cheesecake Protein Pancakes",
        "category": "standard",
        "description": "Protein pancakes with blueberry compote, cheesecake-yogurt topping, and sugar-free maple syrup.",
        "image": "",
        "newThisWeek": false,
        "macros": {
          "cal": 530,
          "protein": 43,
          "carbs": 62,
          "fat": 12,
          "fiber": 3
        },
        "bulkMacros": {
          "cal": 675,
          "protein": 56,
          "carbs": 79,
          "fat": 15,
          "fiber": 4
        },
        "sizeTiers": [
          "lean",
          "bulk"
        ]
      }
    ],
    "mains": [
      {
        "id": "m1",
        "name": "Chicken Beyti Kebab",
        "category": "standard",
        "description": "Lean has four toasted pieces. Bulk has five pieces and tomato bulgur pilaf. Both include 35 g creamy tomato and cheese sauce, 30 g garlic yogurt and 90 g charred vegetables.",
        "image": "",
        "newThisWeek": true,
        "sizeTiers": [
          "lean",
          "bulk"
        ],
        "macros": {
          "cal": 507,
          "protein": 51,
          "carbs": 49,
          "fat": 11,
          "fiber": 5
        },
        "bulkMacros": {
          "cal": 711,
          "protein": 66,
          "carbs": 78,
          "fat": 15,
          "fiber": 9
        }
      },
      {
        "id": "m2",
        "name": "Creamy Chicken Parmesan",
        "category": "standard",
        "description": "Whole breaded chicken thigh topped with mozzarella, served with protein pasta in creamy tomato-Parmesan sauce.",
        "image": "",
        "newThisWeek": false,
        "sauceEligible": true,
        "taxClass": "exempt-reheatable-meal",
        "macros": {
          "cal": 660,
          "protein": 69,
          "carbs": 49,
          "fat": 22,
          "fiber": 8
        },
        "bulkMacros": {
          "cal": 935,
          "protein": 100,
          "carbs": 66,
          "fat": 32,
          "fiber": 11
        },
        "sizeTiers": [
          "lean",
          "bulk"
        ]
      },
      {
        "id": "m3",
        "name": "Sweet Chili Chicken with Vegetable Rice",
        "category": "standard",
        "description": "Sweet-chili chicken with basmati rice, peas, carrots, garlic, and low-sodium soy sauce.",
        "image": "/assets/images/meals/menu/sweet-chilli-chicken-thighs.jpg",
        "newThisWeek": false,
        "macros": {
          "cal": 510,
          "protein": 43,
          "carbs": 48,
          "fat": 15,
          "fiber": 4
        },
        "bulkMacros": {
          "cal": 695,
          "protein": 59,
          "carbs": 64,
          "fat": 21,
          "fiber": 5
        },
        "sizeTiers": [
          "lean",
          "bulk"
        ]
      },
      {
        "id": "m4",
        "name": "Hot Honey Chicken Sliders",
        "category": "standard",
        "description": "Hot-honey chicken, mozzarella, and onion on King's Hawaiian Original Sweet Rolls.",
        "image": "/assets/images/meals/menu/batch-6-2026-08-15/hot-honey-chicken-sliders.webp",
        "newThisWeek": false,
        "taxClass": "exempt-reheatable-meal",
        "macros": {
          "cal": 525,
          "protein": 37,
          "carbs": 60,
          "fat": 15,
          "fiber": 2
        },
        "bulkMacros": {
          "cal": 685,
          "protein": 46,
          "carbs": 80,
          "fat": 20,
          "fiber": 3
        },
        "sizeTiers": [
          "lean",
          "bulk"
        ]
      },
      {
        "id": "m5",
        "name": "Beef Seekh Kabab Shawarma",
        "category": "beef",
        "description": "Seasoned beef seekh, fresh salad, house refrigerator pickles, and garlic yogurt sauce in shawarma bread.",
        "image": "/assets/images/meals/beef-seekh-shawarma-landscape-v2.png",
        "newThisWeek": false,
        "taxClass": "exempt-reheatable-meal",
        "macros": {
          "cal": 565,
          "protein": 45,
          "carbs": 57,
          "fat": 15,
          "fiber": 3
        },
        "bulkMacros": {
          "cal": 755,
          "protein": 57,
          "carbs": 83,
          "fat": 19,
          "fiber": 3
        },
        "sizeTiers": [
          "lean",
          "bulk"
        ]
      },
      {
        "id": "m6",
        "name": "High-Protein Beef Lasagna",
        "category": "beef",
        "description": "Halal 90/10 beef, house tomato sauce, ricotta, mozzarella, Parmesan, and boiled lasagna pasta.",
        "image": "/assets/images/meals/menu/high-protein-beef-lasagna.webp",
        "newThisWeek": false,
        "taxClass": "exempt-reheatable-meal",
        "laterWeek": true,
        "macros": {
          "cal": 530,
          "protein": 51,
          "carbs": 38,
          "fat": 19,
          "fiber": 5
        },
        "bulkMacros": {
          "cal": 710,
          "protein": 67,
          "carbs": 51,
          "fat": 26,
          "fiber": 7
        },
        "sizeTiers": [
          "lean",
          "bulk"
        ]
      }
    ],
    "premium": [
      {
        "id": "m7",
        "name": "Braised Beef Short Rib",
        "category": "premium",
        "description": "Boneless portions of slow-braised beef short rib with garlic-rosemary mashed potatoes, roasted garlic green beans, and reduced pan jus.",
        "image": "/assets/images/meals/menu/batch-15-2026-10-17/braised-beef-short-rib.jpg",
        "newThisWeek": false,
        "imageCrop": "landscape-short-rib-low",
        "taxClass": "exempt-reheatable-meal",
        "macros": {
          "cal": 760,
          "protein": 39,
          "carbs": 45,
          "fat": 46,
          "fiber": 7
        },
        "bulkMacros": {
          "cal": 1015,
          "protein": 52,
          "carbs": 60,
          "fat": 62,
          "fiber": 10
        },
        "sizeTiers": [
          "lean",
          "bulk"
        ]
      }
    ],
    "addons": [
      {
        "id": "a1",
        "name": "Oven-Baked Popcorn Chicken",
        "category": "addon",
        "description": "Bite-size chicken thighs in a seasoned cornflake coating, oven-baked.",
        "image": "/assets/images/meals/menu/batch-18-2026-11-07/oven-baked-popcorn-chicken.jpg",
        "newThisWeek": false,
        "imageCrop": "landscape-snack-close",
        "sauceEligible": true,
        "taxClass": "taxable-prepared-food",
        "macros": {
          "cal": 360,
          "protein": 34,
          "carbs": 26,
          "fat": 13,
          "fiber": 1
        },
        "bulkMacros": null,
        "price": 7.99
      },
      {
        "id": "a2",
        "name": "Chicken Tikka Snack Wrap",
        "category": "addon",
        "description": "One high-fiber medium wrap with yogurt-spiced chicken thigh, crisp vegetables, and a chilled yogurt-herb finish.",
        "image": "/assets/images/meals/menu/batch-13-2026-10-03/chicken-tikka-snack-wrap-batch-13.jpg",
        "newThisWeek": false,
        "imageCrop": "landscape-wrap-lower",
        "sauceEligible": true,
        "taxClass": "taxable-prepared-food",
        "macros": {
          "cal": 220,
          "protein": 25,
          "carbs": 24,
          "fat": 8,
          "fiber": 16
        },
        "bulkMacros": null,
        "price": 7.99
      },
      {
        "id": "a3",
        "name": "PRPD Protein Box",
        "category": "addon",
        "description": "Two hard-boiled eggs, halal beef breakfast slices, mozzarella, apple, and cucumber with PRPD Mustard BBQ sauce.",
        "image": "",
        "newThisWeek": false,
        "taxClass": "taxable-prepared-food",
        "macros": {
          "cal": 345,
          "protein": 27,
          "carbs": 16,
          "fat": 19,
          "fiber": 2
        },
        "bulkMacros": null,
        "price": 7.99
      },
      {
        "id": "dr1",
        "name": "Classic Mango Lassi",
        "category": "addon",
        "description": "Deep Alphonso mango pulp, FAGE Total 0% Greek yogurt, Fairlife fat-free milk, and honey, served chilled.",
        "image": "",
        "newThisWeek": false,
        "sauceEligible": false,
        "taxClass": "classification-pending",
        "servingGrams": 370,
        "macros": {
          "cal": 285,
          "protein": 18,
          "carbs": 54,
          "fat": 0,
          "fiber": 2
        },
        "bulkMacros": null,
        "price": 6.99
      },
      {
        "id": "dr2",
        "name": "Strawberry Protein Shake",
        "category": "addon",
        "description": "Strawberry, banana, fat-free milk, Greek yogurt and unflavored whey, finished with strawberry pieces.",
        "image": "/assets/images/meals/menu/batch-19-2026-11-14/strawberry-protein-shake.webp",
        "newThisWeek": false,
        "sauceEligible": false,
        "taxClass": "taxable-prepared-food",
        "servingGrams": 330,
        "macros": {
          "cal": 240,
          "protein": 25,
          "carbs": 32,
          "fat": 2,
          "fiber": 3
        },
        "bulkMacros": null,
        "price": 7.99
      }
    ],
    "desserts": [
      {
        "id": "d1",
        "name": "Chocolate Chip Cookie Drop",
        "category": "dessert",
        "description": "Classic chocolate chip cookie baked from a 70 g raw dough portion; available in 1, 3, or 6.",
        "image": "",
        "newThisWeek": false,
        "aliases": [
          "Classic Chocolate Chip Cookie"
        ],
        "sauceEligible": false,
        "taxClass": "exempt-bakery-item",
        "macros": {
          "cal": 315,
          "protein": 4,
          "carbs": 39,
          "fat": 16,
          "fiber": 1
        },
        "bulkMacros": null,
        "price": 2.99,
        "variants": [
          {
            "id": "one",
            "label": "1 cookie",
            "price": 2.99,
            "unitCount": 1
          },
          {
            "id": "three",
            "label": "3 cookies",
            "price": 7.99,
            "unitCount": 3
          },
          {
            "id": "six",
            "label": "6 cookies",
            "price": 13.99,
            "unitCount": 6
          }
        ]
      }
    ],
    "exclusives": [
      {
        "id": "x0",
        "name": "Weekly Five: Chicken Beyti Kebab + Creamy Chicken Parmesan",
        "category": "bundle",
        "price": 49.95,
        "servingCount": 5,
        "description": "Five meals featuring Chicken Beyti Kebab and Creamy Chicken Parmesan. Choose all Lean or all Bulk and which dish you want three of. Save $5.",
        "taxClass": "exempt-reheatable-meal",
        "image": "",
        "variants": [
          {
            "id": "lean-beyti3-parmesan2",
            "label": "Lean: 3 Chicken Beyti Kebab + 2 Creamy Chicken Parmesan",
            "price": 49.95,
            "compareAtPrice": 54.95,
            "components": [
              {
                "id": "m1",
                "tier": "lean",
                "qty": 3
              },
              {
                "id": "m2",
                "tier": "lean",
                "qty": 2
              }
            ]
          },
          {
            "id": "lean-beyti2-parmesan3",
            "label": "Lean: 2 Chicken Beyti Kebab + 3 Creamy Chicken Parmesan",
            "price": 49.95,
            "compareAtPrice": 54.95,
            "components": [
              {
                "id": "m1",
                "tier": "lean",
                "qty": 2
              },
              {
                "id": "m2",
                "tier": "lean",
                "qty": 3
              }
            ]
          },
          {
            "id": "bulk-beyti3-parmesan2",
            "label": "Bulk: 3 Chicken Beyti Kebab + 2 Creamy Chicken Parmesan",
            "price": 59.95,
            "compareAtPrice": 64.95,
            "components": [
              {
                "id": "m1",
                "tier": "bulk",
                "qty": 3
              },
              {
                "id": "m2",
                "tier": "bulk",
                "qty": 2
              }
            ]
          },
          {
            "id": "bulk-beyti2-parmesan3",
            "label": "Bulk: 2 Chicken Beyti Kebab + 3 Creamy Chicken Parmesan",
            "price": 59.95,
            "compareAtPrice": 64.95,
            "components": [
              {
                "id": "m1",
                "tier": "bulk",
                "qty": 2
              },
              {
                "id": "m2",
                "tier": "bulk",
                "qty": 3
              }
            ]
          }
        ]
      }
    ]
  },
  "tax": {
    "enabled": false,
    "rate": 0.0825,
    "jurisdictionLabel": "Texas state and local sales tax",
    "deliveryMode": "proportional",
    "taxableClasses": [
      "taxable-prepared-food"
    ]
  },
  "release": {
    "status": "owner-approved-for-website",
    "websiteApproved": true,
    "approvedByOwner": true,
    "approvalScope": "Batch 23 approved menu and Beyti + Creamy Chicken Parmesan Weekly Five",
    "nutritionBasis": "Recipe estimates for Batch 23 based on the reviewed dish builds",
    "adsActivationAuthorized": false
  },
  "publishedArchive": {
    "published": true,
    "batch": {
      "number": 22,
      "published": true,
      "remindersEnabled": false,
      "deliveryDate": "Saturday, December 5, 2026",
      "cutoffIso": "2026-12-02T18:00:00-06:00",
      "cutoffLabel": "Wednesday at 6:00 PM CT",
      "labelProduction": {
        "madeDate": "2026-12-05",
        "useByDate": "2026-12-09",
        "batchId": "B22-1205",
        "manufacturerAddress": "",
        "purchasedPanelsVerified": false,
        "completedAt": null,
        "dateBasis": "planned-standard",
        "advancePrintApproved": false,
        "refrigeratedDays": 4,
        "actualComponentDatesRequired": true,
        "actualEarliestComponentDate": "",
        "coldChainVerified": false
      }
    },
    "prices": {
      "standard": {
        "lean": 10.99,
        "bulk": 12.99
      },
      "beef": {
        "lean": 13.99,
        "bulk": 15.99
      },
      "premium": {
        "lean": 24.99,
        "bulk": 31.99
      },
      "dessert": {
        "single": 6.99
      },
      "addon": {
        "single": 7.99
      },
      "seafood": {
        "lean": 14.99,
        "bulk": 16.99
      },
      "thai": {
        "lean": 15.99,
        "bulk": 18.99
      },
      "enchilada": {
        "lean": 12.99,
        "bulk": 15.99
      },
      "wings": {
        "lean": 14.99,
        "bulk": 17.99
      }
    },
    "menu": {
      "breakfasts": [
        {
          "id": "b1",
          "name": "Beef Bacon Breakfast Pizza",
          "category": "beef",
          "description": "Rectangular breakfast pizza with halal beef bacon, eggs, peppers, house tomato sauce and fat-free mozzarella.",
          "macros": {
            "cal": 455,
            "protein": 37,
            "carbs": 53,
            "fiber": 3,
            "fat": 11
          },
          "bulkMacros": {
            "cal": 585,
            "protein": 52,
            "carbs": 66,
            "fiber": 3,
            "fat": 13
          },
          "image": "",
          "sauceEligible": true,
          "taxClass": "exempt-reheatable-meal",
          "imageStatus": "exact-photo-needed"
        },
        {
          "id": "b2",
          "name": "Chicken Shakshuka",
          "category": "standard",
          "description": "Seasoned chicken and eggs in tomato-pepper shakshuka with toasted bread.",
          "macros": {
            "cal": 555,
            "protein": 53,
            "carbs": 36,
            "fiber": 6,
            "fat": 23
          },
          "bulkMacros": {
            "cal": 730,
            "protein": 66,
            "carbs": 55,
            "fiber": 8,
            "fat": 28
          },
          "image": "/assets/images/meals/menu/batch-8-2026-08-29/chicken-shakshuka.webp",
          "sauceEligible": true,
          "taxClass": "exempt-reheatable-meal",
          "imageCrop": "landscape-meal-upright"
        },
        {
          "id": "b3",
          "name": "PRPD Beef Bacon Breakfast Sandwich",
          "category": "beef",
          "description": "Halal beef bacon, egg and cheese on an English muffin with a breakfast side.",
          "macros": {
            "cal": 590,
            "protein": 36,
            "carbs": 68,
            "fiber": 4,
            "fat": 20
          },
          "bulkMacros": {
            "cal": 850,
            "protein": 65,
            "carbs": 69,
            "fiber": 2,
            "fat": 35
          },
          "image": "/assets/images/meals/menu/batch-6-2026-08-15/prpd-beef-bacon-breakfast-sandwich.webp",
          "sauceEligible": true,
          "taxClass": "exempt-reheatable-meal",
          "imageCrop": "landscape-meal-upright"
        }
      ],
      "mains": [
        {
          "id": "m1",
          "name": "Sumac-Lemon Chicken Thigh Bowl",
          "category": "standard",
          "description": "Sumac-lemon chicken thighs, basmati rice, roasted zucchini and peppers.",
          "macros": {
            "cal": 580,
            "protein": 46,
            "carbs": 48,
            "fiber": 4,
            "fat": 22
          },
          "bulkMacros": {
            "cal": 795,
            "protein": 63,
            "carbs": 65,
            "fiber": 6,
            "fat": 31
          },
          "image": "",
          "sauceEligible": true,
          "taxClass": "exempt-reheatable-meal",
          "newThisWeek": true,
          "laterWeek": true,
          "imageStatus": "exact-photo-needed"
        },
        {
          "id": "m2",
          "name": "Cajun Garlic Salmon",
          "category": "seafood",
          "description": "Cajun-garlic salmon with lemon-herb quinoa, broccoli and zucchini.",
          "macros": {
            "cal": 565,
            "protein": 58,
            "carbs": 49,
            "fiber": 9,
            "fat": 18
          },
          "bulkMacros": {
            "cal": 755,
            "protein": 78,
            "carbs": 63,
            "fiber": 12,
            "fat": 24
          },
          "image": "",
          "sauceEligible": true,
          "taxClass": "exempt-reheatable-meal",
          "laterWeek": true,
          "imageStatus": "exact-photo-needed"
        },
        {
          "id": "m3",
          "name": "Tandoori Chicken",
          "category": "standard",
          "description": "Yogurt-spiced bone-in halal chicken with cilantro-garlic-lime basmati rice and roasted broccoli.",
          "macros": {
            "cal": 575,
            "protein": 47,
            "carbs": 49,
            "fiber": 5,
            "fat": 21
          },
          "bulkMacros": {
            "cal": 795,
            "protein": 68,
            "carbs": 64,
            "fiber": 6,
            "fat": 30
          },
          "image": "",
          "sauceEligible": true,
          "taxClass": "exempt-reheatable-meal",
          "laterWeek": true,
          "imageStatus": "exact-photo-needed"
        },
        {
          "id": "m4",
          "name": "Pepper Steak Bowl",
          "category": "beef",
          "description": "Seared halal beef strips with peppers, onions, basmati rice and savory garlic-soy sauce.",
          "macros": {
            "cal": 535,
            "protein": 46,
            "carbs": 50,
            "fiber": 2,
            "fat": 14
          },
          "bulkMacros": {
            "cal": 730,
            "protein": 64,
            "carbs": 67,
            "fiber": 3,
            "fat": 20
          },
          "image": "",
          "sauceEligible": true,
          "taxClass": "exempt-reheatable-meal",
          "laterWeek": true,
          "imageStatus": "exact-photo-needed"
        },
        {
          "id": "m5",
          "name": "Creamy Garlic Butter Chicken Orzo",
          "category": "standard",
          "description": "Halal chicken thighs and orzo in a garlic-butter cream sauce with Parmesan and broccoli.",
          "macros": {
            "cal": 600,
            "protein": 49,
            "carbs": 40,
            "fiber": 5,
            "fat": 27
          },
          "bulkMacros": {
            "cal": 805,
            "protein": 65,
            "carbs": 55,
            "fiber": 6,
            "fat": 36
          },
          "image": "",
          "sauceEligible": true,
          "taxClass": "exempt-reheatable-meal",
          "newThisWeek": true,
          "laterWeek": true,
          "imageStatus": "exact-photo-needed"
        },
        {
          "id": "m6",
          "name": "Loaded Beef Cottage Pie",
          "category": "beef",
          "description": "Seasoned halal ground beef, vegetables, mashed potatoes, mozzarella and a jalapeño yogurt cup.",
          "macros": {
            "cal": 640,
            "protein": 55,
            "carbs": 47,
            "fiber": 6,
            "fat": 25
          },
          "bulkMacros": {
            "cal": 780,
            "protein": 69,
            "carbs": 55,
            "fiber": 7,
            "fat": 31
          },
          "image": "/assets/images/meals/menu/batch-6-2026-08-15/loaded-beef-cottage-pie.webp",
          "sauceEligible": true,
          "taxClass": "exempt-reheatable-meal",
          "laterWeek": true,
          "imageCrop": "landscape-meal-upright"
        },
        {
          "id": "m8",
          "name": "Mango Habanero Chicken Wings",
          "category": "wings",
          "description": "Six split wings in Lean or eight in Bulk, glazed with mango habanero sauce. Includes a mango habanero dip and a chilled ranch cup.",
          "macros": {
            "cal": 620,
            "protein": 51,
            "carbs": 6,
            "fiber": 1,
            "fat": 42
          },
          "bulkMacros": {
            "cal": 825,
            "protein": 68,
            "carbs": 7,
            "fiber": 1,
            "fat": 56
          },
          "image": "",
          "sauceEligible": true,
          "taxClass": "exempt-reheatable-meal",
          "imageStatus": "exact-photo-needed"
        }
      ],
      "premium": [],
      "addons": [
        {
          "id": "a1",
          "name": "Buffalo Chicken Pinwheels",
          "category": "addon",
          "price": 7.99,
          "description": "Four chilled pinwheel pieces made from one 70-calorie Mission tortilla with Buffalo chicken, cream cheese, mozzarella, lettuce, and onion.",
          "macros": {
            "cal": 320,
            "protein": 31,
            "carbs": 23,
            "fiber": 16,
            "fat": 17
          },
          "nutritionReview": true,
          "nutritionStatus": "Frank's Buffalo sauce and pinwheel package/yield verification pending",
          "taxClass": "taxable-prepared-food",
          "image": "/assets/images/meals/menu/batch-8-2026-08-29/buffalo-chicken-pinwheels.webp",
          "ownerApproved": true,
          "bulkMacros": null,
          "newThisWeek": false
        },
        {
          "id": "a2",
          "name": "Oven-Baked Popcorn Chicken",
          "category": "addon",
          "description": "Bite-size chicken thighs in a seasoned cornflake coating, oven-baked. Choose any dip separately.",
          "macros": {
            "cal": 360,
            "protein": 34,
            "carbs": 26,
            "fiber": 1,
            "fat": 13
          },
          "bulkMacros": null,
          "image": "/assets/images/meals/menu/batch-18-2026-11-07/oven-baked-popcorn-chicken.jpg",
          "imageCrop": "landscape-snack-close",
          "sauceEligible": true,
          "taxClass": "taxable-prepared-food",
          "newThisWeek": false,
          "price": 7.99
        },
        {
          "id": "dr1",
          "name": "Classic Mango Lassi",
          "category": "addon",
          "price": 6.99,
          "description": "Alphonso mango pulp, yogurt, milk, and honey. Chilled in our 12 oz bottle.",
          "servingGrams": 370,
          "macros": {
            "cal": 285,
            "protein": 18,
            "carbs": 54,
            "fiber": 2,
            "fat": 0
          },
          "bulkMacros": null,
          "image": "",
          "newThisWeek": false,
          "sauceEligible": false,
          "taxClass": "classification-pending",
          "allergens": "CONTAINS: MILK.",
          "nutritionReview": true,
          "nutritionStatus": "370 g bottle; recipe estimate pending verification of the purchased Deep can panel",
          "imageStatus": "exact-photo-needed"
        },
        {
          "id": "a3",
          "name": "Mediterranean Chicken Hummus Box",
          "category": "addon",
          "price": 7.99,
          "description": "Chilled chicken thighs, hummus, flatbread, cucumber, tomato, feta, olives, and onion.",
          "macros": {
            "cal": 445,
            "protein": 31,
            "carbs": 40,
            "fiber": 5,
            "fat": 18
          },
          "nutritionReview": true,
          "nutritionStatus": "source-generated-medium-confidence-pending-current-package-and-hold-review",
          "taxClass": "taxable-prepared-food",
          "image": "/assets/images/meals/menu/batch-8-2026-08-29/mediterranean-chicken-hummus-box.webp",
          "imageCrop": "portrait-low",
          "ownerApproved": true,
          "newThisWeek": false
        }
      ],
      "desserts": [
        {
          "id": "d1",
          "name": "Chocolate Chip Cookie Drop",
          "aliases": [
            "Classic Chocolate Chip Cookie"
          ],
          "category": "dessert",
          "price": 2.99,
          "description": "Our classic chocolate chip cookie, baked from a 70 g dough portion. Choose 1, 3, or 6.",
          "image": "",
          "newThisWeek": false,
          "sauceEligible": false,
          "taxClass": "exempt-bakery-item",
          "macros": {
            "cal": 315,
            "protein": 4,
            "carbs": 39,
            "fat": 16
          },
          "bulkMacros": null,
          "nutritionReview": true,
          "nutritionStatus": "Per-cookie recipe estimate; ingredient panels pending",
          "variants": [
            {
              "id": "one",
              "label": "1 cookie",
              "price": 2.99,
              "unitCount": 1
            },
            {
              "id": "three",
              "label": "3 cookies",
              "price": 7.99,
              "unitCount": 3
            },
            {
              "id": "six",
              "label": "6 cookies",
              "price": 13.99,
              "unitCount": 6
            }
          ],
          "imageStatus": "exact-photo-needed"
        }
      ],
      "exclusives": [
        {
          "id": "x0",
          "name": "Weekly Five: Loaded Beef Cottage Pie + Tandoori Chicken",
          "category": "bundle",
          "price": 55.95,
          "servingCount": 5,
          "description": "Five meals featuring Loaded Beef Cottage Pie and Tandoori Chicken. Choose Lean or Bulk and your 3/2 split.",
          "taxClass": "exempt-reheatable-meal",
          "image": "",
          "imageStatus": "exact-composite-photo-needed",
          "variants": [
            {
              "id": "lean-cottagepie3-tandoori2",
              "label": "Lean: 3 Loaded Beef Cottage Pie + 2 Tandoori Chicken",
              "price": 58.95,
              "compareAtPrice": 63.95,
              "components": [
                {
                  "id": "m6",
                  "tier": "lean",
                  "qty": 3
                },
                {
                  "id": "m3",
                  "tier": "lean",
                  "qty": 2
                }
              ]
            },
            {
              "id": "lean-cottagepie2-tandoori3",
              "label": "Lean: 2 Loaded Beef Cottage Pie + 3 Tandoori Chicken",
              "price": 55.95,
              "compareAtPrice": 60.95,
              "components": [
                {
                  "id": "m6",
                  "tier": "lean",
                  "qty": 2
                },
                {
                  "id": "m3",
                  "tier": "lean",
                  "qty": 3
                }
              ]
            },
            {
              "id": "bulk-cottagepie3-tandoori2",
              "label": "Bulk: 3 Loaded Beef Cottage Pie + 2 Tandoori Chicken",
              "price": 68.95,
              "compareAtPrice": 73.95,
              "components": [
                {
                  "id": "m6",
                  "tier": "bulk",
                  "qty": 3
                },
                {
                  "id": "m3",
                  "tier": "bulk",
                  "qty": 2
                }
              ]
            },
            {
              "id": "bulk-cottagepie2-tandoori3",
              "label": "Bulk: 2 Loaded Beef Cottage Pie + 3 Tandoori Chicken",
              "price": 65.95,
              "compareAtPrice": 70.95,
              "components": [
                {
                  "id": "m6",
                  "tier": "bulk",
                  "qty": 2
                },
                {
                  "id": "m3",
                  "tier": "bulk",
                  "qty": 3
                }
              ]
            }
          ]
        }
      ]
    }
  }
};
if(typeof window!=="undefined")window.PRPD_ORDER_CONFIG=ORDER_CONFIG;
if(typeof module!=="undefined"&&module.exports)module.exports=ORDER_CONFIG;
