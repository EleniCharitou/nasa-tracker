export const DEMO_EVENTS = {
  title: "EONET Events",
  description: "Natural events from EONET.",
  link: "https://eonet.gsfc.nasa.gov/api/v3/events",
  events: [
    {
      id: "EONET_18189",
      title: "Tropical Cyclone Urmil",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18189",
      closed: null,
      categories: [
        {
          id: "severeStorms",
          title: "Severe Storms",
        },
      ],
      sources: [
        {
          id: "JTWC",
          url: "https://www.metoc.navy.mil/jtwc/products/sh2326.tcw",
        },
      ],
      geometries: [
        {
          magnitudeValue: 35,
          magnitudeUnit: "kts",
          date: "2026-02-26T18:00:00Z",
          type: "Point",
          coordinates: [167.7, -18.4],
        },
        {
          magnitudeValue: 45,
          magnitudeUnit: "kts",
          date: "2026-02-27T00:00:00Z",
          type: "Point",
          coordinates: [167.9, -18.8],
        },
        {
          magnitudeValue: 60,
          magnitudeUnit: "kts",
          date: "2026-02-27T06:00:00Z",
          type: "Point",
          coordinates: [168.4, -19.1],
        },
        {
          magnitudeValue: 60,
          magnitudeUnit: "kts",
          date: "2026-02-27T12:00:00Z",
          type: "Point",
          coordinates: [169.5, -19.5],
        },
        {
          magnitudeValue: 60,
          magnitudeUnit: "kts",
          date: "2026-02-27T18:00:00Z",
          type: "Point",
          coordinates: [170, -19.7],
        },
        {
          magnitudeValue: 65,
          magnitudeUnit: "kts",
          date: "2026-02-28T00:00:00Z",
          type: "Point",
          coordinates: [170.7, -20.4],
        },
        {
          magnitudeValue: 65,
          magnitudeUnit: "kts",
          date: "2026-02-28T06:00:00Z",
          type: "Point",
          coordinates: [171.7, -20.8],
        },
        {
          magnitudeValue: 65,
          magnitudeUnit: "kts",
          date: "2026-02-28T12:00:00Z",
          type: "Point",
          coordinates: [173.2, -21.1],
        },
        {
          magnitudeValue: 55,
          magnitudeUnit: "kts",
          date: "2026-02-28T18:00:00Z",
          type: "Point",
          coordinates: [175.1, -22.1],
        },
        {
          magnitudeValue: 55,
          magnitudeUnit: "kts",
          date: "2026-03-01T00:00:00Z",
          type: "Point",
          coordinates: [177.5, -24],
        },
        {
          magnitudeValue: 55,
          magnitudeUnit: "kts",
          date: "2026-03-01T06:00:00Z",
          type: "Point",
          coordinates: [179.2, -25.7],
        },
      ],
    },
    {
      id: "EONET_18154",
      title: "HORSE HEAD Wildfire, Okfuskee, Oklahoma",
      description: "1 Miles SE from Weleetka, OK",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18154",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        // {
        //   id: "IRWIN",
        //   url: "https://irwin.doi.gov/observer/incidents/b2490ce2-4e62-4e7a-bd33-fac98a8da835",
        // },
      ],
      geometries: [
        {
          magnitudeValue: 535,
          magnitudeUnit: "acres",
          date: "2026-02-26T09:34:00Z",
          type: "Point",
          coordinates: [-96.116667, 35.308056],
        },
      ],
    },
    {
      id: "EONET_18149",
      title: "RX Cedar East Prescribed Fire, Johnson, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18149",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/e78a99c7-fa11-4aee-b02b-08a3a74d9860",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1861,
          magnitudeUnit: "acres",
          date: "2026-02-26T08:30:00Z",
          type: "Point",
          coordinates: [-93.325531, 35.671811],
        },
      ],
    },
    {
      id: "EONET_18145",
      title: "Turkey Creek Wildfire, Creek, Oklahoma",
      description: "4 Miles E from Slick, OK",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18145",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/62f49341-8aa5-4fa0-94a8-bce4f0d22d52",
        },
      ],
      geometries: [
        {
          magnitudeValue: 733,
          magnitudeUnit: "acres",
          date: "2026-02-25T20:11:00Z",
          type: "Point",
          coordinates: [-96.2105556, 35.7958333],
        },
      ],
    },
    {
      id: "EONET_18151",
      title: "Kataja Wildfire, Perry, Mississippi",
      description: "5 Miles SW from New Augusta, MS",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18151",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/2a018699-9326-4c41-a1c3-5f1a5f07a519",
        },
      ],
      geometries: [
        {
          magnitudeValue: 600,
          magnitudeUnit: "acres",
          date: "2026-02-25T19:37:00Z",
          type: "Point",
          coordinates: [-89.0786, 31.124167],
        },
      ],
    },
    {
      id: "EONET_18148",
      title: "113 Wildfire, Logan, Colorado",
      description: "5 Miles S from Peetz, CO",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18148",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/932ca533-3cd2-4c42-beb2-d1cfd5afff50",
        },
      ],
      geometries: [
        {
          magnitudeValue: 5107,
          magnitudeUnit: "acres",
          date: "2026-02-25T16:38:00Z",
          type: "Point",
          coordinates: [-103.115594, 40.935094],
        },
      ],
    },
    {
      id: "EONET_18155",
      title: "CRAWFORD Wildfire, Osage, Oklahoma",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18155",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/07bf4614-3cd5-46ca-8f6a-7b97eb3022d0",
        },
      ],
      geometries: [
        {
          magnitudeValue: 700,
          magnitudeUnit: "acres",
          date: "2026-02-25T16:28:00Z",
          type: "Point",
          coordinates: [-96.34903, 36.39913],
        },
      ],
    },
    {
      id: "EONET_18175",
      title: "RX KENWOOD 38 Prescribed Fire, Delaware, Oklahoma",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18175",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/d454bf89-6852-473c-8299-06283d06301b",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1770,
          magnitudeUnit: "acres",
          date: "2026-02-25T11:47:00Z",
          type: "Point",
          coordinates: [-94.815864, 36.318541],
        },
      ],
    },
    {
      id: "EONET_18162",
      title: "Wolf Mountain RX Prescribed Fire, Ripley, Missouri",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18162",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/62a15f43-9064-4d0f-99f4-1dc8ab9b3e99",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1343,
          magnitudeUnit: "acres",
          date: "2026-02-25T10:57:00Z",
          type: "Point",
          coordinates: [-91.107667, 36.644533],
        },
      ],
    },
    {
      id: "EONET_18158",
      title: "Box Springs Road Wildfire, Pushmataha, Oklahoma",
      description: "5 Miles NE from Tuskahoma, OK",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18158",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/a215f544-b978-4802-bcb6-73bf776317c6",
        },
      ],
      geometries: [
        {
          magnitudeValue: 905,
          magnitudeUnit: "acres",
          date: "2026-02-25T09:45:00Z",
          type: "Point",
          coordinates: [-95.22, 34.6688889],
        },
      ],
    },
    {
      id: "EONET_18176",
      title: "Handy RX Prescribed Fire, Ripley, Missouri",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18176",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/a6bd1c53-5a6e-4d70-8468-d03e0a97150f",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1933,
          magnitudeUnit: "acres",
          date: "2026-02-25T09:29:00Z",
          type: "Point",
          coordinates: [-91.096444, 36.797648],
        },
      ],
    },
    {
      id: "EONET_18156",
      title:
        "RX Gobbler&#039;s Knob Blackline Prescribed Fire, Newton, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18156",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/81a6af96-9302-4ba7-bc0b-4f39fc349e68",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1000,
          magnitudeUnit: "acres",
          date: "2026-02-25T09:26:00Z",
          type: "Point",
          coordinates: [-93.35, 35.733333],
        },
      ],
    },
    {
      id: "EONET_18160",
      title: "RX PCS Holly Mountain North Prescribed Fire, Scott, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18160",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/dc888872-7a48-45e4-bef2-ae9b03b3c177",
        },
      ],
      geometries: [
        {
          magnitudeValue: 621,
          magnitudeUnit: "acres",
          date: "2026-02-25T08:49:00Z",
          type: "Point",
          coordinates: [-93.832312, 34.827324],
        },
      ],
    },
    {
      id: "EONET_18169",
      title: "Compartment 50 RX Prescribed Fire, Bibb, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18169",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/fefbd0ba-f17e-4e30-b4d8-a4645a5425af",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1005,
          magnitudeUnit: "acres",
          date: "2026-02-25T08:49:00Z",
          type: "Point",
          coordinates: [-87.405038, 32.911717],
        },
      ],
    },
    {
      id: "EONET_18163",
      title: "RX PCS Key Mountain West Prescribed Fire, Scott, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18163",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/70d73811-f5e2-4e28-aed8-7366a049d7d0",
        },
      ],
      geometries: [
        {
          magnitudeValue: 900,
          magnitudeUnit: "acres",
          date: "2026-02-25T08:48:00Z",
          type: "Point",
          coordinates: [-94.105611, 34.769488],
        },
      ],
    },
    {
      id: "EONET_18164",
      title: "RX John Turner Prescribed Fire, Franklin, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18164",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/c145b4bf-31e9-4561-ac38-8f206f1bde76",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2827,
          magnitudeUnit: "acres",
          date: "2026-02-25T08:31:00Z",
          type: "Point",
          coordinates: [-93.862, 35.683],
        },
      ],
    },
    {
      id: "EONET_18165",
      title: "RX Crystal Mountain Prescribed Fire, Garland, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18165",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/536e04f4-1e03-44a2-9523-cf35c8f9cf24",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2002,
          magnitudeUnit: "acres",
          date: "2026-02-25T08:26:00Z",
          type: "Point",
          coordinates: [-93.391944, 34.536389],
        },
      ],
    },
    {
      id: "EONET_18179",
      title: "Compartment 112 RX Prescribed Fire, Jasper, Georgia",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18179",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/59196f63-09ea-4bde-af21-b5a1293f7bc8",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1020,
          magnitudeUnit: "acres",
          date: "2026-02-25T08:13:00Z",
          type: "Point",
          coordinates: [-83.73645, 33.2019],
        },
      ],
    },
    {
      id: "EONET_18166",
      title: "RX BEAR CREEK Prescribed Fire, McCurtain, Oklahoma",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18166",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/67b63c2c-cde7-4144-8736-8c17fce99f4e",
        },
      ],
      geometries: [
        {
          magnitudeValue: 863,
          magnitudeUnit: "acres",
          date: "2026-02-25T08:12:00Z",
          type: "Point",
          coordinates: [-94.7796, 34.267463],
        },
      ],
    },
    {
      id: "EONET_18168",
      title: "29B/29C RX Prescribed Fire, Jones, Georgia",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18168",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/0c99e7fc-619f-4c91-b7e6-5cf9161ec461",
        },
      ],
      geometries: [
        {
          magnitudeValue: 734,
          magnitudeUnit: "acres",
          date: "2026-02-25T08:08:00Z",
          type: "Point",
          coordinates: [-83.6737, 33.0255],
        },
      ],
    },
    {
      id: "EONET_18171",
      title: "RX Cedar Fork Prescribed Fire, Scott, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18171",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/48a0d274-229a-428a-98ee-6ad162b5745d",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1884,
          magnitudeUnit: "acres",
          date: "2026-02-25T08:06:00Z",
          type: "Point",
          coordinates: [-93.839722, 34.7575],
        },
      ],
    },
    {
      id: "EONET_18172",
      title: "RX Avant 4 5 6 Prescribed Fire, Garland, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18172",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/de9c81a1-d8bd-40d0-8b40-d7c5d59fbf33",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1364,
          magnitudeUnit: "acres",
          date: "2026-02-25T08:06:00Z",
          type: "Point",
          coordinates: [-93.346278, 34.615],
        },
      ],
    },
    {
      id: "EONET_18178",
      title:
        "RX Lapile Crk South/Shallow Lake Prescribed Fire, Union, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18178",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/9f899fca-1296-4b37-a168-3662e4c7f39f",
        },
      ],
      geometries: [
        {
          magnitudeValue: 600,
          magnitudeUnit: "acres",
          date: "2026-02-25T08:02:00Z",
          type: "Point",
          coordinates: [-92.1868, 33.1189],
        },
      ],
    },
    {
      id: "EONET_18170",
      title: "RX Redbank Units 1 2 3 Prescribed Fire, Montgomery, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18170",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/3f197254-f392-428e-93f8-2b5d8e8215a0",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1259,
          magnitudeUnit: "acres",
          date: "2026-02-25T07:59:00Z",
          type: "Point",
          coordinates: [-93.397389, 34.708917],
        },
      ],
    },
    {
      id: "EONET_18159",
      title: "Flat Creek Wildfire, Cass, Texas",
      description: "12 Miles NW from Linden, TX",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18159",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/e33be83d-833e-4008-b0df-18090da06ce1",
        },
      ],
      geometries: [
        {
          magnitudeValue: 509,
          magnitudeUnit: "acres",
          date: "2026-02-24T21:26:00Z",
          type: "Point",
          coordinates: [-94.51193333, 33.13293333],
        },
      ],
    },
    {
      id: "EONET_18161",
      title: "Upton Road Wildfire, Texas, Missouri",
      description: "20 Miles NW from Houston, MO",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18161",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/5cd5da4f-e543-4e90-a3c8-e9bc2551fb35",
        },
      ],
      geometries: [
        {
          magnitudeValue: 550,
          magnitudeUnit: "acres",
          date: "2026-02-24T18:04:00Z",
          type: "Point",
          coordinates: [-92.1983, 37.374833],
        },
      ],
    },
    {
      id: "EONET_18147",
      title: "Nebo Mountain Wildfire, Gillespie, Texas",
      description: "14 Miles NE from Fredericksburg, TX",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18147",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/24bb3a9e-08a3-440d-8546-1c60d85ba6f6",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1160,
          magnitudeUnit: "acres",
          date: "2026-02-24T18:03:00Z",
          type: "Point",
          coordinates: [-98.746777, 30.440144],
        },
      ],
    },
    {
      id: "EONET_18157",
      title: "Willard Wildfire, Dallam, Texas",
      description: "9 Miles W from Stratford, TX",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18157",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/45da5c5c-23f5-4161-8562-421ad73a7b4b",
        },
      ],
      geometries: [
        {
          magnitudeValue: 540,
          magnitudeUnit: "acres",
          date: "2026-02-24T17:34:00Z",
          type: "Point",
          coordinates: [-102.24182, 36.29863],
        },
      ],
    },
    {
      id: "EONET_18153",
      title: "ALABAMA CREEK Wildfire, Okfuskee, Oklahoma",
      description: "1 Miles SW from Clearview, OK",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18153",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/401163c4-fa20-48d7-9a22-1914a7160b63",
        },
      ],
      geometries: [
        {
          magnitudeValue: 739,
          magnitudeUnit: "acres",
          date: "2026-02-24T16:07:00Z",
          type: "Point",
          coordinates: [-96.207222, 35.375278],
        },
      ],
    },
    {
      id: "EONET_18146",
      title: "Cypress Creek Wildfire, Angelina, Texas",
      description: "5 Miles SE from Zavalla, TX",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18146",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/8432b888-2a01-4825-8eb6-c74589de24fc",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1330,
          magnitudeUnit: "acres",
          date: "2026-02-24T14:16:00Z",
          type: "Point",
          coordinates: [-94.3567, 31.0586],
        },
      ],
    },
    {
      id: "EONET_18182",
      title: "RX Pilot Knob Prescribed Fire, Montgomery, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18182",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/c216cf3d-31e4-45b9-b15a-86ed6130e26d",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1190,
          magnitudeUnit: "acres",
          date: "2026-02-24T10:16:00Z",
          type: "Point",
          coordinates: [-93.725278, 34.725556],
        },
      ],
    },
    {
      id: "EONET_18177",
      title: "RX Optimus South Prescribed Fire, Stone, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18177",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/1c6d0db1-2dc9-46f5-a32e-baa537524585",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1017,
          magnitudeUnit: "acres",
          date: "2026-02-24T09:36:00Z",
          type: "Point",
          coordinates: [-92.072583, 36.035861],
        },
      ],
    },
    {
      id: "EONET_18181",
      title: "RX PCS Kingdoodle Prescribed Fire, Scott, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18181",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/4170dcb8-102a-4ced-9d09-f33c86be5de4",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2997,
          magnitudeUnit: "acres",
          date: "2026-02-24T09:34:00Z",
          type: "Point",
          coordinates: [-93.847919, 34.959516],
        },
      ],
    },
    {
      id: "EONET_18187",
      title: "RX FY26 North River Road  BIL Prescribed Fire, Newton, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18187",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/1325b624-bc1f-46e2-8d4a-eeccecb50aad",
        },
      ],
      geometries: [
        {
          magnitudeValue: 700,
          magnitudeUnit: "acres",
          date: "2026-02-24T09:26:00Z",
          type: "Point",
          coordinates: [-93.163889, 36.059167],
        },
      ],
    },
    {
      id: "EONET_18174",
      title: "IDNR - Cache RIver SNA RX Prescribed Fire, Johnson, Illinois",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18174",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/380b6c6e-5edf-4668-9d4c-2f9536cf2dd9",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2000,
          magnitudeUnit: "acres",
          date: "2026-02-24T09:25:00Z",
          type: "Point",
          coordinates: [-88.941, 37.336],
        },
      ],
    },
    {
      id: "EONET_18180",
      title: "RX Little Fir 16 Prescribed Fire, Montgomery, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18180",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/fb76b32d-6e70-4ec3-a622-c9f45ed90265",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1961,
          magnitudeUnit: "acres",
          date: "2026-02-24T09:03:00Z",
          type: "Point",
          coordinates: [-93.451667, 34.611389],
        },
      ],
    },
    {
      id: "EONET_18186",
      title: "19S/20N RX Prescribed Fire, Jones, Georgia",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18186",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/ae6a5759-d3b8-46ef-a0a1-2d4bf775f315",
        },
      ],
      geometries: [
        {
          magnitudeValue: 633,
          magnitudeUnit: "acres",
          date: "2026-02-24T08:21:00Z",
          type: "Point",
          coordinates: [-83.73, 33.0759],
        },
      ],
    },
    {
      id: "EONET_18183",
      title: "Compartment 23/24 RX Prescribed Fire, Hale, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18183",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/ba4203db-4437-42be-a7ab-ecdb158ae25c",
        },
      ],
      geometries: [
        {
          magnitudeValue: 3122,
          magnitudeUnit: "acres",
          date: "2026-02-24T07:57:00Z",
          type: "Point",
          coordinates: [-87.435335, 32.965332],
        },
      ],
    },
    {
      id: "EONET_18173",
      title: "Savage Highway Wildfire, Pittsburg, Oklahoma",
      description: "6 Miles S from Hartshorne, OK",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18173",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/77b5abd0-1e7a-4f14-8a42-4b4547de99e3",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1405,
          magnitudeUnit: "acres",
          date: "2026-02-23T22:10:00Z",
          type: "Point",
          coordinates: [-95.58, 34.7519444],
        },
      ],
    },
    {
      id: "EONET_18167",
      title: "Boggy Wilderness Wildfire, Houston, Texas",
      description: "9 Miles NE from Alto, TX",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18167",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/9a0c11ab-23d9-4ee7-81c1-af98f8479494",
        },
      ],
      geometries: [
        {
          magnitudeValue: 515,
          magnitudeUnit: "acres",
          date: "2026-02-23T17:35:00Z",
          type: "Point",
          coordinates: [-95.111848, 31.510818],
        },
      ],
    },
    {
      id: "EONET_18085",
      title: "Holmes Chapel RX Prescribed Fire, Winston, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18085",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/7cd64562-f846-4c57-ae33-fc6887dd9515",
        },
      ],
      geometries: [
        {
          magnitudeValue: 794,
          magnitudeUnit: "acres",
          date: "2026-02-23T09:55:00Z",
          type: "Point",
          coordinates: [-87.266682, 34.269135],
        },
      ],
    },
    {
      id: "EONET_18084",
      title: "Brushy Lake RX Prescribed Fire, Winston, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18084",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/323401da-2261-4aa5-80ac-4222b65f4cec",
        },
      ],
      geometries: [
        {
          magnitudeValue: 745,
          magnitudeUnit: "acres",
          date: "2026-02-23T09:53:00Z",
          type: "Point",
          coordinates: [-87.266349, 34.289173],
        },
      ],
    },
    {
      id: "EONET_18070",
      title: "RX PCS Sugar Creek 4 and 5 Prescribed Fire, Scott, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18070",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/294b6ec2-bf95-4f79-ba67-6e0e82f0bb9b",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2481,
          magnitudeUnit: "acres",
          date: "2026-02-23T09:36:00Z",
          type: "Point",
          coordinates: [-93.829095, 34.982759],
        },
      ],
    },
    {
      id: "EONET_18087",
      title: "Compartment 13B RX Prescribed Fire, Bibb, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18087",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/62dc4ca2-921d-43ad-8790-a53a2ebe3e50",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1402,
          magnitudeUnit: "acres",
          date: "2026-02-23T09:13:00Z",
          type: "Point",
          coordinates: [-87.352546, 32.98844],
        },
      ],
    },
    {
      id: "EONET_18188",
      title: "Compartment 01/02/03 RX Prescribed Fire, Tuscaloosa, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18188",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/4d08977c-b9ad-491a-9696-1d22a71202b4",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2300,
          magnitudeUnit: "acres",
          date: "2026-02-23T09:12:00Z",
          type: "Point",
          coordinates: [-87.451253, 33.017849],
        },
      ],
    },
    {
      id: "EONET_18081",
      title: "RX Little Fir 7 Prescribed Fire, Montgomery, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18081",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/d24c6718-b2b6-4a46-a938-5ddf397ce929",
        },
      ],
      geometries: [
        {
          magnitudeValue: 747,
          magnitudeUnit: "acres",
          date: "2026-02-23T08:31:00Z",
          type: "Point",
          coordinates: [-93.530278, 34.571389],
        },
      ],
    },
    {
      id: "EONET_18078",
      title:
        "RX Vanderslice Unit 1 2 3 4 Prescribed Fire, Montgomery, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18078",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/817c2582-9bf3-4e37-a83f-8aea800eea62",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2936,
          magnitudeUnit: "acres",
          date: "2026-02-23T08:19:00Z",
          type: "Point",
          coordinates: [-93.47575, 34.652972],
        },
      ],
    },
    {
      id: "EONET_18076",
      title: "RX Posey Hollow Prescribed Fire, Polk, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18076",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/40a11ba3-45b7-402d-9ed2-28d58ea7e2b7",
        },
      ],
      geometries: [
        {
          magnitudeValue: 693,
          magnitudeUnit: "acres",
          date: "2026-02-23T08:12:00Z",
          type: "Point",
          coordinates: [-93.965833, 34.660556],
        },
      ],
    },
    {
      id: "EONET_18083",
      title: "RX South Fouche Cove Unit 2 Prescribed Fire, Perry, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18083",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/f5337398-7441-461b-b01f-92c8aeaf7f6d",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1682,
          magnitudeUnit: "acres",
          date: "2026-02-23T08:07:00Z",
          type: "Point",
          coordinates: [-93.103583, 34.924972],
        },
      ],
    },
    {
      id: "EONET_18074",
      title: "RX North Blue Prescribed Fire, Le Flore, Oklahoma",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18074",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/709898e9-ca19-42d8-8885-9977a7d49496",
        },
      ],
      geometries: [
        {
          magnitudeValue: 3099,
          magnitudeUnit: "acres",
          date: "2026-02-23T08:06:00Z",
          type: "Point",
          coordinates: [-94.846833, 34.841983],
        },
      ],
    },
    {
      id: "EONET_18069",
      title: "National Wildfire, Collier, Florida",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18069",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/c765308b-9a9c-49ec-ab26-4f14e998957c",
        },
      ],
      geometries: [
        {
          magnitudeValue: 10252,
          magnitudeUnit: "acres",
          date: "2026-02-23T07:14:00Z",
          type: "Point",
          coordinates: [-81.336917, 26.11905],
        },
      ],
    },
    {
      id: "EONET_18075",
      title: "Hwy. 301 Wildfire, Charlton, Georgia",
      description: "1 Miles N from Folkston, GA",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18075",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/fc20447d-3da9-4d3c-948a-f9092d220365",
        },
      ],
      geometries: [
        {
          magnitudeValue: 697,
          magnitudeUnit: "acres",
          date: "2026-02-22T20:32:00Z",
          type: "Point",
          coordinates: [-82.0136111, 30.8805556],
        },
      ],
    },
    {
      id: "EONET_18152",
      title: "Pine Hollow RX Prescribed Fire, Barry, Missouri",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18152",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/7c8acbf8-0ea7-4e30-ae2c-7a3250827401",
        },
      ],
      geometries: [
        {
          magnitudeValue: 4052,
          magnitudeUnit: "acres",
          date: "2026-02-22T18:12:00Z",
          type: "Point",
          coordinates: [-93.827667, 36.545667],
        },
      ],
    },
    {
      id: "EONET_18072",
      title: "Range 6 Wildfire, Perry, Mississippi",
      description: "5 Miles N from Janice, MS",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18072",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/352e8c17-a003-458a-89fa-2e5b8fd7693e",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2160,
          magnitudeUnit: "acres",
          date: "2026-02-22T15:35:00Z",
          type: "Point",
          coordinates: [-89.061656, 31.090807],
        },
      ],
    },
    {
      id: "EONET_18101",
      title: "Rx Newton 1414 Prescribed Fire, Newton, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18101",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/27cb9c62-6852-4265-ab9d-963097eb36d0",
        },
      ],
      geometries: [
        {
          magnitudeValue: 561,
          magnitudeUnit: "acres",
          date: "2026-02-22T10:29:00Z",
          type: "Point",
          coordinates: [-93.7729, 31.121],
        },
      ],
    },
    {
      id: "EONET_18089",
      title: "RX OK-SLR F&amp;G Prescribed Fire, Alfalfa, Oklahoma",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18089",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/89929a35-e34b-446a-be09-195169278f13",
        },
      ],
      geometries: [
        {
          magnitudeValue: 528,
          magnitudeUnit: "acres",
          date: "2026-02-22T09:57:00Z",
          type: "Point",
          coordinates: [-98.176574, 36.772965],
        },
      ],
    },
    {
      id: "EONET_18088",
      title: "RX PCS Johnson Creek Prescribed Fire, Scott, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18088",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/87d100d0-186d-438c-8f5e-684c5a41d6a7",
        },
      ],
      geometries: [
        {
          magnitudeValue: 3344,
          magnitudeUnit: "acres",
          date: "2026-02-22T09:33:00Z",
          type: "Point",
          coordinates: [-94.168021, 34.700015],
        },
      ],
    },
    {
      id: "EONET_18091",
      title: "RX Birmingham Prescribed Fire, Baxter, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18091",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/d17f5f89-4768-43af-a40d-6c9bc295ba49",
        },
      ],
      geometries: [
        {
          magnitudeValue: 3961,
          magnitudeUnit: "acres",
          date: "2026-02-22T09:17:00Z",
          type: "Point",
          coordinates: [-92.37075, 36.08075],
        },
      ],
    },
    {
      id: "EONET_18090",
      title: "Wolf Creek RX Prescribed Fire, Alexander, Illinois",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18090",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/c005bc91-5d3f-4b31-8cb4-3cd6c0bc9f17",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1520,
          magnitudeUnit: "acres",
          date: "2026-02-22T09:06:00Z",
          type: "Point",
          coordinates: [-89.350101, 37.204816],
        },
      ],
    },
    {
      id: "EONET_18094",
      title: "RX Avant 3 and 7 Prescribed Fire, Garland, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18094",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/3133d8c9-fb3c-4c62-8d69-55b03f86fd16",
        },
      ],
      geometries: [
        {
          magnitudeValue: 657,
          magnitudeUnit: "acres",
          date: "2026-02-22T08:24:00Z",
          type: "Point",
          coordinates: [-93.342783, 34.630167],
        },
      ],
    },
    {
      id: "EONET_18092",
      title: "ROCKY (49) Wildfire, Osceola, Florida",
      description: "10 Miles E from KISSIMEE, FL",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18092",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/800f7317-4bd0-4c72-b072-7d2da3ede384",
        },
      ],
      geometries: [
        {
          magnitudeValue: 750,
          magnitudeUnit: "acres",
          date: "2026-02-21T23:40:00Z",
          type: "Point",
          coordinates: [-81.1619444, 28.0908333],
        },
      ],
    },
    {
      id: "EONET_18103",
      title: "Greene - Hwy 57 Wildfire, Greene, Mississippi",
      description: "11 Miles NE from Leakesville, MS",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18103",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/83be8be6-3995-424c-89f2-63db0ea4df5d",
        },
      ],
      geometries: [
        {
          magnitudeValue: 555,
          magnitudeUnit: "acres",
          date: "2026-02-21T21:22:00Z",
          type: "Point",
          coordinates: [-88.4905556, 31.2977778],
        },
      ],
    },
    {
      id: "EONET_18104",
      title: "RX DFR LEDOUX WEST Prescribed Fire, Okmulgee, Oklahoma",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18104",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/c15a92be-b165-46ea-a1d8-d734e27e79ed",
        },
      ],
      geometries: [
        {
          magnitudeValue: 585,
          magnitudeUnit: "acres",
          date: "2026-02-21T09:45:00Z",
          type: "Point",
          coordinates: [-96.001897, 35.584754],
        },
      ],
    },
    {
      id: "EONET_18107",
      title: "ANF Bannister C-11 RX Prescribed Fire, San Augustine, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18107",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/4da2f7ff-0fc6-48db-aba3-bf57c9ee22f7",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1179,
          magnitudeUnit: "acres",
          date: "2026-02-21T09:23:00Z",
          type: "Point",
          coordinates: [-94.2402, 31.388283],
        },
      ],
    },
    {
      id: "EONET_18098",
      title: "Big Barren Smith RX Prescribed Fire, Carter, Missouri",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18098",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/7b7de21f-3943-4e9b-aaa3-9218c4d99828",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1259,
          magnitudeUnit: "acres",
          date: "2026-02-21T09:19:00Z",
          type: "Point",
          coordinates: [-91.204848, 36.883271],
        },
      ],
    },
    {
      id: "EONET_18102",
      title: "DCNF C 48/49/50 RX Prescribed Fire, Houston, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18102",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/937c9f1c-e655-4dcd-8cf7-a72e695fc053",
        },
      ],
      geometries: [
        {
          magnitudeValue: 3061,
          magnitudeUnit: "acres",
          date: "2026-02-21T09:18:00Z",
          type: "Point",
          coordinates: [-95.09872, 31.378585],
        },
      ],
    },
    {
      id: "EONET_18106",
      title:
        "RX No Mans Land North and South Prescribed Fire, Montgomery, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18106",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/e1fa0845-811b-492e-861f-6536833885db",
        },
      ],
      geometries: [
        {
          magnitudeValue: 8259,
          magnitudeUnit: "acres",
          date: "2026-02-21T08:16:00Z",
          type: "Point",
          coordinates: [-93.864444, 34.424722],
        },
      ],
    },
    {
      id: "EONET_18109",
      title: "RX Avant 2 Prescribed Fire, Garland, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18109",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/443b4363-be0e-4d36-a4a1-2800e49fbb09",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1171,
          magnitudeUnit: "acres",
          date: "2026-02-21T08:03:00Z",
          type: "Point",
          coordinates: [-93.363667, 34.633639],
        },
      ],
    },
    {
      id: "EONET_18108",
      title: "RX South Fouche Cove Unit 3 Prescribed Fire, Perry, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18108",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/e4f95e6b-c87b-4c0e-a153-61d6d008efbf",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1971,
          magnitudeUnit: "acres",
          date: "2026-02-21T07:58:00Z",
          type: "Point",
          coordinates: [-93.100028, 34.933417],
        },
      ],
    },
    {
      id: "EONET_18099",
      title: "Flatwoods RX Prescribed Fire, Washington, Missouri",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18099",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/a2e364f1-f43f-4433-b6bf-fa22bd15b630",
        },
      ],
      geometries: [
        {
          magnitudeValue: 774,
          magnitudeUnit: "acres",
          date: "2026-02-20T16:58:00Z",
          type: "Point",
          coordinates: [-90.949829, 37.928648],
        },
      ],
    },
    {
      id: "EONET_18097",
      title: "Bunker West RX Prescribed Fire, Dent, Missouri",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18097",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/10ef021c-da08-48a1-a945-1b958d8d2db2",
        },
      ],
      geometries: [
        {
          magnitudeValue: 735,
          magnitudeUnit: "acres",
          date: "2026-02-20T16:56:00Z",
          type: "Point",
          coordinates: [-91.239783, 37.441783],
        },
      ],
    },
    {
      id: "EONET_18113",
      title: "RX PCS North White Oak 4 Prescribed Fire, Scott, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18113",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/e845ae9e-ed4d-443c-a10c-70a52c374a98",
        },
      ],
      geometries: [
        {
          magnitudeValue: 811,
          magnitudeUnit: "acres",
          date: "2026-02-20T10:24:00Z",
          type: "Point",
          coordinates: [-93.869617, 35.001844],
        },
      ],
    },
    {
      id: "EONET_18112",
      title: "RX PCS Henry Mountain 1 Prescribed Fire, Scott, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18112",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/c00b0312-fc35-44aa-8756-3ee279db3d37",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1063,
          magnitudeUnit: "acres",
          date: "2026-02-20T10:16:00Z",
          type: "Point",
          coordinates: [-94.231248, 34.82457],
        },
      ],
    },
    {
      id: "EONET_18111",
      title: "RX GREENHAW Prescribed Fire, Newton, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18111",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/04a1790a-c40c-4b4a-a9dd-839d1e6264c5",
        },
      ],
      geometries: [
        {
          magnitudeValue: 669,
          magnitudeUnit: "acres",
          date: "2026-02-20T09:56:00Z",
          type: "Point",
          coordinates: [-93.0302, 35.791717],
        },
      ],
    },
    {
      id: "EONET_18118",
      title: "RX LSF 13 North Prescribed Fire, Montgomery, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18118",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/fa86301d-4e67-4c57-b7de-d812de48be97",
        },
      ],
      geometries: [
        {
          magnitudeValue: 643,
          magnitudeUnit: "acres",
          date: "2026-02-20T09:52:00Z",
          type: "Point",
          coordinates: [-93.547778, 34.521667],
        },
      ],
    },
    {
      id: "EONET_18117",
      title: "RX Huckleberry Flats Prescribed Fire, Logan, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18117",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/e3b3b9bb-11d9-4038-8da2-288e03a1ab49",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1991,
          magnitudeUnit: "acres",
          date: "2026-02-20T09:51:00Z",
          type: "Point",
          coordinates: [-93.7065, 35.169],
        },
      ],
    },
    {
      id: "EONET_18116",
      title: "Pineknot North RX Prescribed Fire, Carter, Missouri",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18116",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/aa33e41f-5367-44b5-901d-e1a70fd0bf13",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2786,
          magnitudeUnit: "acres",
          date: "2026-02-20T09:17:00Z",
          type: "Point",
          coordinates: [-91.1278, 36.9066],
        },
      ],
    },
    {
      id: "EONET_18115",
      title: "RX Cartwright Prescribed Fire, Stone, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18115",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/17294cc8-9601-4f29-b562-ee273484cb7d",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1877,
          magnitudeUnit: "acres",
          date: "2026-02-20T09:15:00Z",
          type: "Point",
          coordinates: [-92.11, 36],
        },
      ],
    },
    {
      id: "EONET_18120",
      title: "RX AVANT 1 Prescribed Fire, Garland, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18120",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/ecb6b0c7-190d-4cee-b085-2026f357dc83",
        },
      ],
      geometries: [
        {
          magnitudeValue: 557,
          magnitudeUnit: "acres",
          date: "2026-02-20T08:39:00Z",
          type: "Point",
          coordinates: [-93.3748, 34.641383],
        },
      ],
    },
    {
      id: "EONET_18110",
      title: "RX Wildhorse Prescribed Fire, Le Flore, Oklahoma",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18110",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/4af1644f-5e70-413a-9b77-26f40026c313",
        },
      ],
      geometries: [
        {
          magnitudeValue: 682,
          magnitudeUnit: "acres",
          date: "2026-02-20T08:34:00Z",
          type: "Point",
          coordinates: [-94.7656, 34.7939],
        },
      ],
    },
    {
      id: "EONET_18119",
      title: "RX Blackfork Bravo Prescribed Fire, Scott, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18119",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/db112951-7dad-4603-a8c7-f95a3880430c",
        },
      ],
      geometries: [
        {
          magnitudeValue: 4328,
          magnitudeUnit: "acres",
          date: "2026-02-20T08:28:00Z",
          type: "Point",
          coordinates: [-94.311944, 34.759167],
        },
      ],
    },
    {
      id: "EONET_18114",
      title: "PIne Hills RX Prescribed Fire, Union, Illinois",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18114",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/251f676b-1bfd-481e-b7df-78de0bc2df05",
        },
      ],
      geometries: [
        {
          magnitudeValue: 597,
          magnitudeUnit: "acres",
          date: "2026-02-20T08:22:00Z",
          type: "Point",
          coordinates: [-89.438, 37.566],
        },
      ],
    },
    {
      id: "EONET_18079",
      title: "Cluster Wildfire, Winn, Louisiana",
      description: "9 Miles SW from Winnfield, LA",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18079",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/4b705555-0d63-4118-b8a6-687447b2a733",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1122,
          magnitudeUnit: "acres",
          date: "2026-02-20T08:16:00Z",
          type: "Point",
          coordinates: [-92.804444, 31.888333],
        },
      ],
    },
    {
      id: "EONET_18019",
      title: "Tropical Cyclone Horacio",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18019",
      closed: null,
      categories: [
        {
          id: "severeStorms",
          title: "Severe Storms",
        },
      ],
      sources: [
        {
          id: "JTWC",
          url: "https://www.metoc.navy.mil/jtwc/products/sh2226.tcw",
        },
      ],
      geometries: [
        {
          magnitudeValue: 35,
          magnitudeUnit: "kts",
          date: "2026-02-20T00:00:00Z",
          type: "Point",
          coordinates: [76, -14.5],
        },
        {
          magnitudeValue: 35,
          magnitudeUnit: "kts",
          date: "2026-02-20T06:00:00Z",
          type: "Point",
          coordinates: [75.8, -14.7],
        },
        {
          magnitudeValue: 45,
          magnitudeUnit: "kts",
          date: "2026-02-20T12:00:00Z",
          type: "Point",
          coordinates: [75.6, -15.4],
        },
        {
          magnitudeValue: 35,
          magnitudeUnit: "kts",
          date: "2026-02-20T18:00:00Z",
          type: "Point",
          coordinates: [75.3, -15.8],
        },
        {
          magnitudeValue: 35,
          magnitudeUnit: "kts",
          date: "2026-02-21T00:00:00Z",
          type: "Point",
          coordinates: [74.7, -16.1],
        },
        {
          magnitudeValue: 35,
          magnitudeUnit: "kts",
          date: "2026-02-21T06:00:00Z",
          type: "Point",
          coordinates: [73.4, -16.6],
        },
        {
          magnitudeValue: 40,
          magnitudeUnit: "kts",
          date: "2026-02-21T12:00:00Z",
          type: "Point",
          coordinates: [72.9, -16.7],
        },
        {
          magnitudeValue: 45,
          magnitudeUnit: "kts",
          date: "2026-02-21T18:00:00Z",
          type: "Point",
          coordinates: [71.8, -16.9],
        },
        {
          magnitudeValue: 45,
          magnitudeUnit: "kts",
          date: "2026-02-22T00:00:00Z",
          type: "Point",
          coordinates: [70.9, -16.8],
        },
        {
          magnitudeValue: 45,
          magnitudeUnit: "kts",
          date: "2026-02-22T06:00:00Z",
          type: "Point",
          coordinates: [69.9, -17.2],
        },
        {
          magnitudeValue: 50,
          magnitudeUnit: "kts",
          date: "2026-02-22T12:00:00Z",
          type: "Point",
          coordinates: [69, -17.4],
        },
        {
          magnitudeValue: 55,
          magnitudeUnit: "kts",
          date: "2026-02-22T18:00:00Z",
          type: "Point",
          coordinates: [68.2, -17.8],
        },
        {
          magnitudeValue: 70,
          magnitudeUnit: "kts",
          date: "2026-02-23T00:00:00Z",
          type: "Point",
          coordinates: [67.3, -18.3],
        },
        {
          magnitudeValue: 95,
          magnitudeUnit: "kts",
          date: "2026-02-23T06:00:00Z",
          type: "Point",
          coordinates: [66.5, -19],
        },
        {
          magnitudeValue: 115,
          magnitudeUnit: "kts",
          date: "2026-02-23T12:00:00Z",
          type: "Point",
          coordinates: [65.7, -19.8],
        },
        {
          magnitudeValue: 140,
          magnitudeUnit: "kts",
          date: "2026-02-23T18:00:00Z",
          type: "Point",
          coordinates: [65.1, -20.7],
        },
        {
          magnitudeValue: 130,
          magnitudeUnit: "kts",
          date: "2026-02-24T00:00:00Z",
          type: "Point",
          coordinates: [64.6, -21.5],
        },
        {
          magnitudeValue: 120,
          magnitudeUnit: "kts",
          date: "2026-02-24T06:00:00Z",
          type: "Point",
          coordinates: [64.3, -22.5],
        },
        {
          magnitudeValue: 110,
          magnitudeUnit: "kts",
          date: "2026-02-24T12:00:00Z",
          type: "Point",
          coordinates: [64.4, -23.7],
        },
        {
          magnitudeValue: 95,
          magnitudeUnit: "kts",
          date: "2026-02-24T18:00:00Z",
          type: "Point",
          coordinates: [64.9, -24.9],
        },
        {
          magnitudeValue: 80,
          magnitudeUnit: "kts",
          date: "2026-02-25T00:00:00Z",
          type: "Point",
          coordinates: [65.6, -26.4],
        },
        {
          magnitudeValue: 70,
          magnitudeUnit: "kts",
          date: "2026-02-25T06:00:00Z",
          type: "Point",
          coordinates: [66.3, -27.8],
        },
        {
          magnitudeValue: 75,
          magnitudeUnit: "kts",
          date: "2026-02-25T12:00:00Z",
          type: "Point",
          coordinates: [66.9, -29.3],
        },
        {
          magnitudeValue: 65,
          magnitudeUnit: "kts",
          date: "2026-02-25T18:00:00Z",
          type: "Point",
          coordinates: [67.8, -30.6],
        },
        {
          magnitudeValue: 60,
          magnitudeUnit: "kts",
          date: "2026-02-26T00:00:00Z",
          type: "Point",
          coordinates: [68.5, -31.4],
        },
        {
          magnitudeValue: 60,
          magnitudeUnit: "kts",
          date: "2026-02-26T06:00:00Z",
          type: "Point",
          coordinates: [69.2, -31.8],
        },
        {
          magnitudeValue: 55,
          magnitudeUnit: "kts",
          date: "2026-02-26T12:00:00Z",
          type: "Point",
          coordinates: [69.5, -31.8],
        },
        {
          magnitudeValue: 45,
          magnitudeUnit: "kts",
          date: "2026-02-26T18:00:00Z",
          type: "Point",
          coordinates: [69.4, -31.9],
        },
      ],
    },
    {
      id: "EONET_18073",
      title: "Poor Farm Wildfire, Pittsburg, Oklahoma",
      description: "7 Miles SE from Hartshorne, OK",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18073",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/192a4d38-ef87-42e7-8932-f310751fd422",
        },
      ],
      geometries: [
        {
          magnitudeValue: 9565,
          magnitudeUnit: "acres",
          date: "2026-02-19T19:56:00Z",
          type: "Point",
          coordinates: [-95.5269444, 34.7480556],
        },
      ],
    },
    {
      id: "EONET_18071",
      title: "Tiger Tank Wildfire, Perry, Mississippi",
      description: "4 Miles NE from Brooklyn, MS",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18071",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/612fb7dd-d680-41b1-bde2-ad2128c7bc8c",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1800,
          magnitudeUnit: "acres",
          date: "2026-02-19T18:40:00Z",
          type: "Point",
          coordinates: [-89.140899, 31.09401],
        },
      ],
    },
    {
      id: "EONET_18077",
      title: "Andrew Lane Wildfire, Seward, Kansas",
      description: "12 Miles NE from Liberal, KS",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18077",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/000df40c-307f-4973-9171-bb269168b9f3",
        },
      ],
      geometries: [
        {
          magnitudeValue: 3600,
          magnitudeUnit: "acres",
          date: "2026-02-19T18:20:00Z",
          type: "Point",
          coordinates: [-100.74897, 37.133335],
        },
      ],
    },
    {
      id: "EONET_18082",
      title: "Slab RX Prescribed Fire, Texas, Missouri",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18082",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/ddc74ac6-6741-45b0-931b-32238cb2a2f9",
        },
      ],
      geometries: [
        {
          magnitudeValue: 659,
          magnitudeUnit: "acres",
          date: "2026-02-19T16:14:00Z",
          type: "Point",
          coordinates: [-92.005, 37.551667],
        },
      ],
    },
    {
      id: "EONET_18100",
      title: "Morning Wildfire, Beaver, Oklahoma",
      description: "9 Miles NW from Balko, OK",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18100",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/90ae2fc9-16a5-4f91-a67a-57a434d1ab86",
        },
      ],
      geometries: [
        {
          magnitudeValue: 820,
          magnitudeUnit: "acres",
          date: "2026-02-19T11:27:00Z",
          type: "Point",
          coordinates: [-100.8355556, 36.6975],
        },
      ],
    },
    {
      id: "EONET_18123",
      title: "RX PCS Shamshire 1 Prescribed Fire, Scott, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18123",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/d9f62dfe-0307-4358-a82c-46f582742310",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1209,
          magnitudeUnit: "acres",
          date: "2026-02-19T11:06:00Z",
          type: "Point",
          coordinates: [-94.151752, 34.747884],
        },
      ],
    },
    {
      id: "EONET_18124",
      title: "DCNF C-1 East RX Prescribed Fire, Houston, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18124",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/a1a61a16-454f-40b5-b940-e69918ab7d9c",
        },
      ],
      geometries: [
        {
          magnitudeValue: 760,
          magnitudeUnit: "acres",
          date: "2026-02-19T09:53:00Z",
          type: "Point",
          coordinates: [-95.342861, 31.47275],
        },
      ],
    },
    {
      id: "EONET_17974",
      title: "SHNF C-92 RX Prescribed Fire, San Jacinto, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17974",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/6e87a9f2-401a-42fd-b315-5faa1da369e2",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1705,
          magnitudeUnit: "acres",
          date: "2026-02-19T09:08:00Z",
          type: "Point",
          coordinates: [-95.130367, 30.5323],
        },
      ],
    },
    {
      id: "EONET_18093",
      title: "RX Little Fir 12 Prescribed Fire, Montgomery, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18093",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/c24bfd5b-38ac-4310-aad0-390a8cabeb94",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1779,
          magnitudeUnit: "acres",
          date: "2026-02-19T08:36:00Z",
          type: "Point",
          coordinates: [-93.491944, 34.611111],
        },
      ],
    },
    {
      id: "EONET_18121",
      title: "RX Big Branch Prescribed Fire, Montgomery, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18121",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/0cf24b38-1454-456a-a8c3-1f3f07a29246",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1130,
          magnitudeUnit: "acres",
          date: "2026-02-19T08:28:00Z",
          type: "Point",
          coordinates: [-93.573611, 34.627778],
        },
      ],
    },
    {
      id: "EONET_18086",
      title: "Drowning Creek Wildfire, Delaware, Oklahoma",
      description: "2 Miles NW from Jay, OK",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18086",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/2a0edaf7-cadc-469f-93b9-fa353513a0ca",
        },
      ],
      geometries: [
        {
          magnitudeValue: 536,
          magnitudeUnit: "acres",
          date: "2026-02-18T21:52:00Z",
          type: "Point",
          coordinates: [-94.8433333, 36.4488889],
        },
      ],
    },
    {
      id: "EONET_17985",
      title: "Miller Creek 08 RX Prescribed Fire, Escambia, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17985",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/c244f3f6-78fb-4213-a5bf-56020c3a97a3",
        },
      ],
      geometries: [
        {
          magnitudeValue: 795,
          magnitudeUnit: "acres",
          date: "2026-02-18T18:07:00Z",
          type: "Point",
          coordinates: [-86.742073, 31.075666],
        },
      ],
    },
    {
      id: "EONET_17983",
      title: "Compartment 126 RX Prescribed Fire, Jones, Georgia",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17983",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/2dea5f59-b1bb-4bba-ab6c-0d4889914b4c",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1071,
          magnitudeUnit: "acres",
          date: "2026-02-18T15:27:00Z",
          type: "Point",
          coordinates: [-83.530183, 33.1503],
        },
      ],
    },
    {
      id: "EONET_17997",
      title: "County Road 89 Wildfire, Weld, Colorado",
      description: "9 Miles SE from Roggen, CO",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17997",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/0c2555ce-ccde-4603-92af-dd59574119a1",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1089,
          magnitudeUnit: "acres",
          date: "2026-02-18T14:23:00Z",
          type: "Point",
          coordinates: [-104.22716, 40.08107],
        },
      ],
    },
    {
      id: "EONET_17981",
      title: "EAST TOWER Wildfire, Osage, Oklahoma",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17981",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/c2c0766d-c924-405c-a08b-81a80784ea4d",
        },
      ],
      geometries: [
        {
          magnitudeValue: 665,
          magnitudeUnit: "acres",
          date: "2026-02-18T13:03:00Z",
          type: "Point",
          coordinates: [-96.135252, 36.770772],
        },
      ],
    },
    {
      id: "EONET_17993",
      title: "RX WILEY Prescribed Fire, Conway, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17993",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/8de159b0-aae3-492e-8fe7-38758e4a79b5",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1208,
          magnitudeUnit: "acres",
          date: "2026-02-18T10:21:00Z",
          type: "Point",
          coordinates: [-92.5122, 35.27],
        },
      ],
    },
    {
      id: "EONET_17975",
      title: "DCNF C-1 RX Prescribed Fire, Houston, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17975",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/23c6ae42-65ff-4e04-8990-8b7c595c0faa",
        },
      ],
      geometries: [
        {
          magnitudeValue: 629,
          magnitudeUnit: "acres",
          date: "2026-02-18T10:12:00Z",
          type: "Point",
          coordinates: [-95.342861, 31.47275],
        },
      ],
    },
    {
      id: "EONET_17992",
      title: "DeSoto BB 8359 C610 RX Prescribed Fire, Stone, Mississippi",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17992",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/ec08f100-9fce-4fb7-b92a-df831d397f75",
        },
      ],
      geometries: [
        {
          magnitudeValue: 965,
          magnitudeUnit: "acres",
          date: "2026-02-18T10:04:00Z",
          type: "Point",
          coordinates: [-89.231267, 30.68835],
        },
      ],
    },
    {
      id: "EONET_17979",
      title: "ANF Monterey C-53 RX Prescribed Fire, Angelina, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17979",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/a9a0f80e-6afd-4f5f-b79e-1e9fd60ece85",
        },
      ],
      geometries: [
        {
          magnitudeValue: 976,
          magnitudeUnit: "acres",
          date: "2026-02-18T09:42:00Z",
          type: "Point",
          coordinates: [-94.405467, 31.20405],
        },
      ],
    },
    {
      id: "EONET_17999",
      title: "Rx Archer 1380 Prescribed Fire, Archer, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17999",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/b9e2e756-d7a0-40f0-b56f-f4991cdc170c",
        },
      ],
      geometries: [
        {
          magnitudeValue: 676,
          magnitudeUnit: "acres",
          date: "2026-02-18T09:39:00Z",
          type: "Point",
          coordinates: [-98.526914, 33.44498],
        },
      ],
    },
    {
      id: "EONET_17976",
      title:
        "SNF Mclemore Hills RX 106/107/108/109 Prescribed Fire, Sabine, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17976",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/eb1a7767-9182-4a59-b2b7-89873efdd037",
        },
      ],
      geometries: [
        {
          magnitudeValue: 668,
          magnitudeUnit: "acres",
          date: "2026-02-18T09:34:00Z",
          type: "Point",
          coordinates: [-93.761467, 31.259533],
        },
      ],
    },
    {
      id: "EONET_17990",
      title: "Big Muddy RX Prescribed Fire, Jackson, Illinois",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17990",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/9fe044b2-ff65-4216-b182-bbf3048e079a",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2050,
          magnitudeUnit: "acres",
          date: "2026-02-18T09:30:00Z",
          type: "Point",
          coordinates: [-89.4351, 37.6449],
        },
      ],
    },
    {
      id: "EONET_17996",
      title: "County Rd 169 Wildfire, Elbert, Colorado",
      description: "10 Miles SW from Limon, CO",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17996",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/84284851-f0f8-4253-b5bc-da7771e0150d",
        },
      ],
      geometries: [
        {
          magnitudeValue: 5586,
          magnitudeUnit: "acres",
          date: "2026-02-18T09:18:00Z",
          type: "Point",
          coordinates: [-103.869, 39.1212],
        },
      ],
    },
    {
      id: "EONET_18184",
      title: "Pete White RX Prescribed Fire, Clay, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18184",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/deca7ae0-1031-4018-9a84-792cbc95119d",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1277,
          magnitudeUnit: "acres",
          date: "2026-02-18T09:18:00Z",
          type: "Point",
          coordinates: [-86.071944, 33.245],
        },
      ],
    },
    {
      id: "EONET_17995",
      title: "RX KIS BU 55 Prescribed Fire, Natchitoches, Louisiana",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17995",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/908782ea-da3b-46eb-807f-8fca6e1d82bf",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1055,
          magnitudeUnit: "acres",
          date: "2026-02-18T09:16:00Z",
          type: "Point",
          coordinates: [-93.136617, 31.430717],
        },
      ],
    },
    {
      id: "EONET_17994",
      title: "RX CAT BU 63-64 Prescribed Fire, Grant, Louisiana",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17994",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/41203ff0-fce5-491f-b4c2-97ffce46687c",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1389,
          magnitudeUnit: "acres",
          date: "2026-02-18T09:15:00Z",
          type: "Point",
          coordinates: [-92.582292, 31.548951],
        },
      ],
    },
    {
      id: "EONET_17977",
      title: "SHNF C-1/2/3/4 RX Prescribed Fire, Walker, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17977",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/1c728601-d49c-400c-8ac0-5fd72fe84d58",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2860,
          magnitudeUnit: "acres",
          date: "2026-02-18T09:00:00Z",
          type: "Point",
          coordinates: [-95.7345, 30.591333],
        },
      ],
    },
    {
      id: "EONET_18096",
      title: "Carman Springs RX S2 Prescribed Fire, Howell, Missouri",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18096",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/3f5e914e-25db-4232-b87f-a71806823634",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1322,
          magnitudeUnit: "acres",
          date: "2026-02-18T08:58:00Z",
          type: "Point",
          coordinates: [-92.057, 36.9085],
        },
      ],
    },
    {
      id: "EONET_17991",
      title: "RX CALV BU 121 Prescribed Fire, Vernon, Louisiana",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17991",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/50e08622-8bba-4b31-8f83-54fcad0a640b",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1565,
          magnitudeUnit: "acres",
          date: "2026-02-18T08:52:00Z",
          type: "Point",
          coordinates: [-93.057167, 31.010417],
        },
      ],
    },
    {
      id: "EONET_17998",
      title: "Rock Pile RX Prescribed Fire, Howell, Missouri",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17998",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/f2dfc2de-a148-49db-bd7d-10b0ced141e3",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2630,
          magnitudeUnit: "acres",
          date: "2026-02-18T08:41:00Z",
          type: "Point",
          coordinates: [-92.026333, 36.904333],
        },
      ],
    },
    {
      id: "EONET_18122",
      title:
        "IDNR - Siloam Springs State Park RX Prescribed Fire, Adams, Illinois",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18122",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/5b7a6bc3-9360-44ac-80da-a5c743bbced1",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1300,
          magnitudeUnit: "acres",
          date: "2026-02-18T08:36:00Z",
          type: "Point",
          coordinates: [-90.9399, 39.8935],
        },
      ],
    },
    {
      id: "EONET_18001",
      title: "Compartment 158 RX Prescribed Fire, Putnam, Georgia",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18001",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/ff260155-5376-4ecf-9691-a75c5a2e664f",
        },
      ],
      geometries: [
        {
          magnitudeValue: 773,
          magnitudeUnit: "acres",
          date: "2026-02-18T08:05:00Z",
          type: "Point",
          coordinates: [-83.474, 33.333],
        },
      ],
    },
    {
      id: "EONET_18000",
      title: "C-225 LC RX Prescribed Fire, McCormick, South Carolina",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18000",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/c73f45d9-032b-422c-9414-1c7e736df84d",
        },
      ],
      geometries: [
        {
          magnitudeValue: 567,
          magnitudeUnit: "acres",
          date: "2026-02-18T07:26:00Z",
          type: "Point",
          coordinates: [-82.351211, 34.021889],
        },
      ],
    },
    {
      id: "EONET_17988",
      title: "Stevens Wildfire, Texas, Oklahoma",
      description: "7 Miles NW from Hooker, OK",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17988",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/4f17206c-8886-405c-bcee-513ebb49eb34",
        },
      ],
      geometries: [
        {
          magnitudeValue: 12428,
          magnitudeUnit: "acres",
          date: "2026-02-17T23:27:00Z",
          type: "Point",
          coordinates: [-101.31, 36.9188889],
        },
      ],
    },
    {
      id: "EONET_17978",
      title: "Smith Wildfire, Harding, New Mexico",
      description: "3 Miles NE from Mosquero, NM",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17978",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/6fb05bbc-8b6c-4439-839b-96d5d59915d5",
        },
      ],
      geometries: [
        {
          magnitudeValue: 3797,
          magnitudeUnit: "acres",
          date: "2026-02-17T19:31:00Z",
          type: "Point",
          coordinates: [-103.887294, 35.796667],
        },
      ],
    },
    {
      id: "EONET_17987",
      title: "Side Road Wildfire, Texas, Oklahoma",
      description: "4 Miles SW from Tyrone, OK",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17987",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/ea5ad7ae-44d8-4496-b332-e271bb023df7",
        },
      ],
      geometries: [
        {
          magnitudeValue: 3680,
          magnitudeUnit: "acres",
          date: "2026-02-17T18:56:00Z",
          type: "Point",
          coordinates: [-101.1269444, 36.9219444],
        },
      ],
    },
    {
      id: "EONET_18002",
      title: "LEVY Wildfire, Osceola, Florida",
      description: "5 Miles S from SOUTH PORT, FL",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18002",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/e67cc414-09dc-4069-83ff-8101893455cd",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1300,
          magnitudeUnit: "acres",
          date: "2026-02-17T17:57:00Z",
          type: "Point",
          coordinates: [-81.3416667, 28.0833333],
        },
      ],
    },
    {
      id: "EONET_17986",
      title: "43 Wildfire, Woodward, Oklahoma",
      description: "2 Miles SW from Woodward, OK",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17986",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/00841f4d-71dc-400b-b237-a8c71d47d040",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1680,
          magnitudeUnit: "acres",
          date: "2026-02-17T17:21:00Z",
          type: "Point",
          coordinates: [-99.4369444, 36.4219444],
        },
      ],
    },
    {
      id: "EONET_17980",
      title: "Lavender Wildfire, Oldham, Texas",
      description: "15 Miles N from Vega, TX",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17980",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/bf435d89-5f9c-49a1-8996-1e55684f1d3e",
        },
      ],
      geometries: [
        {
          magnitudeValue: 12000,
          magnitudeUnit: "acres",
          date: "2026-02-17T17:18:00Z",
          type: "Point",
          coordinates: [-102.2734346, 35.4217811],
        },
      ],
    },
    {
      id: "EONET_18004",
      title: "Well Woman Comp 21 &amp; 31 RX Prescribed Fire, Winston, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18004",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/4f8c6f46-aafa-4f55-9ac5-feba459b4541",
        },
      ],
      geometries: [
        {
          magnitudeValue: 684,
          magnitudeUnit: "acres",
          date: "2026-02-17T17:07:00Z",
          type: "Point",
          coordinates: [-87.266682, 34.269135],
        },
      ],
    },
    {
      id: "EONET_17982",
      title: "8 Ball Wildfire, Armstrong, Texas",
      description: "10 Miles W from Howardwick, TX",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17982",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/dcadbc4c-b0dc-4053-be0b-27d02cbec0a7",
        },
      ],
      geometries: [
        {
          magnitudeValue: 13000,
          magnitudeUnit: "acres",
          date: "2026-02-17T16:46:00Z",
          type: "Point",
          coordinates: [-101.1061111, 35.0425],
        },
      ],
    },
    {
      id: "EONET_17989",
      title: "Ranger Road Wildfire, Beaver, Oklahoma",
      description: "1 Miles SE from Beaver, OK",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17989",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/22417eb2-8828-46a3-9d59-ccdb3bc07b51",
        },
      ],
      geometries: [
        {
          magnitudeValue: 283283,
          magnitudeUnit: "acres",
          date: "2026-02-17T13:40:00Z",
          type: "Point",
          coordinates: [-100.5038889, 36.8108333],
        },
      ],
    },
    {
      id: "EONET_18008",
      title: "RX Kleberg 1375 Prescribed Fire, Kleberg, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18008",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/ac36c1c5-0455-4097-99e4-b20b6f0c28d5",
        },
      ],
      geometries: [
        {
          magnitudeValue: 904,
          magnitudeUnit: "acres",
          date: "2026-02-17T12:43:00Z",
          type: "Point",
          coordinates: [-97.60233308, 27.34778549],
        },
      ],
    },
    {
      id: "EONET_18003",
      title: "DeSoto BB 9370 C506 W RX Prescribed Fire, Jackson, Mississippi",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18003",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/14dd954c-9470-44f7-bdb1-e0a18b975126",
        },
      ],
      geometries: [
        {
          magnitudeValue: 805,
          magnitudeUnit: "acres",
          date: "2026-02-17T10:18:00Z",
          type: "Point",
          coordinates: [-88.86195, 30.698133],
        },
      ],
    },
    {
      id: "EONET_17984",
      title: "Miller Creek 06/08 RX Prescribed Fire, Escambia, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17984",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/c7718f41-ce42-4836-b377-8c419bd25feb",
        },
      ],
      geometries: [
        {
          magnitudeValue: 795,
          magnitudeUnit: "acres",
          date: "2026-02-17T09:58:00Z",
          type: "Point",
          coordinates: [-86.742073, 31.075666],
        },
      ],
    },
    {
      id: "EONET_18006",
      title: "RX CALE BU 17 Prescribed Fire, Rapides, Louisiana",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18006",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/f394517e-7b46-4de2-bef7-91bdd85dea0f",
        },
      ],
      geometries: [
        {
          magnitudeValue: 993,
          magnitudeUnit: "acres",
          date: "2026-02-17T09:17:00Z",
          type: "Point",
          coordinates: [-92.62855, 31.246967],
        },
      ],
    },
    {
      id: "EONET_18005",
      title: "RX KIS BU 50 Prescribed Fire, Natchitoches, Louisiana",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18005",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/1621ec54-0adf-46b2-9d16-91f415e76b44",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1886,
          magnitudeUnit: "acres",
          date: "2026-02-17T08:53:00Z",
          type: "Point",
          coordinates: [-93.0008, 31.451217],
        },
      ],
    },
    {
      id: "EONET_18007",
      title: "Mann Camp C/D RX Prescribed Fire, Clay, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18007",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/37a8f8dc-119b-4ed0-87da-a37f2dd53f41",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1142,
          magnitudeUnit: "acres",
          date: "2026-02-17T08:20:00Z",
          type: "Point",
          coordinates: [-85.925, 33.390278],
        },
      ],
    },
    {
      id: "EONET_17893",
      title: "Compartment 139 RX Prescribed Fire, Jasper, Georgia",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17893",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/39dadcee-a1e5-4e05-849e-90821d8ef592",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1073,
          magnitudeUnit: "acres",
          date: "2026-02-16T15:50:00Z",
          type: "Point",
          coordinates: [-83.545453, 33.198357],
        },
      ],
    },
    {
      id: "EONET_17894",
      title: "Rx Anderson 1274 Prescribed Fire, Anderson, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17894",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/33bd09b7-06c2-401e-ac34-3a83a9b1acc1",
        },
      ],
      geometries: [
        {
          magnitudeValue: 500,
          magnitudeUnit: "acres",
          date: "2026-02-16T14:35:00Z",
          type: "Point",
          coordinates: [-95.6354, 31.9688],
        },
      ],
    },
    {
      id: "EONET_17895",
      title: "RX Brown 1269 Prescribed Fire, Brown, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17895",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/42b84164-cc25-4faa-8429-88a33ba2f326",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1350,
          magnitudeUnit: "acres",
          date: "2026-02-16T14:18:00Z",
          type: "Point",
          coordinates: [-98.95305556, 31.62638889],
        },
      ],
    },
    {
      id: "EONET_17896",
      title: "Rx Throckmorton 1228 Prescribed Fire, Throckmorton, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17896",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/8e1b67db-a585-49d8-a815-1576af82b54d",
        },
      ],
      geometries: [
        {
          magnitudeValue: 708,
          magnitudeUnit: "acres",
          date: "2026-02-16T14:17:00Z",
          type: "Point",
          coordinates: [-99.10124, 33.21483],
        },
      ],
    },
    {
      id: "EONET_17897",
      title: "RIVER RANCH- Polk (53) Wildfire, Polk, Florida",
      description: "5 Miles E from LAKE WALES, FL",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17897",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/6057797a-212c-437c-830d-94bc50c04890",
        },
      ],
      geometries: [
        {
          magnitudeValue: 800,
          magnitudeUnit: "acres",
          date: "2026-02-15T23:26:00Z",
          type: "Point",
          coordinates: [-81.3183333, 27.7991667],
        },
      ],
    },
    {
      id: "EONET_17898",
      title: "State Road 11 (18) Wildfire, Flagler, Florida",
      description: "7 Miles SW from FLAGLER, FL",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17898",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/6cd400e5-5a63-4528-926e-914116eb7651",
        },
      ],
      geometries: [
        {
          magnitudeValue: 500,
          magnitudeUnit: "acres",
          date: "2026-02-15T23:15:00Z",
          type: "Point",
          coordinates: [-81.3225, 29.405],
        },
      ],
    },
    {
      id: "EONET_18018",
      title: "Hickory-Rush RX Prescribed Fire, Winston, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18018",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/83403e2b-d979-48c5-8f0b-3cae6c449c10",
        },
      ],
      geometries: [
        {
          magnitudeValue: 836,
          magnitudeUnit: "acres",
          date: "2026-02-14T10:37:00Z",
          type: "Point",
          coordinates: [-87.229556, 34.281639],
        },
      ],
    },
    {
      id: "EONET_17901",
      title: "FIRST POINT Wildfire, Okeechobee, Florida",
      description: "1 Miles SE from BUCKHEAD RIDGE, FL",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17901",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/0078e9dc-64ff-4dfa-ae35-7fc9774d1608",
        },
      ],
      geometries: [
        {
          magnitudeValue: 8612,
          magnitudeUnit: "acres",
          date: "2026-02-13T15:07:00Z",
          type: "Point",
          coordinates: [-80.8683333, 27.0969444],
        },
      ],
    },
    {
      id: "EONET_17907",
      title: "Rx San Jacinto 1175 Prescribed Fire, San Jacinto, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17907",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/a0ba1bb7-7609-4b26-a86d-2b58b6b0133a",
        },
      ],
      geometries: [
        {
          magnitudeValue: 776.4,
          magnitudeUnit: "acres",
          date: "2026-02-13T12:15:00Z",
          type: "Point",
          coordinates: [-95.27888889, 30.76638889],
        },
      ],
    },
    {
      id: "EONET_18095",
      title: "North Hollow/Swamp Hollow RX Prescribed Fire, Reynolds, Missouri",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18095",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/614cfa1b-6c11-4505-bb0e-1f619d49f11a",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2390,
          magnitudeUnit: "acres",
          date: "2026-02-13T09:07:00Z",
          type: "Point",
          coordinates: [-91.079, 37.457],
        },
      ],
    },
    {
      id: "EONET_17903",
      title: "Compartment 32/44 RX Prescribed Fire, Bibb, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17903",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/2939ed58-328d-468e-994d-2d9675230662",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1954,
          magnitudeUnit: "acres",
          date: "2026-02-13T08:56:00Z",
          type: "Point",
          coordinates: [-87.397756, 32.946253],
        },
      ],
    },
    {
      id: "EONET_17902",
      title: "Compartment 42 RX Prescribed Fire, Hale, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17902",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/75eaf8fc-f8a8-4be5-8459-6d6ec9df30ec",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1458,
          magnitudeUnit: "acres",
          date: "2026-02-13T08:49:00Z",
          type: "Point",
          coordinates: [-87.433916, 32.920492],
        },
      ],
    },
    {
      id: "EONET_18017",
      title: "Big John RX Prescribed Fire, Talladega, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18017",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/f4722fb1-ff97-4032-a67e-50598fe4e21c",
        },
      ],
      geometries: [
        {
          magnitudeValue: 523,
          magnitudeUnit: "acres",
          date: "2026-02-13T08:33:00Z",
          type: "Point",
          coordinates: [-86.176111, 33.156667],
        },
      ],
    },
    {
      id: "EONET_17904",
      title: "RX Cedar Creek Blackline Prescribed Fire, Johnson, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17904",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/3b4b523f-3e83-4f18-9024-3c69f2d40078",
        },
      ],
      geometries: [
        {
          magnitudeValue: 742,
          magnitudeUnit: "acres",
          date: "2026-02-13T08:24:00Z",
          type: "Point",
          coordinates: [-93.317111, 35.692514],
        },
      ],
    },
    {
      id: "EONET_17900",
      title: "Big Oak A RX Prescribed Fire, Cleburne, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17900",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/c133a8db-03ad-48e2-9ffc-ebdd93c5babc",
        },
      ],
      geometries: [
        {
          magnitudeValue: 945,
          magnitudeUnit: "acres",
          date: "2026-02-13T08:21:00Z",
          type: "Point",
          coordinates: [-85.541667, 33.766667],
        },
      ],
    },
    {
      id: "EONET_17908",
      title: "Indian Creek Wildfire, Adair, Oklahoma",
      description: "1 Miles N from Elohim City, OK",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17908",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/c492f341-098d-47e2-a8f5-7053538f44cd",
        },
      ],
      geometries: [
        {
          magnitudeValue: 798,
          magnitudeUnit: "acres",
          date: "2026-02-12T18:00:00Z",
          type: "Point",
          coordinates: [-94.5127778, 35.6644444],
        },
      ],
    },
    {
      id: "EONET_17899",
      title: "Foster Bridge Wildfire, Liberty, Florida",
      description: "4 Miles S from Estiffanulga, FL",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17899",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/53aa9071-f4d2-46ad-835c-370e30479992",
        },
      ],
      geometries: [
        {
          magnitudeValue: 675,
          magnitudeUnit: "acres",
          date: "2026-02-12T15:10:00Z",
          type: "Point",
          coordinates: [-84.9725, 30.259444],
        },
      ],
    },
    {
      id: "EONET_17841",
      title: "Rx Polk 1121 Prescribed Fire, Polk, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17841",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/46081a4f-7fe0-483b-8c65-76984a0011e9",
        },
      ],
      geometries: [
        {
          magnitudeValue: 500,
          magnitudeUnit: "acres",
          date: "2026-02-12T10:35:00Z",
          type: "Point",
          coordinates: [-95.10661, 30.87547],
        },
      ],
    },
    {
      id: "EONET_17842",
      title: "Rx Polk 1087 Prescribed Fire, Polk, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17842",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/5407cb5b-d2cf-4c19-affd-210cefee267e",
        },
      ],
      geometries: [
        {
          magnitudeValue: 500,
          magnitudeUnit: "acres",
          date: "2026-02-12T10:32:00Z",
          type: "Point",
          coordinates: [-95.04583, 30.8624],
        },
      ],
    },
    {
      id: "EONET_17910",
      title: "Rx North Blue Prescribed Fire, Le Flore, Oklahoma",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17910",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/89d5ccd7-3c62-4f71-85cd-3c06e12fa4b6",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1000,
          magnitudeUnit: "acres",
          date: "2026-02-12T10:17:00Z",
          type: "Point",
          coordinates: [-94.918017, 34.841983],
        },
      ],
    },
    {
      id: "EONET_17844",
      title: "RX Throckmorton 1127 Prescribed Fire, Throckmorton, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17844",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/0d3c9ef0-3065-4336-bc44-8c2e8a566575",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1379,
          magnitudeUnit: "acres",
          date: "2026-02-12T10:07:00Z",
          type: "Point",
          coordinates: [-99.11569854, 33.32525715],
        },
      ],
    },
    {
      id: "EONET_17909",
      title: "RX Merrill Ridge Prescribed Fire, Baxter, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17909",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/72e4702d-1e9f-49e6-afa5-2ef7bd5d001f",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1932,
          magnitudeUnit: "acres",
          date: "2026-02-12T10:00:00Z",
          type: "Point",
          coordinates: [-92.2889, 36.0622],
        },
      ],
    },
    {
      id: "EONET_17911",
      title: "RX BO/MAG Osby 3 Prescribed Fire, Logan, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17911",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/0253550d-f908-4c3a-95fe-39c318d83a25",
        },
      ],
      geometries: [
        {
          magnitudeValue: 518,
          magnitudeUnit: "acres",
          date: "2026-02-12T09:47:00Z",
          type: "Point",
          coordinates: [-93.4994, 35.1746],
        },
      ],
    },
    {
      id: "EONET_17915",
      title: "Comp 11/12 RX Prescribed Fire, Bibb, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17915",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/62a20509-cb04-478b-b663-74f787fd38d2",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2288,
          magnitudeUnit: "acres",
          date: "2026-02-12T09:37:00Z",
          type: "Point",
          coordinates: [-87.312004, 32.985688],
        },
      ],
    },
    {
      id: "EONET_17917",
      title: "Comp 41 RX Prescribed Fire, Hale, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17917",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/9a844918-a376-4f8d-b285-080e64374254",
        },
      ],
      geometries: [
        {
          magnitudeValue: 719,
          magnitudeUnit: "acres",
          date: "2026-02-12T09:37:00Z",
          type: "Point",
          coordinates: [-87.4458, 32.976389],
        },
      ],
    },
    {
      id: "EONET_17914",
      title: "Bunn RX Prescribed Fire, Clay, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17914",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/8570fcaf-fb22-431a-9c1c-970ca29a75ec",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2446,
          magnitudeUnit: "acres",
          date: "2026-02-12T08:50:00Z",
          type: "Point",
          coordinates: [-85.8675, 33.443056],
        },
      ],
    },
    {
      id: "EONET_17846",
      title: "Berryman CCC Blocks B C RX Prescribed Fire, Washington, Missouri",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17846",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/c098a8aa-bac5-4b94-b0c6-4f2386f828b0",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1259,
          magnitudeUnit: "acres",
          date: "2026-02-12T08:41:00Z",
          type: "Point",
          coordinates: [-91.0577, 37.9455],
        },
      ],
    },
    {
      id: "EONET_17916",
      title: "RX Blackfork 21 Prescribed Fire, Scott, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17916",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/f64a023f-a220-4bef-9e5f-398227615b57",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1649,
          magnitudeUnit: "acres",
          date: "2026-02-12T08:26:00Z",
          type: "Point",
          coordinates: [-94.4, 34.742778],
        },
      ],
    },
    {
      id: "EONET_17913",
      title: "RX Black Mountain Prescribed Fire, Franklin, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17913",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/37a9548e-04fc-4e01-a923-781b94cd8716",
        },
      ],
      geometries: [
        {
          magnitudeValue: 564,
          magnitudeUnit: "acres",
          date: "2026-02-12T08:19:00Z",
          type: "Point",
          coordinates: [-93.89, 35.672],
        },
      ],
    },
    {
      id: "EONET_17853",
      title: "640 Wildfire, Polk, Florida",
      description: "5 Miles SW from BARTOW, FL",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17853",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/0d22ddf3-4c36-44f0-a95e-caa01ce378d3",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1216,
          magnitudeUnit: "acres",
          date: "2026-02-11T17:20:00Z",
          type: "Point",
          coordinates: [-81.8788889, 27.8333333],
        },
      ],
    },
    {
      id: "EONET_17850",
      title: "Flat Tire Wildfire, Beaver, Oklahoma",
      description: "18 Miles NW from Beaver, OK",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17850",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/6f8043f9-8533-4870-9f15-d0c10ba6c27f",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1983,
          magnitudeUnit: "acres",
          date: "2026-02-11T16:39:00Z",
          type: "Point",
          coordinates: [-100.8380556, 36.8444444],
        },
      ],
    },
    {
      id: "EONET_17855",
      title: "Rx Polk 1040 Prescribed Fire, Polk, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17855",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/825b224e-e179-44a7-95ea-5729abd842b3",
        },
      ],
      geometries: [
        {
          magnitudeValue: 500,
          magnitudeUnit: "acres",
          date: "2026-02-11T16:24:00Z",
          type: "Point",
          coordinates: [-94.99761, 30.87071],
        },
      ],
    },
    {
      id: "EONET_17851",
      title: "W BOUNDARY RD Wildfire, Hendry, Florida",
      description: "20 Miles SE from IMMOKALEE, FL",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17851",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/8b789518-3f05-4119-89ce-cdfaadfeb99b",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2600,
          magnitudeUnit: "acres",
          date: "2026-02-11T15:23:00Z",
          type: "Point",
          coordinates: [-81.0991667, 26.3227778],
        },
      ],
    },
    {
      id: "EONET_18016",
      title: "500S RX Prescribed Fire, Cleburne, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18016",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/3359da43-cb63-4333-adde-03bcf7bde623",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1230,
          magnitudeUnit: "acres",
          date: "2026-02-11T14:44:00Z",
          type: "Point",
          coordinates: [-85.508333, 33.816667],
        },
      ],
    },
    {
      id: "EONET_17839",
      title: "GRAY Wildfire, McIntosh, Oklahoma",
      description: "5 Miles NE from Hanna, OK",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17839",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/9c186aba-1600-4bcf-8699-4a2aaefffca6",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1087,
          magnitudeUnit: "acres",
          date: "2026-02-11T11:56:00Z",
          type: "Point",
          coordinates: [-95.7925, 35.234444],
        },
      ],
    },
    {
      id: "EONET_17858",
      title: "RX Herrods Creek Hare Mtn Prescribed Fire, Franklin, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17858",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/bf5dfa22-9d03-455b-aa98-acc7eb376e18",
        },
      ],
      geometries: [
        {
          magnitudeValue: 3184,
          magnitudeUnit: "acres",
          date: "2026-02-11T10:06:00Z",
          type: "Point",
          coordinates: [-93.746108, 35.735464],
        },
      ],
    },
    {
      id: "EONET_17843",
      title: "Starkies Return Wildfire, Calcasieu, Louisiana",
      description: "6 Miles NE from Starks, LA",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17843",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/ad4794b7-5dbc-4c3b-9000-0b06ea1c89bf",
        },
      ],
      geometries: [
        {
          magnitudeValue: 528,
          magnitudeUnit: "acres",
          date: "2026-02-11T09:30:00Z",
          type: "Point",
          coordinates: [-93.6321, 30.39688],
        },
      ],
    },
    {
      id: "EONET_17857",
      title: "RX Fozzie 2 East Prescribed Fire, Stone, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17857",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/6057fb96-bf2c-4dab-9218-976339489732",
        },
      ],
      geometries: [
        {
          magnitudeValue: 520,
          magnitudeUnit: "acres",
          date: "2026-02-11T09:26:00Z",
          type: "Point",
          coordinates: [-92.15445, 36.0453],
        },
      ],
    },
    {
      id: "EONET_17852",
      title: "RX Kincannon 2 Prescribed Fire, Van Buren, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17852",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/cedb0154-720f-40ab-ab9f-196e5b45b2bd",
        },
      ],
      geometries: [
        {
          magnitudeValue: 825,
          magnitudeUnit: "acres",
          date: "2026-02-11T09:14:00Z",
          type: "Point",
          coordinates: [-92.783083, 35.498369],
        },
      ],
    },
    {
      id: "EONET_17847",
      title: "Chute Ridge Unit B RX Prescribed Fire, Barry, Missouri",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17847",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/67a6d790-b654-4543-a344-2b2c9d4095e3",
        },
      ],
      geometries: [
        {
          magnitudeValue: 782,
          magnitudeUnit: "acres",
          date: "2026-02-11T09:09:00Z",
          type: "Point",
          coordinates: [-93.794167, 36.565833],
        },
      ],
    },
    {
      id: "EONET_17848",
      title: "Mark Twain RX Prescribed Fire, Taney, Missouri",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17848",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/cbbc700d-28f9-4bc7-a334-efc5abb36e1e",
        },
      ],
      geometries: [
        {
          magnitudeValue: 896,
          magnitudeUnit: "acres",
          date: "2026-02-11T09:03:00Z",
          type: "Point",
          coordinates: [-92.863333, 36.6025],
        },
      ],
    },
    {
      id: "EONET_17854",
      title: "RX Ragtown Prescribed Fire, Franklin, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17854",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/93713110-0a45-4153-b7c7-00ed3042db13",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1354,
          magnitudeUnit: "acres",
          date: "2026-02-11T08:46:00Z",
          type: "Point",
          coordinates: [-93.901, 35.698],
        },
      ],
    },
    {
      id: "EONET_17849",
      title: "Smith Mill Hollow RX Prescribed Fire, Washington, Missouri",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17849",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/745c82b7-056e-4fc7-ad33-9fb60d541efe",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1415,
          magnitudeUnit: "acres",
          date: "2026-02-11T08:09:00Z",
          type: "Point",
          coordinates: [-91.021587, 37.955205],
        },
      ],
    },
    {
      id: "EONET_17856",
      title: "Rattlesnake Fire Wildfire, Pittsburg, Oklahoma",
      description: "18 Miles NE from McAlester, OK",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17856",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/84c91bca-67a2-4db6-aba0-b862ce2a88c7",
        },
      ],
      geometries: [
        {
          magnitudeValue: 879,
          magnitudeUnit: "acres",
          date: "2026-02-10T11:11:00Z",
          type: "Point",
          coordinates: [-95.4386111, 35.1380556],
        },
      ],
    },
    {
      id: "EONET_17892",
      title: "Compartment 136 RX Prescribed Fire, Jones, Georgia",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17892",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/529d9df9-78b3-4d62-b51d-cf2f58412d5e",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1230,
          magnitudeUnit: "acres",
          date: "2026-02-10T10:58:00Z",
          type: "Point",
          coordinates: [-83.502417, 33.17575],
        },
      ],
    },
    {
      id: "EONET_17863",
      title: "Leche Wildfire, San Miguel, New Mexico",
      description: "20 Miles E from Tucumcari, NM",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17863",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/ca24a0ec-dc7b-4297-b260-2cc6cc02f2cc",
        },
      ],
      geometries: [
        {
          magnitudeValue: 3366,
          magnitudeUnit: "acres",
          date: "2026-02-10T10:47:00Z",
          type: "Point",
          coordinates: [-104.02023, 35.27199],
        },
      ],
    },
    {
      id: "EONET_18185",
      title: "Slick Ford RX Prescribed Fire, Winston, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18185",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/aba3344a-4f75-47a0-affe-7ba0531834e0",
        },
      ],
      geometries: [
        {
          magnitudeValue: 647,
          magnitudeUnit: "acres",
          date: "2026-02-10T09:57:00Z",
          type: "Point",
          coordinates: [-87.273667, 34.073833],
        },
      ],
    },
    {
      id: "EONET_17840",
      title: "MONARCH Wildfire, Hughes, Oklahoma",
      description: "6 Miles SW from Lamar, OK",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17840",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/3488d37e-547b-415d-a04a-507b215e4e66",
        },
      ],
      geometries: [
        {
          magnitudeValue: 513,
          magnitudeUnit: "acres",
          date: "2026-02-10T09:49:00Z",
          type: "Point",
          coordinates: [-96.206389, 35.030833],
        },
      ],
    },
    {
      id: "EONET_17862",
      title: "RX Spring Creek 2 Prescribed Fire, Baxter, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17862",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/e8e2b7da-eeac-417e-b184-6fbe9bc1adfd",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1363,
          magnitudeUnit: "acres",
          date: "2026-02-10T09:19:00Z",
          type: "Point",
          coordinates: [-92.403389, 36.052583],
        },
      ],
    },
    {
      id: "EONET_17912",
      title: "Guntertown RX Prescribed Fire, Clay, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17912",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/79c3da13-da9f-4df6-984b-604653fe05d9",
        },
      ],
      geometries: [
        {
          magnitudeValue: 744,
          magnitudeUnit: "acres",
          date: "2026-02-10T09:15:00Z",
          type: "Point",
          coordinates: [-85.935778, 33.361778],
        },
      ],
    },
    {
      id: "EONET_17859",
      title: "Union T Wildfire, Talladega, Alabama",
      description: "20 Miles SW from Talladega, AL",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17859",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/5df49ef0-cb60-4d2d-8f66-6235e0ff7d77",
        },
      ],
      geometries: [
        {
          magnitudeValue: 632,
          magnitudeUnit: "acres",
          date: "2026-02-10T08:49:00Z",
          type: "Point",
          coordinates: [-85.98225, 33.379033],
        },
      ],
    },
    {
      id: "EONET_17860",
      title: "RX KIS BU 32-33 Prescribed Fire, Natchitoches, Louisiana",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17860",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/47766475-2624-4239-82a4-af564259f2ae",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2799,
          magnitudeUnit: "acres",
          date: "2026-02-10T08:22:00Z",
          type: "Point",
          coordinates: [-93.232767, 31.45065],
        },
      ],
    },
    {
      id: "EONET_17861",
      title: "352 Wildfire, Quay, New Mexico",
      description: "15 Miles W from San Jon, NM",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17861",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/25a0501f-4187-40d0-b83f-ab7ef2faba39",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2674,
          magnitudeUnit: "acres",
          date: "2026-02-09T15:52:00Z",
          type: "Point",
          coordinates: [-103.33152, 35.16633],
        },
      ],
    },
    {
      id: "EONET_17775",
      title: "Caney Creek RX Prescribed Fire, Winston, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17775",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/5cc287ad-c8b6-473c-b5fc-7677d560cae0",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1058,
          magnitudeUnit: "acres",
          date: "2026-02-09T09:46:00Z",
          type: "Point",
          coordinates: [-87.4077, 34.2614],
        },
      ],
    },
    {
      id: "EONET_17765",
      title: "RX Seed Orchard Prescribed Fire, Montgomery, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17765",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/aa496164-5cf4-4add-babc-243790b2800e",
        },
      ],
      geometries: [
        {
          magnitudeValue: 691,
          magnitudeUnit: "acres",
          date: "2026-02-09T09:40:00Z",
          type: "Point",
          coordinates: [-93.57, 34.549444],
        },
      ],
    },
    {
      id: "EONET_17776",
      title: "RX HAY TRAP Prescribed Fire, Pittsburg, Oklahoma",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17776",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/fca99290-0365-4efe-a7d1-bc032a2d6741",
        },
      ],
      geometries: [
        {
          magnitudeValue: 565,
          magnitudeUnit: "acres",
          date: "2026-02-09T09:25:00Z",
          type: "Point",
          coordinates: [-95.685, 34.6993],
        },
      ],
    },
    {
      id: "EONET_17771",
      title: "RX CALV BU 109 Prescribed Fire, Vernon, Louisiana",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17771",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/2dfe31b1-aafe-48cb-8077-1c27abc94e0b",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1031,
          magnitudeUnit: "acres",
          date: "2026-02-09T09:10:00Z",
          type: "Point",
          coordinates: [-93.167, 30.995],
        },
      ],
    },
    {
      id: "EONET_17773",
      title: "RX CAT BU 58 Prescribed Fire, Grant, Louisiana",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17773",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/20f52bbd-d4b3-4e58-a797-e711cf5248f2",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2004,
          magnitudeUnit: "acres",
          date: "2026-02-09T08:54:00Z",
          type: "Point",
          coordinates: [-92.465403, 31.598904],
        },
      ],
    },
    {
      id: "EONET_17769",
      title: "SNF C-11/13/14 Boles Field NE RX Prescribed Fire, Shelby, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17769",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/4eb10067-f74a-41f7-b3eb-636ced98327d",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2035,
          magnitudeUnit: "acres",
          date: "2026-02-09T08:53:00Z",
          type: "Point",
          coordinates: [-93.970133, 31.776917],
        },
      ],
    },
    {
      id: "EONET_17777",
      title: "RX East Muddy Prescribed Fire, Montgomery, Arkansas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17777",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/112aae62-9c63-460f-b13e-de64d710ee18",
        },
      ],
      geometries: [
        {
          magnitudeValue: 568,
          magnitudeUnit: "acres",
          date: "2026-02-09T08:30:00Z",
          type: "Point",
          coordinates: [-93.616944, 34.736111],
        },
      ],
    },
    {
      id: "EONET_17783",
      title: "Bienville CPT 12 RX Prescribed Fire, Scott, Mississippi",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17783",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/83642eec-a8a1-413c-86d9-64be539056d0",
        },
      ],
      geometries: [
        {
          magnitudeValue: 763,
          magnitudeUnit: "acres",
          date: "2026-02-08T15:04:00Z",
          type: "Point",
          coordinates: [-89.6126, 32.5053],
        },
      ],
    },
    {
      id: "EONET_17779",
      title: "RX CALV BU 114 Prescribed Fire, Vernon, Louisiana",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17779",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/90070f9f-a23d-4438-8a7e-798121660a31",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1409,
          magnitudeUnit: "acres",
          date: "2026-02-08T08:48:00Z",
          type: "Point",
          coordinates: [-93.118017, 31.00105],
        },
      ],
    },
    {
      id: "EONET_17905",
      title: "Potter Mountain B RX Prescribed Fire, Calhoun, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17905",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/dc00671b-5e36-4ee9-9b42-cc215f663e11",
        },
      ],
      geometries: [
        {
          magnitudeValue: 760,
          magnitudeUnit: "acres",
          date: "2026-02-08T08:39:00Z",
          type: "Point",
          coordinates: [-85.619444, 33.788611],
        },
      ],
    },
    {
      id: "EONET_17780",
      title: "RX CAT BU 31 Prescribed Fire, Grant, Louisiana",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17780",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/64e4dd84-6803-431d-833b-c0453f71752d",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1525,
          magnitudeUnit: "acres",
          date: "2026-02-08T08:32:00Z",
          type: "Point",
          coordinates: [-92.466435, 31.661012],
        },
      ],
    },
    {
      id: "EONET_17782",
      title: "RX KIS BU 40 Prescribed Fire, Natchitoches, Louisiana",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17782",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/1b9233e2-3617-43d7-8a03-b35020f2cfea",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1828,
          magnitudeUnit: "acres",
          date: "2026-02-08T08:18:00Z",
          type: "Point",
          coordinates: [-93.069617, 31.435833],
        },
      ],
    },
    {
      id: "EONET_17781",
      title: "RX WINN BU 57 Prescribed Fire, Winn, Louisiana",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17781",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/755d7353-4180-4519-8ac0-2323c1def271",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1629,
          magnitudeUnit: "acres",
          date: "2026-02-08T08:05:00Z",
          type: "Point",
          coordinates: [-92.796, 31.906283],
        },
      ],
    },
    {
      id: "EONET_17774",
      title: "Mountain Station Fire Wildfire, Latimer, Oklahoma",
      description: "6 Miles SW from Wilburton, OK",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17774",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/c16fc313-e32c-43d1-94b0-a1de52955174",
        },
      ],
      geometries: [
        {
          magnitudeValue: 820,
          magnitudeUnit: "acres",
          date: "2026-02-08T07:24:00Z",
          type: "Point",
          coordinates: [-95.4122222, 34.8591667],
        },
      ],
    },
    {
      id: "EONET_17764",
      title: "Poplar Road Fire Wildfire, Atoka, Oklahoma",
      description: "9 Miles E from Atoka, OK",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17764",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/c42044b9-9c50-4d18-ada0-d7c08616423c",
        },
      ],
      geometries: [
        {
          magnitudeValue: 873,
          magnitudeUnit: "acres",
          date: "2026-02-07T21:39:00Z",
          type: "Point",
          coordinates: [-95.9836111, 34.3811111],
        },
      ],
    },
    {
      id: "EONET_17763",
      title: "BUGGY FIRE- Broward (06) Wildfire, Broward, Florida",
      description: "37 Miles W from FORT LAUDERDALE, FL",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17763",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/b9da8106-2b51-4aaa-99ec-605d5ff17607",
        },
      ],
      geometries: [
        {
          magnitudeValue: 4267,
          magnitudeUnit: "acres",
          date: "2026-02-07T21:01:00Z",
          type: "Point",
          coordinates: [-80.7569444, 26.3225],
        },
      ],
    },
    {
      id: "EONET_17784",
      title: "RX Kimble 0902 Prescribed Fire, Kimble, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17784",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/524533ed-0e03-45a3-b3c7-f0e42ff06561",
        },
      ],
      geometries: [
        {
          magnitudeValue: 605,
          magnitudeUnit: "acres",
          date: "2026-02-07T18:44:00Z",
          type: "Point",
          coordinates: [-99.759704, 30.590252],
        },
      ],
    },
    {
      id: "EONET_17778",
      title: "Rest Area Wildfire, Chambers, Texas",
      description: "13 Miles W from Winnie, TX",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17778",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/aa23e5f9-81ff-4da4-9365-eebaf83bf50e",
        },
      ],
      geometries: [
        {
          magnitudeValue: 680,
          magnitudeUnit: "acres",
          date: "2026-02-07T16:40:00Z",
          type: "Point",
          coordinates: [-94.613746, 29.819656],
        },
      ],
    },
    {
      id: "EONET_17768",
      title: "DCNF C-66/67 RX Prescribed Fire, Houston, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17768",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/92268d9b-6974-4941-b1f6-871dab5bf945",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2697,
          magnitudeUnit: "acres",
          date: "2026-02-07T09:54:00Z",
          type: "Point",
          coordinates: [-95.220978, 31.28406],
        },
      ],
    },
    {
      id: "EONET_17785",
      title: "RX WINN BU 09 Prescribed Fire, Winn, Louisiana",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17785",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/58d02567-4942-45ef-ab08-2271a69e5622",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1155,
          magnitudeUnit: "acres",
          date: "2026-02-07T09:46:00Z",
          type: "Point",
          coordinates: [-92.8505, 32.092],
        },
      ],
    },
    {
      id: "EONET_17790",
      title: "RX MCALESTER WATERSHED Prescribed Fire, Pittsburg, Oklahoma",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17790",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/08d755d9-266f-4278-9acd-c89d1b223a0c",
        },
      ],
      geometries: [
        {
          magnitudeValue: 820,
          magnitudeUnit: "acres",
          date: "2026-02-07T09:25:00Z",
          type: "Point",
          coordinates: [-95.7683, 34.9769],
        },
      ],
    },
    {
      id: "EONET_17793",
      title: "RX KIS BU 30-31 Prescribed Fire, Natchitoches, Louisiana",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17793",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/be8f0bdf-8df7-4ba8-8309-2b1f984fa329",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2986,
          magnitudeUnit: "acres",
          date: "2026-02-07T09:09:00Z",
          type: "Point",
          coordinates: [-93.1975, 31.46855],
        },
      ],
    },
    {
      id: "EONET_17796",
      title: "RX OK-SLR UNIT J Prescribed Fire, Alfalfa, Oklahoma",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17796",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/eba69acd-3d68-40c9-bb1e-1af9163ebba5",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2500,
          magnitudeUnit: "acres",
          date: "2026-02-07T09:02:00Z",
          type: "Point",
          coordinates: [-98.192779, 36.707273],
        },
      ],
    },
    {
      id: "EONET_17786",
      title: "RX CALE BU 372 Prescribed Fire, Rapides, Louisiana",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17786",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/6322c2c3-bf06-43cd-a1b1-557c1997cdde",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1640,
          magnitudeUnit: "acres",
          date: "2026-02-07T09:00:00Z",
          type: "Point",
          coordinates: [-92.5668, 31.13],
        },
      ],
    },
    {
      id: "EONET_17791",
      title: "RX CAT BU 34N Prescribed Fire, Grant, Louisiana",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17791",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/403961df-b5ef-42e7-9b47-3f18348739ea",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1414,
          magnitudeUnit: "acres",
          date: "2026-02-07T08:56:00Z",
          type: "Point",
          coordinates: [-92.438513, 31.691145],
        },
      ],
    },
    {
      id: "EONET_18015",
      title: "Compartment 33/43 RX Prescribed Fire, Bibb, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18015",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/610f0108-38f4-4e37-86d8-92aa0f5d68e1",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2517,
          magnitudeUnit: "acres",
          date: "2026-02-07T08:50:00Z",
          type: "Point",
          coordinates: [-87.417117, 32.940117],
        },
      ],
    },
    {
      id: "EONET_17792",
      title: "RX CALE BU 48 Prescribed Fire, Rapides, Louisiana",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17792",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/9c9dd253-8132-4c12-92ef-67649a974d25",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2170,
          magnitudeUnit: "acres",
          date: "2026-02-07T08:48:00Z",
          type: "Point",
          coordinates: [-92.559, 31.108067],
        },
      ],
    },
    {
      id: "EONET_17794",
      title: "Blue Springs West 03 RX Prescribed Fire, Covington, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17794",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/c22c9254-b3c3-4619-9182-e76222b15737",
        },
      ],
      geometries: [
        {
          magnitudeValue: 583,
          magnitudeUnit: "acres",
          date: "2026-02-07T08:33:00Z",
          type: "Point",
          coordinates: [-86.604308, 31.150885],
        },
      ],
    },
    {
      id: "EONET_17814",
      title: "Rx Brazoria 0882 Prescribed Fire, Brazoria, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17814",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/2b9933f9-733d-4576-bb22-ece4e181ed2b",
        },
      ],
      geometries: [
        {
          magnitudeValue: 650,
          magnitudeUnit: "acres",
          date: "2026-02-06T12:29:00Z",
          type: "Point",
          coordinates: [-95.43611111, 28.94944444],
        },
      ],
    },
    {
      id: "EONET_17789",
      title: "Compartment 6 RX Prescribed Fire, Tuscaloosa, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17789",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/196524bc-8cbf-49e4-ab52-e8ae61760536",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2046,
          magnitudeUnit: "acres",
          date: "2026-02-06T11:36:00Z",
          type: "Point",
          coordinates: [-87.375917, 33.012583],
        },
      ],
    },
    {
      id: "EONET_17803",
      title: "Homochitto BB 51 Sub 1 RX Prescribed Fire, Franklin, Mississippi",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17803",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/68ef4ef3-5b2f-472e-8732-2d4da172cc4a",
        },
      ],
      geometries: [
        {
          magnitudeValue: 590,
          magnitudeUnit: "acres",
          date: "2026-02-06T11:16:00Z",
          type: "Point",
          coordinates: [-90.980717, 31.4202],
        },
      ],
    },
    {
      id: "EONET_17795",
      title:
        "DeSoto Silviculture Unit 10 C516 529 530 RX Prescribed Fire, Harrison, Mississippi",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17795",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/883a6935-facf-4c00-850f-c479fcee273f",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1726,
          magnitudeUnit: "acres",
          date: "2026-02-06T11:04:00Z",
          type: "Point",
          coordinates: [-88.901833, 30.632483],
        },
      ],
    },
    {
      id: "EONET_17797",
      title: "RX Armstrong Cattails Prescribed Fire, Sequoyah, Oklahoma",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17797",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/3ca229d7-6a30-44d1-98f6-37379f58c51b",
        },
      ],
      geometries: [
        {
          magnitudeValue: 500,
          magnitudeUnit: "acres",
          date: "2026-02-06T10:40:00Z",
          type: "Point",
          coordinates: [-94.991389, 35.441667],
        },
      ],
    },
    {
      id: "EONET_17810",
      title: "RX CAT BU 6-7 Prescribed Fire, Grant, Louisiana",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17810",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/3f14f027-b1cd-4fd0-9c55-34f2d53cf299",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1718,
          magnitudeUnit: "acres",
          date: "2026-02-06T10:14:00Z",
          type: "Point",
          coordinates: [-92.483859, 31.708243],
        },
      ],
    },
    {
      id: "EONET_17812",
      title: "RX CALE BU 58 Prescribed Fire, Rapides, Louisiana",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17812",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/555db2f6-0722-4242-924d-5aaf16953efd",
        },
      ],
      geometries: [
        {
          magnitudeValue: 606,
          magnitudeUnit: "acres",
          date: "2026-02-06T09:30:00Z",
          type: "Point",
          coordinates: [-92.6717, 31.1722],
        },
      ],
    },
    {
      id: "EONET_17802",
      title: "Chickaswhay CPT 415 416 RX Prescribed Fire, Wayne, Mississippi",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17802",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/bb9c7f28-5aca-42ee-9557-1ff5ee4e0f95",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1862,
          magnitudeUnit: "acres",
          date: "2026-02-06T09:29:00Z",
          type: "Point",
          coordinates: [-88.819, 31.4693],
        },
      ],
    },
    {
      id: "EONET_17799",
      title: "Yellow River South 13 RX Prescribed Fire, Covington, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17799",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/33961d89-9d86-4a3d-8550-de86009c687d",
        },
      ],
      geometries: [
        {
          magnitudeValue: 529,
          magnitudeUnit: "acres",
          date: "2026-02-06T09:04:00Z",
          type: "Point",
          coordinates: [-86.541, 31.021],
        },
      ],
    },
    {
      id: "EONET_17811",
      title: "RX WINN BU 25 Prescribed Fire, Winn, Louisiana",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17811",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/bf7520ef-f282-483c-a654-bc4cee91a8e8",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1143,
          magnitudeUnit: "acres",
          date: "2026-02-06T08:56:00Z",
          type: "Point",
          coordinates: [-92.867778, 32.061111],
        },
      ],
    },
    {
      id: "EONET_17813",
      title: "RX KIS BU 26-27 Prescribed Fire, Natchitoches, Louisiana",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17813",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/70c5bf54-f056-4a39-a4e0-c1934af91b66",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2720,
          magnitudeUnit: "acres",
          date: "2026-02-06T08:52:00Z",
          type: "Point",
          coordinates: [-93.075333, 31.4738],
        },
      ],
    },
    {
      id: "EONET_17806",
      title: "DCNF C-54/55 RX Prescribed Fire, Houston, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17806",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/114e5ca7-1edf-4c8b-95aa-d65cb198f786",
        },
      ],
      geometries: [
        {
          magnitudeValue: 3745,
          magnitudeUnit: "acres",
          date: "2026-02-06T08:35:00Z",
          type: "Point",
          coordinates: [-95.057002, 31.354762],
        },
      ],
    },
    {
      id: "EONET_18014",
      title: "Compartment 38/39 RX Prescribed Fire, Hale, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18014",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/3c855d23-edda-44f1-851e-dedf7b7c5456",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2225,
          magnitudeUnit: "acres",
          date: "2026-02-06T08:20:00Z",
          type: "Point",
          coordinates: [-87.4792, 32.9175],
        },
      ],
    },
    {
      id: "EONET_17804",
      title: "ANF BU 326/328 Rx 0206 Prescribed Fire, Wakulla, Florida",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17804",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/468bf4be-7e82-4cbc-8eb1-d389b6beac31",
        },
      ],
      geometries: [
        {
          magnitudeValue: 5192,
          magnitudeUnit: "acres",
          date: "2026-02-06T07:52:00Z",
          type: "Point",
          coordinates: [-84.631667, 30.152833],
        },
      ],
    },
    {
      id: "EONET_18012",
      title: "ORV G RX Prescribed Fire, Talladega, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18012",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/11b3d711-3bbd-4e98-9f3a-220961cc1053",
        },
      ],
      geometries: [
        {
          magnitudeValue: 780,
          magnitudeUnit: "acres",
          date: "2026-02-05T14:40:00Z",
          type: "Point",
          coordinates: [-85.844167, 33.533889],
        },
      ],
    },
    {
      id: "EONET_18013",
      title: "Pine Glen A/B/C/D RX Prescribed Fire, Cleburne, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18013",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/f9826a7a-2708-4685-b295-eeb528a1082d",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1261,
          magnitudeUnit: "acres",
          date: "2026-02-05T14:21:00Z",
          type: "Point",
          coordinates: [-85.601333, 33.734],
        },
      ],
    },
    {
      id: "EONET_17772",
      title: "Mann Camp A/B RX Prescribed Fire, Clay, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17772",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/820cb558-5727-4731-9148-c26aac16cba0",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1004,
          magnitudeUnit: "acres",
          date: "2026-02-05T14:19:00Z",
          type: "Point",
          coordinates: [-85.925, 33.390278],
        },
      ],
    },
    {
      id: "EONET_17788",
      title: "Sweetwater A RX Prescribed Fire, Cleburne, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17788",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/40587df1-29bf-4ed6-92a8-a3933e203105",
        },
      ],
      geometries: [
        {
          magnitudeValue: 908,
          magnitudeUnit: "acres",
          date: "2026-02-05T14:18:00Z",
          type: "Point",
          coordinates: [-85.578333, 33.768667],
        },
      ],
    },
    {
      id: "EONET_17787",
      title: "West End A/B/C/D RX Prescribed Fire, Calhoun, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17787",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/fdfe701f-5b97-41e2-ade1-dd73bbeec678",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1500,
          magnitudeUnit: "acres",
          date: "2026-02-05T14:11:00Z",
          type: "Point",
          coordinates: [-85.62, 33.826333],
        },
      ],
    },
    {
      id: "EONET_17808",
      title: "Wade 1 RX Prescribed Fire, Talladega, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17808",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/e429f26f-7378-493b-8f2e-98d2f9d6372b",
        },
      ],
      geometries: [
        {
          magnitudeValue: 668,
          magnitudeUnit: "acres",
          date: "2026-02-05T14:06:00Z",
          type: "Point",
          coordinates: [-85.884167, 33.505],
        },
      ],
    },
    {
      id: "EONET_17801",
      title:
        "Desoto Silviculture Unit 10 C516 RX Prescribed Fire, Harrison, Mississippi",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17801",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/4871fc8d-3453-411f-ac82-7518d2a79ab3",
        },
      ],
      geometries: [
        {
          magnitudeValue: 957,
          magnitudeUnit: "acres",
          date: "2026-02-05T11:00:00Z",
          type: "Point",
          coordinates: [-88.901833, 30.632483],
        },
      ],
    },
    {
      id: "EONET_17711",
      title: "RX Cheyenne Point Prescribed Fire, Custer, Oklahoma",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17711",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/20d222a4-26e5-4440-b30f-da9a97511073",
        },
      ],
      geometries: [
        {
          magnitudeValue: 543,
          magnitudeUnit: "acres",
          date: "2026-02-05T10:19:00Z",
          type: "Point",
          coordinates: [-99.27062, 35.5951],
        },
      ],
    },
    {
      id: "EONET_17800",
      title: "Homochitto BB42 Sub5 RX Prescribed Fire, Franklin, Mississippi",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17800",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/ed987d2a-f882-42f8-9efc-7fc5845913a9",
        },
      ],
      geometries: [
        {
          magnitudeValue: 803,
          magnitudeUnit: "acres",
          date: "2026-02-05T09:23:00Z",
          type: "Point",
          coordinates: [-91.064, 31.375],
        },
      ],
    },
    {
      id: "EONET_17712",
      title: "SHNF C-104/107 RX Prescribed Fire, San Jacinto, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17712",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/82e148ea-6760-4d25-9683-7f02d0543c13",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1947,
          magnitudeUnit: "acres",
          date: "2026-02-05T09:21:00Z",
          type: "Point",
          coordinates: [-95.137283, 30.490783],
        },
      ],
    },
    {
      id: "EONET_17798",
      title: "Open Pond 07/09 RX Prescribed Fire, Covington, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17798",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/9d846053-1aa9-40bc-b2c4-5089cd609678",
        },
      ],
      geometries: [
        {
          magnitudeValue: 805,
          magnitudeUnit: "acres",
          date: "2026-02-05T08:45:00Z",
          type: "Point",
          coordinates: [-86.527776, 31.084385],
        },
      ],
    },
    {
      id: "EONET_17845",
      title: "Monte Vista Unit 6/14 RX Prescribed Fire, Rio Grande, Colorado",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17845",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/e6db8c76-6b62-4cc9-8475-49408a9daa07",
        },
      ],
      geometries: [
        {
          magnitudeValue: 844,
          magnitudeUnit: "acres",
          date: "2026-02-04T18:35:00Z",
          type: "Point",
          coordinates: [-106.128965, 37.486731],
        },
      ],
    },
    {
      id: "EONET_18011",
      title: "Compartment 15/16 RX Prescribed Fire, Bibb, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_18011",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/faeacc48-9096-4928-9631-dc102a162e2d",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2688,
          magnitudeUnit: "acres",
          date: "2026-02-04T17:06:00Z",
          type: "Point",
          coordinates: [-87.408333, 32.975],
        },
      ],
    },
    {
      id: "EONET_17717",
      title: "ST-1 Alpha Wildfire, Highlands, Florida",
      description: "10 Miles N from Avon Park, FL",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17717",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/87ceaf02-d700-4480-8bf7-ba6f5c2dd38a",
        },
      ],
      geometries: [
        {
          magnitudeValue: 3047,
          magnitudeUnit: "acres",
          date: "2026-02-03T18:21:00Z",
          type: "Point",
          coordinates: [-81.237778, 27.5925],
        },
      ],
    },
    {
      id: "EONET_17718",
      title: "Pearl River Connie Hariel Rd Wildfire, Pearl River, Mississippi",
      description: "4 Miles SW from Silverrun, MS",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17718",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/3525af6b-d678-4921-8179-ee50e0b6a7f2",
        },
      ],
      geometries: [
        {
          magnitudeValue: 600,
          magnitudeUnit: "acres",
          date: "2026-02-03T17:18:00Z",
          type: "Point",
          coordinates: [-89.3847222, 30.6852778],
        },
      ],
    },
    {
      id: "EONET_17716",
      title: "HORSESHOE CREEK (23) Wildfire, Gulf, Florida",
      description: "8 Miles N from MEXICO BEACH, FL",
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17716",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/0f0a1d73-7dfe-4113-852f-67a03354b66a",
        },
      ],
      geometries: [
        {
          magnitudeValue: 650,
          magnitudeUnit: "acres",
          date: "2026-02-02T23:29:00Z",
          type: "Point",
          coordinates: [-85.3877778, 30.05],
        },
      ],
    },
    {
      id: "EONET_17719",
      title: "Burns Lake Wildfire, Clay, Texas",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17719",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/45ad4b4f-7796-4243-aeeb-6f4e57688a47",
        },
      ],
      geometries: [
        {
          magnitudeValue: 738.4,
          magnitudeUnit: "acres",
          date: "2026-02-02T16:43:00Z",
          type: "Point",
          coordinates: [-98.2305, 33.48196667],
        },
      ],
    },
    {
      id: "EONET_17809",
      title: "Adams Gap RX Prescribed Fire, Clay, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17809",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/9cc6884a-4fdb-4029-9f6f-09aca922beb4",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1489,
          magnitudeUnit: "acres",
          date: "2026-02-02T16:17:00Z",
          type: "Point",
          coordinates: [-85.883333, 33.4125],
        },
      ],
    },
    {
      id: "EONET_17720",
      title: "Quail 05/08/12 RX Prescribed Fire, Cleburne, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17720",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/d8de2499-d432-4db0-a89f-da0d638508b1",
        },
      ],
      geometries: [
        {
          magnitudeValue: 633,
          magnitudeUnit: "acres",
          date: "2026-02-02T16:05:00Z",
          type: "Point",
          coordinates: [-85.556667, 33.79],
        },
      ],
    },
    {
      id: "EONET_17805",
      title: "Blackberry RX Prescribed Fire, Lewis and Clark, Montana",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17805",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/c87914a7-7124-4926-a99d-eb726bef4a06",
        },
      ],
      geometries: [
        {
          magnitudeValue: 950,
          magnitudeUnit: "acres",
          date: "2026-02-02T13:46:00Z",
          type: "Point",
          coordinates: [-111.722167, 46.709167],
        },
      ],
    },
    {
      id: "EONET_17724",
      title: "Chickasawhay CPT 353 355 RX Prescribed Fire, Jones, Mississippi",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17724",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/1c89da63-a1e9-42b5-be83-9a4d49cfa6cd",
        },
      ],
      geometries: [
        {
          magnitudeValue: 1366,
          magnitudeUnit: "acres",
          date: "2026-02-02T11:05:00Z",
          type: "Point",
          coordinates: [-88.9697, 31.557],
        },
      ],
    },
    {
      id: "EONET_17725",
      title:
        "DeSoto Silviculture Unit 07 C517 RX Prescribed Fire, Harrison, Mississippi",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17725",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/c9dd9caa-2058-4387-bd91-9c70ed5e7282",
        },
      ],
      geometries: [
        {
          magnitudeValue: 691,
          magnitudeUnit: "acres",
          date: "2026-02-02T10:55:00Z",
          type: "Point",
          coordinates: [-88.891783, 30.628983],
        },
      ],
    },
    {
      id: "EONET_17662",
      title: "Straw Riddle RX Prescribed Fire, Winston, Alabama",
      description: null,
      link: "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_17662",
      closed: null,
      categories: [
        {
          id: "wildfires",
          title: "Wildfires",
        },
      ],
      sources: [
        {
          id: "IRWIN",
          url: "https://irwin.doi.gov/observer/incidents/68e02cb2-1283-4fb3-bf72-200d6debccbb",
        },
      ],
      geometries: [
        {
          magnitudeValue: 2536,
          magnitudeUnit: "acres",
          date: "2026-02-02T10:31:00Z",
          type: "Point",
          coordinates: [-87.38604, 34.270908],
        },
      ],
    },
  ],
};
