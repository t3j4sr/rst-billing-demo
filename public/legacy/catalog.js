// Sample data for the demo: every customer, address, GSTIN and price here is invented.
// ── HSN → GST Rate Mapping ────────────────────────────────────────────────────
const HSN_GST_MAP = {
    "4811": 18,
    "48119099": 18,   // Coated/uncoated paper rolls, ECG/thermal paper
    "3006": 5,
    "30067000": 5,    // Pharmaceutical goods, ultrasound gels
    "9018": 5,
    "40151900": 5,
    "90192010": 5,
    "39232100": 18,
    "96121090": 18,
    "48219010": 18,
    "4810": 18,
    "5803": 12,
    "4823": 18,
    "4803": 18,
};

const BUYERS_DATABASE = [
    {
        "name": "Amberfield Hospital",
        "address": "#11, 1th Main Road,\nDemo Nagar,\nBangalore-560000",
        "gst": "29DEMOA1001A1Z1",
        "custom_prices": {
            "Barcode Label 50x25": 304,
            "ECG Paper 50x20": 41,
            "Garbage Cover Extra Large": 84,
            "Thermal Roll 79x25": 60
        }
    },
    {
        "name": "Bluefern Diagnostics",
        "address": "#18, 2th Main Road,\nSample Layout,\nBangalore-560000",
        "gst": "29DEMOB1038B1Z2",
        "custom_prices": {
            "ECG Gel 250ml": 27,
            "Garbage Cover Small": 42,
            "Hand Sanitizer 5L": 690,
            "Barcode Label 50x25": 304
        }
    },
    {
        "name": "Copperleaf Clinic",
        "address": "#25, 3th Main Road,\nExample Extension,\nBangalore-560000",
        "gst": "",
        "custom_prices": {
            "EEG Paste 228g": 1575,
            "Spirometer Mouthpiece": 7.4,
            "Ultrasound Roll Standard": 494,
            "ECG Gel 250ml": 27
        }
    },
    {
        "name": "Dewdrop Children's Clinic",
        "address": "#32, 4th Main Road,\nPlaceholder Colony,\nBangalore-560000",
        "gst": "",
        "custom_prices": {
            "CTG Paper 112x100": 156,
            "Ultrasound Gel 250ml": 95,
            "ECG Electrode Adult": 3.6,
            "EEG Paste 228g": 1575
        }
    },
    {
        "name": "Everbrook Hospital Pvt Ltd",
        "address": "#39, 5th Main Road,\nDemo Nagar,\nBangalore-560000",
        "gst": "29DEMOE1149E1Z5",
        "custom_prices": {
            "TMT Paper A4": 570,
            "Wax Ribbon 55x74": 99,
            "ECG Paper 210x140": 326,
            "CTG Paper 112x100": 156
        }
    },
    {
        "name": "Foxglove Scan Centre",
        "address": "#46, 6th Main Road,\nSample Layout,\nBangalore-560000",
        "gst": "",
        "custom_prices": {
            "Barcode Label 50x30": 261,
            "ECG Paper 80x20": 63,
            "Glossy Paper 135gsm": 230,
            "TMT Paper A4": 570
        }
    },
    {
        "name": "Goldenreed Medicals",
        "address": "#53, 7th Main Road,\nExample Extension,\nBangalore-560000",
        "gst": "29DEMOG1223G1Z7",
        "custom_prices": {
            "ECG Gel 5kg": 399,
            "Garbage Cover Large": 110,
            "Thermal Roll 57x20": 33,
            "Barcode Label 50x30": 261
        }
    },
    {
        "name": "Harborstone Hospital",
        "address": "#60, 8th Main Road,\nPlaceholder Colony,\nBangalore-560000",
        "gst": "29DEMOH1260H1Z8",
        "custom_prices": {
            "Examination Gloves Nitrile": 258,
            "Surgical Spirit 5L": 570,
            "Ultrasound Roll High Gloss": 828,
            "ECG Gel 5kg": 399
        }
    },
    {
        "name": "Indigo Lantern Diagnostics",
        "address": "#67, 9th Main Road,\nDemo Nagar,\nBangalore-560000",
        "gst": "29DEMOI1297I1Z9",
        "custom_prices": {
            "NST Paper 150x100": 209,
            "Ultrasound Gel 5kg": 333,
            "ECG Electrode Paediatric": 5.3,
            "Examination Gloves Nitrile": 258
        }
    },
    {
        "name": "Juniper Row Clinic",
        "address": "#74, 1th Main Road,\nSample Layout,\nBangalore-560000",
        "gst": "",
        "custom_prices": {
            "TMT Paper A4 Glossy": 810,
            "Bedroll 2 kg": 410,
            "ECG Roll 210x20": 184,
            "NST Paper 150x100": 209
        }
    },
    {
        "name": "Kitebridge Heart Centre",
        "address": "#81, 2th Main Road,\nExample Extension,\nBangalore-560000",
        "gst": "29DEMOK1371K1Z2",
        "custom_prices": {
            "Wax Ribbon 110x300": 252,
            "ECG Paper 105x20": 83,
            "Glossy Paper 180gsm": 285,
            "TMT Paper A4 Glossy": 810
        }
    },
    {
        "name": "Lilypond Maternity Home",
        "address": "#88, 3th Main Road,\nPlaceholder Colony,\nBangalore-560000",
        "gst": "",
        "custom_prices": {
            "ECG Paper 50x20": 41,
            "Garbage Cover Extra Large": 76,
            "Thermal Roll 79x25": 59,
            "Wax Ribbon 110x300": 252
        }
    },
    {
        "name": "Maplewick Diagnostics",
        "address": "#95, 4th Main Road,\nDemo Nagar,\nBangalore-560000",
        "gst": "29DEMOM1445M1Z4",
        "custom_prices": {
            "Garbage Cover Small": 38,
            "Hand Sanitizer 5L": 675,
            "Barcode Label 50x25": 336,
            "ECG Paper 50x20": 41
        }
    },
    {
        "name": "Northwillow Hospital",
        "address": "#102, 5th Main Road,\nSample Layout,\nBangalore-560000",
        "gst": "29DEMON1482N1Z5",
        "custom_prices": {
            "Spirometer Mouthpiece": 7.2,
            "Ultrasound Roll Standard": 546,
            "ECG Gel 250ml": 28,
            "Garbage Cover Small": 38
        }
    },
    {
        "name": "Opalridge Labs",
        "address": "#109, 6th Main Road,\nExample Extension,\nBangalore-560000",
        "gst": "",
        "custom_prices": {
            "Ultrasound Gel 250ml": 105,
            "ECG Electrode Adult": 3.7,
            "EEG Paste 228g": 1425,
            "Spirometer Mouthpiece": 7.2
        }
    },
    {
        "name": "Pebblecreek Pharma",
        "address": "#116, 7th Main Road,\nPlaceholder Colony,\nBangalore-560000",
        "gst": "29DEMOP1556P1Z7",
        "custom_prices": {
            "Wax Ribbon 55x74": 101,
            "ECG Paper 210x140": 295,
            "CTG Paper 112x100": 153,
            "Ultrasound Gel 250ml": 105
        }
    },
    {
        "name": "Quillstone Imaging",
        "address": "#123, 8th Main Road,\nDemo Nagar,\nBangalore-560000",
        "gst": "29DEMOQ1593Q1Z8",
        "custom_prices": {
            "ECG Paper 80x20": 57,
            "Glossy Paper 135gsm": 225,
            "TMT Paper A4": 630,
            "Wax Ribbon 55x74": 101
        }
    },
    {
        "name": "Rosewater Nursing Home",
        "address": "#130, 9th Main Road,\nSample Layout,\nBangalore-560000",
        "gst": "",
        "custom_prices": {
            "Garbage Cover Large": 108,
            "Thermal Roll 57x20": 37,
            "Barcode Label 50x30": 267,
            "ECG Paper 80x20": 57
        }
    },
    {
        "name": "Silverfinch Hospital",
        "address": "#137, 1th Main Road,\nExample Extension,\nBangalore-560000",
        "gst": "29DEMOS1667S1Z1",
        "custom_prices": {
            "Surgical Spirit 5L": 630,
            "Ultrasound Roll High Gloss": 846,
            "ECG Gel 5kg": 361,
            "Garbage Cover Large": 108
        }
    },
    {
        "name": "Thistledown Surgicals",
        "address": "#144, 2th Main Road,\nPlaceholder Colony,\nBangalore-560000",
        "gst": "29DEMOT1704T1Z2",
        "custom_prices": {
            "Ultrasound Gel 5kg": 340,
            "ECG Electrode Paediatric": 4.8,
            "Examination Gloves Nitrile": 252,
            "Surgical Spirit 5L": 630
        }
    }
];

const PRODUCTS_DATABASE = [
    {
        "name": "Barcode Label 50x25",
        "hsn": "48219010",
        "gst": 18,
        "price": 320,
        "cost_price": 190
    },
    {
        "name": "Barcode Label 50x30",
        "hsn": "48219010",
        "gst": 18,
        "price": 290,
        "cost_price": 170
    },
    {
        "name": "Wax Ribbon 110x300",
        "hsn": "96121090",
        "gst": 18,
        "price": 240,
        "cost_price": 150
    },
    {
        "name": "Wax Ribbon 55x74",
        "hsn": "96121090",
        "gst": 18,
        "price": 110,
        "cost_price": 68
    },
    {
        "name": "Bedroll 2 kg",
        "hsn": "4818",
        "gst": 18,
        "price": 390,
        "cost_price": 270
    },
    {
        "name": "ECG Electrode Adult",
        "hsn": "90189011",
        "gst": 5,
        "price": 4,
        "cost_price": 2.5
    },
    {
        "name": "ECG Electrode Paediatric",
        "hsn": "90189011",
        "gst": 5,
        "price": 5,
        "cost_price": 3.2
    },
    {
        "name": "ECG Gel 250ml",
        "hsn": "30067000",
        "gst": 5,
        "price": 30,
        "cost_price": 18
    },
    {
        "name": "ECG Gel 5kg",
        "hsn": "30067000",
        "gst": 5,
        "price": 380,
        "cost_price": 250
    },
    {
        "name": "ECG Paper 50x20",
        "hsn": "48119099",
        "gst": 18,
        "price": 45,
        "cost_price": 26
    },
    {
        "name": "ECG Paper 80x20",
        "hsn": "48119099",
        "gst": 18,
        "price": 60,
        "cost_price": 36
    },
    {
        "name": "ECG Paper 105x20",
        "hsn": "48119099",
        "gst": 18,
        "price": 90,
        "cost_price": 55
    },
    {
        "name": "ECG Paper 210x140",
        "hsn": "48119099",
        "gst": 18,
        "price": 310,
        "cost_price": 180
    },
    {
        "name": "ECG Roll 210x20",
        "hsn": "48119099",
        "gst": 18,
        "price": 200,
        "cost_price": 120
    },
    {
        "name": "EEG Paste 228g",
        "hsn": "90183990",
        "gst": 5,
        "price": 1500,
        "cost_price": 1100
    },
    {
        "name": "Examination Gloves Nitrile",
        "hsn": "40151900",
        "gst": 18,
        "price": 280,
        "cost_price": 200
    },
    {
        "name": "Garbage Cover Small",
        "hsn": "39232100",
        "gst": 18,
        "price": 40,
        "cost_price": 24
    },
    {
        "name": "Garbage Cover Large",
        "hsn": "39232100",
        "gst": 18,
        "price": 120,
        "cost_price": 78
    },
    {
        "name": "Garbage Cover Extra Large",
        "hsn": "39232100",
        "gst": 18,
        "price": 80,
        "cost_price": 50
    },
    {
        "name": "Glossy Paper 135gsm",
        "hsn": "4810",
        "gst": 18,
        "price": 250,
        "cost_price": 160
    },
    {
        "name": "Glossy Paper 180gsm",
        "hsn": "4810",
        "gst": 18,
        "price": 300,
        "cost_price": 195
    },
    {
        "name": "CTG Paper 112x100",
        "hsn": "48119099",
        "gst": 18,
        "price": 170,
        "cost_price": 100
    },
    {
        "name": "NST Paper 150x100",
        "hsn": "48119099",
        "gst": 18,
        "price": 220,
        "cost_price": 135
    },
    {
        "name": "Spirometer Mouthpiece",
        "hsn": "90192010",
        "gst": 5,
        "price": 8,
        "cost_price": 5
    },
    {
        "name": "Surgical Spirit 5L",
        "hsn": "34049020",
        "gst": 18,
        "price": 600,
        "cost_price": 430
    },
    {
        "name": "Hand Sanitizer 5L",
        "hsn": "38089400",
        "gst": 18,
        "price": 750,
        "cost_price": 520
    },
    {
        "name": "Thermal Roll 57x20",
        "hsn": "48119099",
        "gst": 18,
        "price": 35,
        "cost_price": 21
    },
    {
        "name": "Thermal Roll 79x25",
        "hsn": "48119099",
        "gst": 18,
        "price": 65,
        "cost_price": 40
    },
    {
        "name": "TMT Paper A4",
        "hsn": "48119099",
        "gst": 18,
        "price": 600,
        "cost_price": 390
    },
    {
        "name": "TMT Paper A4 Glossy",
        "hsn": "48025790",
        "gst": 18,
        "price": 900,
        "cost_price": 620
    },
    {
        "name": "Ultrasound Gel 250ml",
        "hsn": "30067000",
        "gst": 5,
        "price": 100,
        "cost_price": 60
    },
    {
        "name": "Ultrasound Gel 5kg",
        "hsn": "30067000",
        "gst": 5,
        "price": 370,
        "cost_price": 240
    },
    {
        "name": "Ultrasound Roll Standard",
        "hsn": "48119099",
        "gst": 18,
        "price": 520,
        "cost_price": 380
    },
    {
        "name": "Ultrasound Roll High Gloss",
        "hsn": "48119099",
        "gst": 18,
        "price": 920,
        "cost_price": 700
    }
];

// Compatibility layers for old code & other pages
const CATALOG = BUYERS_DATABASE;

window.CLIENTS_PRICES = BUYERS_DATABASE.map(buyer => ({
    clientName: buyer.name,
    items: Object.entries(buyer.custom_prices || {}).map(([name, price]) => {
        const p = PRODUCTS_DATABASE.find(prod => prod.name === name);
        return {
            itemName: name,
            price: price,
            hsn: p ? p.hsn : ""
        };
    })
})).filter(client => client.items.length > 0);
