// CUT START
var disableSetup = false; // Manually set to true to disable setup page menu option
var topBarCenterText = "VE3OYN";

// Grid layout desired
var layout_cols = 4;
var layout_rows = 3;

// Menu items
// Structure is as follows: HTML Color code, Option, target URL, scaling 1=Original Size, side (optional, nothing is Left, "R" is Right)
// The values are [color code, menu text, target link, scale factor, side],
// add new lines following the structure for extra menu options. The comma at the end is important!
var aURL = [
  [
    "#f3de21",
    "mto.js",
    "undefined",
    null,
    "undefined"
  ],
  [
    "#2196f3",
    "LIGHTNING",
    "https://map.blitzortung.org/#3.87/36.5/-89.41",
    1,
    "R"
  ],
  [
    "#2196f3",
    "RADAR",
    "https://weather.gc.ca/?layers=alert,radar&center=43.39961001,-78.53212031&zoom=6&alertTableFilterProv=ON",
    1,
    "R"
  ],
  [
    "#2196f3",
    "TIME.IS",
    "https://time.is/",
    1,
    "R"
  ],
  [
    "#c061cb",
    "ISS",
    "https://www.heavens-above.com/orbitdisplay.aspx?icon=iss&width=600&height=300&mode=M&satid=25544",
    3,
    "R"
  ]
];

// Feed items
// Structure is as follows: target URL
// The values are [target link]
var aRSS = [
  [
    "https://weather.gc.ca/rss/weather/42.99_-79.251_e.xml",
    5
  ]
];

// Dashboard Tiles items
// Tile Structure is Title, Source URL
// To display a website on the tiles use "iframe|" keyword before the tile URL
// [Title, Source URL],
// the comma at the end is important!
var aIMG = [
  [
    "",
    "https://radar.weather.gov/ridge/standard/KBUF_loop.gif"
  ],
  [
    "",
    "iframe|https://embed.windy.com/embed.html?type=map&location=coordinates&metricRain=mm&metricTemp=%C2%B0C&metricWind=km/h&zoom=8&overlay=wind&product=hrrr&level=surface&lat=42.985&lon=-79.262",
    "iframe|https://sirocco.accuweather.com/sat_mosaic_640x480_public/rs/isarNE.gif"
  ],
  [
    "",
    "iframe|https://mwood77.github.io/ws4kp-international/?hazards-checkbox=true&current-weather-checkbox=true&latest-observations-checkbox=true&hourly-checkbox=true&hourly-graph-checkbox=true&travel-checkbox=false&regional-forecast-checkbox=false&local-forecast-checkbox=true&extended-forecast-checkbox=true&almanac-checkbox=true&radar-checkbox=true&marine-forecast-checkbox=false&aqi-forecast-checkbox=true&custom-weather-station-checkbox=false&settings-experimentalFeatures-checkbox=false&settings-hideWebamp-checkbox=true&settings-kiosk-checkbox=false&settings-scanLines-checkbox=false&settings-wide-checkbox=true&chkAutoRefresh=true&settings-windUnits-select=2.00&settings-marineWindUnits-select=1.00&settings-marineWaveHeightUnits-select=2.00&settings-temperatureUnits-select=1.00&settings-distanceUnits-select=1.00&settings-pressureUnits-select=1.00&settings-hoursFormat-select=2.00&settings-speed-select=1.00&latLonQuery=Welland%2C+ON%2C+CAN&latLon=%7B%22lat%22%3A42.9932%2C%22lon%22%3A-79.2391%7D"
  ],
  [
    "",
    "iframe|https://globe.adsb.fi/"
  ],
  [
    "",
    "https://511on.ca/map/Cctv/556",
    "https://511on.ca/map/Cctv/2556",
    "https://511on.ca/map/Cctv/545",
    "https://511on.ca/map/Cctv/2839",
    "https://511on.ca/map/Cctv/544",
    "https://511on.ca/map/Cctv/28",
    "https://511on.ca/map/Cctv/574",
    "https://511on.ca/map/Cctv/2561",
    "https://511on.ca/map/Cctv/563",
    "https://511on.ca/map/Cctv/2557",
    "https://511on.ca/map/Cctv/631",
    "https://511on.ca/map/Cctv2572",
    "https://511on.ca/map/Cctv/539"
  ],
  [
    "",
    "https://www.wpc.ncep.noaa.gov/basicwx/allfcsts_loop_ndfd.gif"
  ],
  [
    "",
    "https://www.wpc.ncep.noaa.gov/wwd/wssi/images/WSSI_OVERALL_BUF.png",
    "https://www.wpc.ncep.noaa.gov/wwd/wssi/images/ICE_ACCUMULATION_BUF.png",
    "https://www.wpc.ncep.noaa.gov/wwd/wssi/images/SNOW_AMOUNT_BUF.png",
    "https://www.wpc.ncep.noaa.gov/wwd/wssi/images/BLOWING_SNOW_BUF.png"
  ],
  [
    "",
    "https://www.quebec511.info/Images/Cameras/Montreal/cam/0100084.jpg"
  ],
  [
    "",
    "iframe|https://www.youtube.com/embed/HongS1sx4pY?autoplay=1&mute=1"
  ],
  [
    "",
    "iframe|https://www.youtube.com/embed/XCxWB9kHkmM?autoplay=1&mute=1"
  ],
  [
    "",
    "iframe|https://www.youtube.com/embed/qx7gry390YA?autoplay=1&mute=1"
  ],
  [
    "",
    "iframe|https://www.youtube.com/embed/Mb5uJu-64UA?autoplay=1&mute=1"
  ]
];

// Image rotation intervals in milliseconds per tile - If the line below is commented, tiles will be rotated every 5000 milliseconds (5s)
var tileDelay = [
  60000,
  10000,
  100000,
  3600000,
  6000,
  600000,
  5000,
  60000,
  3600000,
  3600000,
  3600000,
  3600000
];

// CUT END