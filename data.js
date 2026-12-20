// December entrants use their year-end league rosters.
const editions={
  "2022": {
    "maps": [
      "First Light",
      "Rose City",
      "Canal Walk",
      "Steel Truss",
      "River Run",
      "Switchbacks",
      "The Fan",
      "Crown Point",
      "Monument Avenue",
      "Hood View",
      "Two Rivers"
    ],
    "styles": [
      "Mixed",
      "Fullspeed",
      "Tech",
      "Dirt",
      "SpeedTech",
      "Fullspeed",
      "Mixed",
      "Ice",
      "Tech",
      "Plastic",
      "SpeedTech"
    ],
    "west": [
      {
        "id": "summit",
        "name": "Summit",
        "city": "Portland, OR",
        "side": "west",
        "via": [
          {
            "season": "fall",
            "place": 1,
            "opponent": "Redwoods",
            "score": [
              4,
              1
            ]
          }
        ],
        "players": [
          {
            "id": "west-Niko",
            "nickname": "Niko",
            "handle": "NikoMode",
            "captain": true,
            "source": "Niko"
          },
          {
            "id": "west-Slate",
            "nickname": "Slate",
            "handle": "slategray",
            "captain": false,
            "source": "Slate"
          },
          {
            "id": "west-riff",
            "nickname": "riff",
            "handle": "riff.wav",
            "captain": false,
            "source": "riff"
          },
          {
            "id": "west-Riven",
            "nickname": "Riven",
            "handle": "RivenRoad",
            "captain": false,
            "source": "Riven"
          }
        ],
        "coach": {
          "handle": "Ghostline",
          "nickname": "Ghost"
        },
        "assistant": {
          "handle": "Switchback",
          "nickname": "Switch"
        }
      }
    ],
    "east": [
      {
        "id": "royals",
        "name": "Royals",
        "city": "Richmond, VA",
        "side": "east",
        "via": [
          {
            "season": "fall",
            "place": 1,
            "opponent": "Rebellion",
            "score": [
              4,
              2
            ]
          }
        ],
        "players": [
          {
            "id": "east-Noel",
            "nickname": "Noel",
            "handle": "noel757",
            "captain": false,
            "source": "Noel"
          },
          {
            "id": "east-Skip",
            "nickname": "Skip",
            "handle": "skipster",
            "captain": false,
            "source": "Skip"
          },
          {
            "id": "east-Tessa",
            "nickname": "Tessa",
            "handle": "tessaturbo",
            "captain": true,
            "source": "Tessa"
          },
          {
            "id": "east-Fox",
            "nickname": "Fox",
            "handle": "fox.in.box",
            "captain": false,
            "source": "Fox"
          }
        ],
        "coach": {
          "handle": "zeroinput",
          "nickname": "Zero"
        },
        "assistant": {
          "handle": "draftpick",
          "nickname": "Draft"
        }
      }
    ]
  },
  "2023": {
    "maps": [
      "Twin Shores",
      "Launch Window",
      "Flatiron",
      "Fog Line",
      "Liberty Run",
      "Pier 39",
      "Broadway",
      "Last Ferry",
      "Tunnel Vision",
      "Gold Rush",
      "Midnight Crossing"
    ],
    "styles": [
      "Fullspeed",
      "Tech",
      "Dirt",
      "SpeedTech",
      "Fullspeed",
      "Mixed",
      "Ice",
      "Tech",
      "Plastic",
      "SpeedTech",
      "Mixed"
    ],
    "west": [
      {
        "id": "frost",
        "name": "Frost",
        "city": "Bend, OR",
        "side": "west",
        "via": [
          {
            "season": "spring",
            "place": 1,
            "opponent": "Comets",
            "score": [
              4,
              2
            ]
          }
        ],
        "players": [
          {
            "id": "west-Sleet",
            "nickname": "Sleet",
            "handle": "sleet.exe",
            "captain": true,
            "source": "Sleet"
          },
          {
            "id": "west-NovaGlide",
            "nickname": "Nova",
            "handle": "NovaGlide",
            "captain": false,
            "source": "NovaGlide"
          },
          {
            "id": "west-luge",
            "nickname": "luge",
            "handle": "luge42",
            "captain": false,
            "source": "luge"
          },
          {
            "id": "west-Eli",
            "nickname": "Eli",
            "handle": "EliSlide",
            "captain": false,
            "source": "Eli"
          }
        ],
        "coach": {
          "handle": "coldstart",
          "nickname": "Cold"
        },
        "assistant": null
      },
      {
        "id": "skyscrapers",
        "name": "Skyscrapers",
        "city": "San Francisco, CA",
        "side": "west",
        "via": [
          {
            "season": "fall",
            "place": 1,
            "opponent": "Evergreen",
            "score": [
              4,
              2
            ]
          }
        ],
        "players": [
          {
            "id": "west-UrbanGamer",
            "nickname": "Urban",
            "handle": "UrbanGamer",
            "captain": false,
            "source": "UrbanGamer"
          },
          {
            "id": "west-nixie",
            "nickname": "Nix",
            "handle": "nixie",
            "captain": false,
            "source": "nixie"
          },
          {
            "id": "west-northbound",
            "nickname": "North",
            "handle": "northbound",
            "captain": true,
            "source": "northbound"
          },
          {
            "id": "west-Vale",
            "nickname": "Vale",
            "handle": "valence",
            "captain": false,
            "source": "Vale"
          }
        ],
        "coach": {
          "handle": "Ghostline",
          "nickname": "Josh"
        },
        "assistant": {
          "handle": "coastbound",
          "nickname": "Nate"
        }
      }
    ],
    "east": [
      {
        "id": "rebellion",
        "name": "Rebellion",
        "city": "Boston, MA",
        "side": "east",
        "via": [
          {
            "season": "spring",
            "place": 1,
            "opponent": "Phoenix",
            "score": [
              4,
              2
            ]
          }
        ],
        "players": [
          {
            "id": "east-Macy",
            "nickname": "Macy",
            "handle": "macy_TM",
            "captain": false,
            "source": "Macy"
          },
          {
            "id": "east-Fuse",
            "nickname": "Fuse",
            "handle": "fuze_box",
            "captain": true,
            "source": "Fuse"
          },
          {
            "id": "east-Reed",
            "nickname": "Reed",
            "handle": "reed71",
            "captain": false,
            "source": "Reed"
          },
          {
            "id": "east-Fern",
            "nickname": "Fern",
            "handle": "fern.fr",
            "captain": false,
            "source": "Fern"
          }
        ],
        "coach": {
          "handle": "clifford_617",
          "nickname": "Cliff"
        },
        "assistant": {
          "handle": "coach_mac",
          "nickname": "Mac"
        }
      },
      {
        "id": "empire",
        "name": "Empire",
        "city": "New York, NY",
        "side": "east",
        "via": [
          {
            "season": "fall",
            "place": 1,
            "opponent": "Surge",
            "score": [
              4,
              0
            ]
          }
        ],
        "players": [
          {
            "id": "east-Vin",
            "nickname": "Vin",
            "handle": "vinceruns",
            "captain": true,
            "source": "Vin"
          },
          {
            "id": "east-Maze",
            "nickname": "Maze",
            "handle": "amazeng",
            "captain": false,
            "source": "Maze"
          },
          {
            "id": "east-Sid",
            "nickname": "Sid",
            "handle": "sid.nyc",
            "captain": false,
            "source": "Sid"
          },
          {
            "id": "east-Kou",
            "nickname": "Kou",
            "handle": "kou_11",
            "captain": false,
            "source": "Kou"
          }
        ],
        "coach": {
          "handle": "uptown_",
          "nickname": "Uptown"
        },
        "assistant": null
      }
    ]
  },
  "2024": {
    "maps": [
      "Whiteout",
      "Old North",
      "Split Rock",
      "Steelworks",
      "Over the Pass",
      "Copper Wire",
      "Cold Front",
      "Beacon Hill",
      "Ridge Runner",
      "Slip Angle",
      "Summit Finish"
    ],
    "styles": [
      "Tech",
      "Dirt",
      "SpeedTech",
      "Fullspeed",
      "Mixed",
      "Ice",
      "Tech",
      "Plastic",
      "SpeedTech",
      "Mixed",
      "Fullspeed"
    ],
    "west": [
      {
        "id": "skyscrapers",
        "name": "Skyscrapers",
        "city": "San Francisco, CA",
        "side": "west",
        "via": [
          {
            "season": "spring",
            "place": 1,
            "opponent": "Redline",
            "score": [
              4,
              3
            ]
          }
        ],
        "players": [
          {
            "id": "west-UrbanGamer",
            "nickname": "Urban",
            "handle": "UrbanGamer",
            "captain": true,
            "source": "UrbanGamer"
          },
          {
            "id": "west-nixie",
            "nickname": "Nix",
            "handle": "nixie",
            "captain": false,
            "source": "nixie"
          },
          {
            "id": "west-Weston",
            "nickname": "Weston",
            "handle": "Weston_8",
            "captain": false,
            "source": "Weston"
          },
          {
            "id": "west-Vale",
            "nickname": "Vale",
            "handle": "valence",
            "captain": false,
            "source": "Vale"
          }
        ],
        "coach": {
          "handle": "Ghostline",
          "nickname": "Josh"
        },
        "assistant": {
          "handle": "coastbound",
          "nickname": "Nate"
        }
      },
      {
        "id": "frost",
        "name": "Frost",
        "city": "Bend, OR",
        "side": "west",
        "via": [
          {
            "season": "fall",
            "place": 1,
            "opponent": "Redwoods",
            "score": [
              4,
              2
            ]
          }
        ],
        "players": [
          {
            "id": "west-Sleet",
            "nickname": "Sleet",
            "handle": "sleet.exe",
            "captain": true,
            "source": "Sleet"
          },
          {
            "id": "west-NovaGlide",
            "nickname": "Nova",
            "handle": "NovaGlide",
            "captain": false,
            "source": "NovaGlide"
          },
          {
            "id": "west-Kestrel",
            "nickname": "Kestrel",
            "handle": "Kestrel_9",
            "captain": false,
            "source": "Kestrel"
          },
          {
            "id": "west-Eli",
            "nickname": "Eli",
            "handle": "EliSlide",
            "captain": false,
            "source": "Eli"
          }
        ],
        "coach": {
          "handle": "coldstart",
          "nickname": "Cold"
        },
        "assistant": {
          "handle": "flicker",
          "nickname": "Flick"
        }
      }
    ],
    "east": [
      {
        "id": "foundry",
        "name": "Foundry",
        "city": "Philadelphia, PA",
        "side": "east",
        "via": [
          {
            "season": "spring",
            "place": 1,
            "opponent": "Sentinels",
            "score": [
              4,
              3
            ]
          }
        ],
        "players": [
          {
            "id": "east-Poet",
            "nickname": "Poet",
            "handle": "fastpoet",
            "captain": true,
            "source": "Poet"
          },
          {
            "id": "east-Nell",
            "nickname": "Nell",
            "handle": "nell215",
            "captain": false,
            "source": "Nell"
          },
          {
            "id": "east-Macy",
            "nickname": "Macy",
            "handle": "macy_TM",
            "captain": false,
            "source": "Macy"
          },
          {
            "id": "east-Chips",
            "nickname": "Chips",
            "handle": "potatochipz",
            "captain": false,
            "source": "Chips"
          }
        ],
        "coach": {
          "handle": "philogic",
          "nickname": "Phil"
        },
        "assistant": null
      },
      {
        "id": "rebellion",
        "name": "Rebellion",
        "city": "Boston, MA",
        "side": "east",
        "via": [
          {
            "season": "fall",
            "place": 1,
            "opponent": "Phoenix",
            "score": [
              4,
              2
            ]
          }
        ],
        "players": [
          {
            "id": "east-Luka",
            "nickname": "Luka",
            "handle": "lukaLoft",
            "captain": false,
            "source": "Luka"
          },
          {
            "id": "east-Fuse",
            "nickname": "Fuse",
            "handle": "fuze_box",
            "captain": true,
            "source": "Fuse"
          },
          {
            "id": "east-Reed",
            "nickname": "Reed",
            "handle": "reed71",
            "captain": false,
            "source": "Reed"
          },
          {
            "id": "east-Fern",
            "nickname": "Fern",
            "handle": "fern.fr",
            "captain": false,
            "source": "Fern"
          }
        ],
        "coach": {
          "handle": "clifford_617",
          "nickname": "Cliff"
        },
        "assistant": null
      }
    ]
  },
  "2025": {
    "maps": [
      "Peachtree",
      "Waterline",
      "Wind Tunnel",
      "Union Square",
      "Night Shift",
      "High Tide",
      "Viaduct",
      "Pine Street",
      "Afterburn",
      "Crosswind",
      "Coast to Coast"
    ],
    "styles": [
      "Dirt",
      "SpeedTech",
      "Fullspeed",
      "Mixed",
      "Ice",
      "Tech",
      "Plastic",
      "SpeedTech",
      "Mixed",
      "Fullspeed",
      "Tech"
    ],
    "west": [
      {
        "id": "tritons",
        "name": "Tritons",
        "city": "Tacoma, WA",
        "side": "west",
        "via": [
          {
            "season": "spring",
            "place": 1,
            "opponent": "Solstice",
            "score": [
              4,
              2
            ]
          }
        ],
        "players": [
          {
            "id": "west-Kaio",
            "nickname": "Kaio",
            "handle": "kaio.pnw",
            "captain": false,
            "source": "Kaio"
          },
          {
            "id": "west-Wavy",
            "nickname": "Wavy",
            "handle": "wavyrider",
            "captain": true,
            "source": "Wavy"
          },
          {
            "id": "west-Nori",
            "nickname": "Nori",
            "handle": "norimaki",
            "captain": false,
            "source": "Nori"
          },
          {
            "id": "west-Jetty",
            "nickname": "Jetty",
            "handle": "southJetty",
            "captain": false,
            "source": "Jetty"
          }
        ],
        "coach": {
          "handle": "ocean_55",
          "nickname": "Ocean"
        },
        "assistant": {
          "handle": "keel.tm",
          "nickname": "Keel"
        }
      },
      {
        "id": "skyscrapers",
        "name": "Skyscrapers",
        "city": "San Francisco, CA",
        "side": "west",
        "via": [
          {
            "season": "fall",
            "place": 1,
            "opponent": "Timber",
            "score": [
              4,
              1
            ]
          }
        ],
        "players": [
          {
            "id": "west-UrbanGamer",
            "nickname": "Urban",
            "handle": "UrbanGamer",
            "captain": true,
            "source": "UrbanGamer"
          },
          {
            "id": "west-Rio",
            "nickname": "Rio",
            "handle": "RioTM",
            "captain": false,
            "source": "Rio"
          },
          {
            "id": "west-Weston",
            "nickname": "Weston",
            "handle": "Weston_8",
            "captain": false,
            "source": "Weston"
          },
          {
            "id": "west-Marlin",
            "nickname": "Marlin",
            "handle": "BlueMarlin",
            "captain": false,
            "source": "Marlin"
          }
        ],
        "coach": {
          "handle": "Ghostline",
          "nickname": "Josh"
        },
        "assistant": {
          "handle": "coastbound",
          "nickname": "Nate"
        }
      }
    ],
    "east": [
      {
        "id": "phoenix",
        "name": "Phoenix",
        "city": "Atlanta, GA",
        "side": "east",
        "via": [
          {
            "season": "spring",
            "place": 1,
            "opponent": "Beacons",
            "score": [
              4,
              0
            ]
          }
        ],
        "players": [
          {
            "id": "east-Tuck",
            "nickname": "Tuck",
            "handle": "tuckedin",
            "captain": false,
            "source": "Tuck"
          },
          {
            "id": "east-Spice",
            "nickname": "Spice",
            "handle": "spiceRack",
            "captain": false,
            "source": "Spice"
          },
          {
            "id": "east-Diz",
            "nickname": "Diz",
            "handle": "dizzy.run",
            "captain": false,
            "source": "Diz"
          },
          {
            "id": "east-Ty",
            "nickname": "Ty",
            "handle": "typhoon404",
            "captain": true,
            "source": "Ty"
          }
        ],
        "coach": {
          "handle": "peach.ATL",
          "nickname": "Peach"
        },
        "assistant": {
          "handle": "pennyArcade",
          "nickname": "Penny"
        }
      },
      {
        "id": "empire",
        "name": "Empire",
        "city": "New York, NY",
        "side": "east",
        "via": [
          {
            "season": "fall",
            "place": 1,
            "opponent": "Phoenix",
            "score": [
              4,
              0
            ]
          }
        ],
        "players": [
          {
            "id": "east-Vin",
            "nickname": "Vin",
            "handle": "vinceruns",
            "captain": true,
            "source": "Vin"
          },
          {
            "id": "east-Tomo",
            "nickname": "Tomo",
            "handle": "tomorrow_TM",
            "captain": false,
            "source": "Tomo"
          },
          {
            "id": "east-Cedar",
            "nickname": "Cedar",
            "handle": "cedarruns",
            "captain": false,
            "source": "Cedar"
          },
          {
            "id": "east-Reed",
            "nickname": "Reed",
            "handle": "reed71",
            "captain": false,
            "source": "Reed"
          }
        ],
        "coach": {
          "handle": "uptown_",
          "nickname": "Uptown"
        },
        "assistant": {
          "handle": "koi_pond",
          "nickname": "Koi"
        }
      }
    ]
  },
  "2026": {
    "maps": [
      "Skyway",
      "Rainier",
      "Red Clay",
      "Embarcadero",
      "Neon Harbor",
      "Cascade",
      "Switchyard",
      "Heatwave",
      "Bay Circuit",
      "High Rise",
      "Last Light Run"
    ],
    "styles": [
      "SpeedTech",
      "Fullspeed",
      "Mixed",
      "Ice",
      "Tech",
      "Plastic",
      "SpeedTech",
      "Mixed",
      "Fullspeed",
      "Tech",
      "Dirt"
    ],
    "west": [
      {
        "id": "skyscrapers",
        "name": "Skyscrapers",
        "city": "San Francisco, CA",
        "side": "west",
        "via": [
          {
            "season": "spring",
            "place": 1,
            "opponent": "Orcas",
            "score": [
              4,
              3
            ]
          }
        ],
        "players": [
          {
            "id": "west-UrbanGamer",
            "nickname": "Urban",
            "handle": "UrbanGamer",
            "captain": true,
            "source": "UrbanGamer"
          },
          {
            "id": "west-shiftz",
            "nickname": "Shift",
            "handle": "shiftz",
            "captain": false,
            "source": "shiftz"
          },
          {
            "id": "west-Coda",
            "nickname": "Coda",
            "handle": "Coda_36",
            "captain": false,
            "source": "Coda"
          },
          {
            "id": "west-Marlin",
            "nickname": "Marlin",
            "handle": "BlueMarlin",
            "captain": false,
            "source": "Marlin"
          }
        ],
        "coach": {
          "handle": "Ghostline",
          "nickname": "Josh"
        },
        "assistant": {
          "handle": "coastbound",
          "nickname": "Nate"
        }
      },
      {
        "id": "orcas",
        "name": "Orcas",
        "city": "Tacoma, WA",
        "side": "west",
        "via": [
          {
            "season": "fall",
            "place": 1,
            "opponent": "Skyscrapers",
            "score": [
              4,
              3
            ]
          }
        ],
        "players": [
          {
            "id": "west-Reiko",
            "nickname": "Reiko",
            "handle": "reiko.runs",
            "captain": false,
            "source": "Reiko"
          },
          {
            "id": "west-Dovetail",
            "nickname": "Dove",
            "handle": "Dovetail",
            "captain": true,
            "source": "Dovetail"
          },
          {
            "id": "west-Nori",
            "nickname": "Nori",
            "handle": "norimaki",
            "captain": false,
            "source": "Nori"
          },
          {
            "id": "west-Jetty",
            "nickname": "Jetty",
            "handle": "southJetty",
            "captain": false,
            "source": "Jetty"
          }
        ],
        "coach": {
          "handle": "keel.tm",
          "nickname": "Keel"
        },
        "assistant": {
          "handle": "zerocamber",
          "nickname": "Camber"
        }
      }
    ],
    "east": [
      {
        "id": "stingrays",
        "name": "Stingrays",
        "city": "Tampa, FL",
        "side": "east",
        "via": [
          {
            "season": "spring",
            "place": 1,
            "opponent": "Admirals",
            "score": [
              4,
              1
            ]
          }
        ],
        "players": [
          {
            "id": "east-Jayce",
            "nickname": "Jayce",
            "handle": "jayce_TM",
            "captain": false,
            "source": "Jayce"
          },
          {
            "id": "east-Ty",
            "nickname": "Ty",
            "handle": "typhoon404",
            "captain": false,
            "source": "Ty"
          },
          {
            "id": "east-Mango",
            "nickname": "Mango",
            "handle": "mangooFL",
            "captain": true,
            "source": "Mango"
          },
          {
            "id": "east-Raf",
            "nickname": "Raf",
            "handle": "rafiRaces",
            "captain": false,
            "source": "Raf"
          }
        ],
        "coach": {
          "handle": "dashcamFL",
          "nickname": "Cam"
        },
        "assistant": {
          "handle": "turbotaxii",
          "nickname": "Turbo"
        }
      },
      {
        "id": "phoenix",
        "name": "Phoenix",
        "city": "Atlanta, GA",
        "side": "east",
        "via": [
          {
            "season": "fall",
            "place": 1,
            "opponent": "Empire",
            "score": [
              4,
              1
            ]
          }
        ],
        "players": [
          {
            "id": "east-Tuck",
            "nickname": "Tuck",
            "handle": "tuckedin",
            "captain": false,
            "source": "Tuck"
          },
          {
            "id": "east-Spice",
            "nickname": "Spice",
            "handle": "spiceRack",
            "captain": false,
            "source": "Spice"
          },
          {
            "id": "east-Diz",
            "nickname": "Diz",
            "handle": "dizzy.run",
            "captain": false,
            "source": "Diz"
          },
          {
            "id": "east-Faye",
            "nickname": "Faye",
            "handle": "faye_04",
            "captain": true,
            "source": "Faye"
          }
        ],
        "coach": {
          "handle": "peach.ATL",
          "nickname": "Peach"
        },
        "assistant": {
          "handle": "kickstart33",
          "nickname": "Kick"
        }
      }
    ]
  }
};
