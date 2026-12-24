/**
 * Format numerical price to Indonesian Rupiah (Rp)
 */
window.formatRupiah = function formatRupiah(amount) {
  if (!amount && amount !== 0) return 'Rp 0';
  return 'Rp ' + Math.round(amount).toLocaleString('id-ID');
}

/**
 * HOWELL Official Master Product Catalog Data Store
 * Brand: HOWELL (PT Howell Niaga Indonesia) - Est. 2009
 * Images: Fully mapped to assets/products/ (137 Verified Products)
/**
 * HOWELL Official Master Catalog - Master ERP Qty per Carton Data
 * Extracted directly from PT. Howell Niaga Indonesia ERP Inventory Management System
 */
const HOWELL_SKU_CARTON = {
  "HW-C04+AC01": "100",
  "VC0101": "192",
  "VC0201": "114",
  "DK1301": "15",
  "DK1501": "15",
  "DP0903": "80",
  "DP1102": "0",
  "DP1101": "0",
  "DP1103": "0",
  "DP1104": "0",
  "H2202": "0",
  "H2201": "0",
  "H2203": "0",
  "H2204": "0",
  "WS2001": "100",
  "HW03-B": "500",
  "HW04": "500",
  "HW05": "500",
  "HW03-W": "500",
  "AC01": "200",
  "VD0101": "500",
  "CH0101": "12",
  "CH0201": "12",
  "CH0301": "12",
  "ADP010": "200",
  "ADP009": "200",
  "ADP016": "200",
  "ADP002": "200",
  "ADP013": "200",
  "ADP018": "200",
  "ADP015": "200",
  "VD0201": "500",
  "VD0202": "500",
  "VD0301": "500",
  "VD0302": "500",
  "ADP011": "200",
  "ADP012": "200",
  "HS1401": "50",
  "HS1801": "25",
  "HS3101": "50",
  "HS4101": "50",
  "HS5101": "50",
  "HD0203": "65",
  "H0803": "65",
  "H0103": "125",
  "H0108": "25",
  "H0109": "15",
  "H0110": "12",
  "H0104": "100",
  "H0105": "75",
  "H0106": "50",
  "DH0203": "120",
  "H0703": "120",
  "DH0402": "0",
  "DH0401": "0",
  "DH0403": "0",
  "DH0404": "0",
  "DH0405": "0",
  "MH0102": "0",
  "MH0101": "0",
  "MH0103": "0",
  "MH0104": "0",
  "MH0105": "0",
  "DP1203": "100",
  "H0303": "125",
  "H0308": "20",
  "H0309": "15",
  "H0310": "8",
  "H0304": "100",
  "H0305": "75",
  "H0306": "35",
  "H0203": "120",
  "H0208": "25",
  "H0209": "12",
  "H0210": "8",
  "H0204": "100",
  "H0205": "70",
  "H0206": "40",
  "CH0603": "100",
  "H0903": "120",
  "H1703": "100",
  "H2103": "120",
  "HD0102": "120",
  "H2001": "120",
  "DH0301": "120",
  "MH0301": "120",
  "CH0503": "100",
  "CH0403": "100",
  "HNE001": "50",
  "HUB801": "100",
  "DP1006": "10",
  "DP0303": "80",
  "DP0403": "80",
  "DP0503": "80",
  "DP0703": "80",
  "DP0803": "80",
  "DP0103": "12",
  "DP0203": "12",
  "H2303": "12",
  "H2403": "12",
  "H2503": "12",
  "H2603": "12",
  "H2703": "12",
  "H2803": "12",
  "H2903": "12",
  "H3003": "12",
  "H3103": "12",
  "H3203": "12",
  "H3303": "12",
  "H3403": "12",
  "H3503": "12",
  "ADP004": "200",
  "ADP003": "200",
  "ADP001": "200",
  "ADP007": "200",
  "ADP008": "200",
  "ADP017": "200",
  "ADP014": "200",
  "HSAB01": "50",
  "HSAB02": "238",
  "H1603": "80",
  "H1803": "80",
  "H1401": "80",
  "ADP005": "200",
  "ADP006": "200",
  "DP0602": "0",
  "DP0601": "0",
  "DP0603": "0",
  "DP0604": "0",
  "DP0605": "0",
  "DP1303": "100",
  "H1003": "100",
  "H1103": "100",
  "H1303": "100",
  "CDP013": "100",
  "CH0703": "100",
  "H0503": "96",
  "H0508": "15",
  "H0504": "96",
  "H0505": "51",
  "H0506": "51",
  "H0610": "6",
  "H0601": "51",
  "H0611": "2",
  "H0602": "51",
  "H0612": "2",
  "H0603": "15",
  "H0604": "15",
  "H0605": "15",
  "H0606": "10",
  "H0607": "10",
  "H0608": "6",
  "H0609": "6",
  "H0403": "96",
  "H0408": "51",
  "H0404": "96",
  "H0405": "51",
  "H0406": "51",
  "HP0101": "200",
  "POW-201": "85",
  "POW-202": "50",
  "POW-301": "100",
  "POW-302": "85",
  "POW-305": "85",
  "POW-303": "85",
  "POW-304": "85",
  "POW-101": "100",
  "POW-102": "85",
  "ADP037": "200",
  "ADP038": "200",
  "ADP035": "200",
  "HW-C01": "144",
  "HW-C02A": "105",
  "HW-C03": "144",
  "HW-C03A": "105",
  "HW-C04": "144",
  "AU0502": "0",
  "AU0501": "0",
  "AU0503": "140",
  "AU0504": "0",
  "AU0505": "0",
  "AU0302": "382",
  "AU0307": "387",
  "AU0301": "381",
  "AU0303": "140",
  "AU0304": "384",
  "AU0305": "385",
  "AU0306": "386",
  "AU0102": "379",
  "AU0107": "379",
  "AU0101": "379",
  "AU0103": "140",
  "AU0104": "379",
  "AU0105": "379",
  "AU0106": "379",
  "AU0202": "380",
  "AU0207": "380",
  "AU0201": "380",
  "AU0203": "125",
  "AU0204": "380",
  "AU0205": "380",
  "AU0206": "380",
  "AU0602": "0",
  "AU0601": "0",
  "AU0603": "150",
  "AU0604": "0",
  "AU0605": "0",
  "AU0802": "0",
  "AU0807": "0",
  "AU0801": "0",
  "AU0803": "140",
  "AU0804": "0",
  "AU0805": "0",
  "AU1520": "6",
  "AU0702": "402",
  "AU0701": "0",
  "AU0703": "150",
  "AU0704": "404",
  "AU0705": "0",
  "AU1202": "140",
  "AU1207": "140",
  "AU1201": "140",
  "AU1203": "140",
  "AU1204": "140",
  "AU1205": "140",
  "AU1206": "140",
  "AU0903": "140",
  "AU0402": "389",
  "AU0407": "394",
  "AU0401": "388",
  "AU0403": "140",
  "AU0404": "391",
  "AU0405": "392",
  "AU0406": "393",
  "AU1302": "140",
  "AU1307": "140",
  "AU1301": "140",
  "AU1303": "140",
  "AU1304": "140",
  "AU1305": "140",
  "AU1306": "140",
  "AU1002": "413",
  "AU1102": "420",
  "AU1007": "418",
  "AU1107": "425",
  "AU1001": "412",
  "AU1101": "419",
  "AU1003": "140",
  "AU1103": "140",
  "AU1004": "415",
  "AU1104": "422",
  "AU1005": "416",
  "AU1105": "423",
  "AU1006": "417",
  "AU1106": "424",
  "N6A03": "160",
  "N6A07": "35",
  "N6A08": "25",
  "N6A02": "200",
  "N6A09": "18",
  "N6A10": "16",
  "N6A04": "125",
  "N6A11": "15",
  "N6A05": "90",
  "N6A06": "60",
  "N8A03": "150",
  "N8A07": "46",
  "N8A08": "36",
  "N8A02": "150",
  "N8A04": "150",
  "N8A05": "150",
  "N8A06": "104",
  "N8C04": "80",
  "N8D04": "80",
  "N8B03": "120",
  "N8B08": "30",
  "N8B04": "100",
  "N8B05": "70",
  "N8B06": "50",
  "RC02": "10,000",
  "RC02-50": "10,000",
  "RC01": "10,000",
  "RC01-50": "500",
  "DVI0502": "428",
  "DVI0506": "428",
  "DVI0507": "428",
  "DVI0501": "428",
  "DVI0503": "65",
  "DVI0601": "100",
  "DVI0504": "428",
  "DVI0505": "428",
  "HW01": "50",
  "HW02-B": "50",
  "HW02-W": "50",
  "DVI0103": "12",
  "DVI0203": "12",
  "DVI0303": "12",
  "DVI0403": "12",
  "LCP004": "10",
  "LCP005": "10",
  "DH0103": "120",
  "AU1402": "0",
  "AU1407": "0",
  "AU1401": "0",
  "AU1403": "0",
  "AU1404": "0",
  "AU1405": "0",
  "AU1406": "0",
  "UBM102": "250",
  "UBM107": "50",
  "UBM101": "100",
  "UBM103": "200",
  "UBM104": "170",
  "UBM105": "100",
  "N6201": "2",
  "N6201+RC02": "2",
  "N6101": "2",
  "N6101+RC01": "2",
  "UMF102": "250",
  "UMF101": "250",
  "UMF103": "200",
  "UMF104": "150",
  "UMF105": "100",
  "UMM102": "250",
  "UMM101": "200",
  "UMM103": "200",
  "UMM104": "150",
  "UMM105": "100",
  "U5P102": "250",
  "U5P101": "250",
  "U5P103": "200",
  "U5P104": "170",
  "U5P105": "100",
  "UMI102": "210",
  "UMI101": "270",
  "UMI103": "170",
  "UMI104": "130",
  "UMI105": "90",
  "LCP001": "20",
  "LCP002": "16",
  "LCP003": "30",
  "USB0202": "0",
  "USB0101": "12",
  "USB0203": "0",
  "USB0204": "0",
  "USB0205": "0",
  "USB0206": "12",
  "ADP029": "200",
  "ADP030": "200",
  "ADP031": "200",
  "ADP027": "200",
  "VGA0106": "18",
  "VGA0108": "11",
  "AC02-20": "10",
  "CEA001": "100",
  "ADP033": "200",
  "ADP032": "200",
  "HW06": "200",
  "HW07": "200",
  "CEA002": "100",
  "CEA003": "100",
  "ADP028": "200",
  "MIC001": "50",
  "MIC002": "40",
  "MIC003": "10",
  "MIC004": "50",
  "ADP026": "200",
  "ADP025": "200",
  "ADP024": "200",
  "ADP021": "200",
  "ADP019": "200",
  "ADP020": "200",
  "ADP023": "200",
  "ADP022": "200",
  "AC02": "150",
  "AC03": "250",
  "AC04": "250",
  "CC01": "250",
  "CC02": "250",
  "CEA004": "100",
  "UEA001": "100",
  "UEA003": "100",
  "UEA002": "100"
};

window.HOWELL_SKU_CARTON = HOWELL_SKU_CARTON;

/**
 * HOWELL Official Master Catalog - Stock Qty Data from ERP BIZGO
 * Generated: 2026-09-22
 * Field: stockQty (jumlah stok aktual per SKU dari sistem ERP)
 * Inventory Stock Level reference (DO NOT use as Qty per Carton)
 */
const HOWELL_SKU_STOCK = {
  "AC01": "0",
  "AC02": "1,417",
  "AC03": "1,438",
  "AC04": "1,384",
  "AC05": "0",
  "ADP001": "833",
  "ADP002": "718",
  "ADP002 - ADP013": "718",
  "ADP003": "421",
  "ADP004": "139",
  "ADP005": "101",
  "ADP006": "90",
  "ADP007": "0",
  "ADP008": "26",
  "ADP009": "400",
  "ADP010": "0",
  "ADP011": "26",
  "ADP012": "29",
  "ADP013": "53",
  "ADP014": "82",
  "ADP015": "100",
  "ADP016": "39",
  "ADP017": "93",
  "ADP018": "51",
  "ADP019": "99",
  "ADP020": "9",
  "ADP021": "100",
  "ADP022": "73",
  "ADP023": "69",
  "ADP024": "70",
  "ADP025": "69",
  "ADP026": "0",
  "ADP027": "31",
  "ADP028": "235",
  "ADP029": "83",
  "ADP030": "81",
  "ADP031": "98",
  "ADP032": "23",
  "ADP033": "45",
  "ADP035": "17",
  "ADP037": "0",
  "ADP038": "10",
  "AU0103": "36",
  "AU0104": "50",
  "AU0105": "50",
  "AU0106": "30",
  "AU0107": "30",
  "AU0203": "35",
  "AU0204": "50",
  "AU0205": "50",
  "AU0206": "50",
  "AU0207": "50",
  "AU0301": "45",
  "AU0302": "45",
  "AU0303": "46",
  "AU0304": "47",
  "AU0305": "47",
  "AU0401": "45",
  "AU0402": "45",
  "AU0403": "49",
  "AU0404": "47",
  "AU0405": "97",
  "AU0406": "49",
  "AU0407": "99",
  "AU0501": "100",
  "AU0502": "100",
  "AU0503": "99",
  "AU0504": "50",
  "AU0505": "50",
  "AU0601": "45",
  "AU0602": "95",
  "AU0603": "95",
  "AU0604": "47",
  "AU0605": "47",
  "AU0701": "50",
  "AU0702": "100",
  "AU0703": "99",
  "AU0704": "50",
  "AU0705": "50",
  "AU0801": "45",
  "AU0802": "95",
  "AU0803": "99",
  "AU0804": "47",
  "AU0805": "47",
  "AU0903": "2",
  "AU1003": "0",
  "AU1103": "2",
  "AU1201": "95",
  "AU1202": "95",
  "AU1203": "95",
  "AU1204": "97",
  "AU1205": "47",
  "AU1207": "100",
  "AU1301": "50",
  "AU1303": "50",
  "AU1304": "50",
  "AU1305": "50",
  "CC01": "0",
  "CC02": "0",
  "CEA001": "85",
  "CH0101": "2",
  "CH0201": "3",
  "CH0301": "3",
  "CH0403": "45",
  "DH0103": "18",
  "DH0203": "2",
  "DH0301": "329",
  "DH0401": "100",
  "DH0402": "200",
  "DH0403": "200",
  "DH0404": "100",
  "DH0405": "80",
  "DK1301": "10",
  "DK1501": "5",
  "DP0103": "3",
  "DP0203": "3",
  "DP0303": "7",
  "DP0403": "20",
  "DP0503": "8",
  "DP0703": "26",
  "DP0803": "18",
  "DP0903": "28",
  "DP1006": "20",
  "DP1101": "100",
  "DP1102": "200",
  "DP1103": "200",
  "DP1104": "150",
  "DP1203": "28",
  "DP1303": "29",
  "DVI0103": "3",
  "DVI0203": "3",
  "DVI0303": "3",
  "DVI0403": "3",
  "DVI0503": "28",
  "DVI0506": "30",
  "DVI0507": "30",
  "DVI0601": "30",
  "H0103": "3,774",
  "H0104": "1,142",
  "H0105": "1,363",
  "H0106": "690",
  "H0108": "327",
  "H0109": "156",
  "H0110": "85",
  "H0203": "2,697",
  "H0204": "761",
  "H0205": "1,701",
  "H0206": "456",
  "H0208": "385",
  "H0209": "249",
  "H0210": "325",
  "H0303": "950",
  "H0304": "766",
  "H0305": "769",
  "H0306": "455",
  "H0308": "256",
  "H0309": "188",
  "H0310": "0",
  "H0403": "1,400",
  "H0404": "939",
  "H0405": "944",
  "H0406": "459",
  "H0408": "156",
  "H0503": "1,455",
  "H0504": "971",
  "H0505": "977",
  "H0506": "480",
  "H0508": "294",
  "H0601": "85",
  "H0602": "91",
  "H0603": "298",
  "H0604": "85",
  "H0605": "157",
  "H0606": "189",
  "H0607": "271",
  "H0608": "7",
  "H0609": "4",
  "H0610": "9",
  "H0611": "2",
  "H0612": "2",
  "H0703": "10",
  "H0803": "45",
  "H0903": "50",
  "H1003": "36",
  "H1103": "49",
  "H1303": "41",
  "H1401": "47",
  "H1603": "48",
  "H1703": "50",
  "H1803": "28",
  "H2001": "336",
  "H2103": "22",
  "H2201": "100",
  "H2202": "200",
  "H2203": "200",
  "H2204": "144",
  "H2303": "3",
  "H2403": "3",
  "H2503": "1",
  "H2603": "2",
  "H2703": "3",
  "H2803": "3",
  "H2903": "3",
  "H3003": "3",
  "H3103": "3",
  "H3203": "2",
  "H3303": "3",
  "H3403": "3",
  "H3503": "3",
  "HD0102": "24",
  "HD0203": "9",
  "HNE001": "50",
  "HS1401": "42",
  "HS1801": "25",
  "HS3101": "50",
  "HS4101": "50",
  "HS5101": "50",
  "HSAB01": "50",
  "HSAB02": "120",
  "HUB801": "50",
  "HW-C01": "426",
  "HW-C02A": "391",
  "HW-C03": "0",
  "HW-C03A": "0",
  "HW-C04": "0",
  "HW01": "843",
  "HW02-B": "472",
  "HW02-W": "197",
  "HW03-B": "4,435",
  "HW03-W": "4,181",
  "HW03-W & HW03-B": "8,616",
  "HW04": "4,845",
  "HW05": "4,856",
  "HW06": "2,748",
  "HW07": "2,306",
  "LCP004": "50",
  "MH0101": "100",
  "MH0102": "200",
  "MH0103": "200",
  "MH0104": "100",
  "MH0105": "80",
  "MH0301": "336",
  "N6101": "37",
  "N6201": "90",
  "N6A01": "37",
  "N6A02": "615",
  "N6A03": "1,826",
  "N6A04": "7,688",
  "N6A05": "1,742",
  "N6A06": "1,037",
  "N6A07": "165",
  "N6A08": "340",
  "N6A09": "185",
  "N6A10": "131",
  "N6A11": "123",
  "N6B01": "90",
  "N8A02": "158",
  "N8A03": "243",
  "N8A04": "2,935",
  "N8A05": "442",
  "N8A06": "940",
  "N8A07": "565",
  "N8A08": "272",
  "N8B03": "72",
  "N8B04": "133",
  "N8B05": "128",
  "N8B06": "40",
  "N8B08": "48",
  "N8C04": "45",
  "N8D04": "49",
  "POW-101": "1,778",
  "POW-102": "19,097",
  "POW-201": "26",
  "POW-202": "617",
  "POW-301": "3,661",
  "POW-302": "20,634",
  "RC01": "38,121",
  "RC02": "12,735",
  "UEA001": "90",
  "UEA002": "42",
  "UEA003": "50",
  "UMF101": "451",
  "UMF102": "476",
  "UMF103": "465",
  "UMF104": "249",
  "UMF105": "268",
  "UMI101": "1",
  "UMI102": "177",
  "UMM101": "187",
  "UMM102": "497",
  "UMM103": "1,491",
  "UMM104": "285",
  "UMM105": "293",
  "USB0202": "5",
  "USB0203": "5",
  "USB0204": "5",
  "USB0205": "5",
  "USB0206": "5",
  "VC0101": "30",
  "VC0201": "30",
  "VC0302": "30",
  "VD0101": "50",
  "VD0201": "50",
  "VGA0106": "5",
  "VGA0108": "15"
};
window.HOWELL_SKU_STOCK = HOWELL_SKU_STOCK;


const HOWELL_CATEGORIES = [
  {
    "id": "patch-cable",
    "name": "Patch Cable & Networking",
    "icon": "network",
    "count": 16,
    "desc": "Cat6/Cat8 Patch Cables, Bulk Rolls, RJ45 Connectors & Keystone Adapters"
  },
  {
    "id": "hdmi-video",
    "name": "HDMI Cables",
    "icon": "video",
    "count": 44,
    "desc": "HDMI 4K, 8K Ultra Gold, 16K, Active Optic Fiber HDMI, Micro & Mini HDMI"
  },
  {
    "id": "displayport",
    "name": "DisplayPort 8K / 16K",
    "icon": "monitor",
    "count": 12,
    "desc": "DisplayPort 8K 60Hz, DP 16K, Active Fiber Optic DP & Mini DisplayPort"
  },
  {
    "id": "dvi-vga",
    "name": "DVI & VGA Cables",
    "icon": "tv",
    "count": 8,
    "desc": "DVI-D Dual Link 24+1, DVI Optic Fiber, HDMI to DVI & Heavy-Duty VGA 3+6"
  },
  {
    "id": "audio",
    "name": "Audio Cables",
    "icon": "headphones",
    "count": 17,
    "desc": "3.5mm AUX, 2RCA, Dual 6.35mm, Mono TS Guitar, XLR Microphone & Optical Toslink"
  },
  {
    "id": "power-cable",
    "name": "Power & PDU Cables",
    "icon": "plug",
    "count": 3,
    "desc": "AC Power C5, CPU C13, Server PDU C13-C14, Heavy-Duty C19-C20 & CEE 7/7 Schuko"
  },
  {
    "id": "adapter",
    "name": "Adapter, Switch & Splitter",
    "icon": "cpu",
    "count": 46,
    "desc": "Multi-port Display Converters, Audio Splitters, Switch & Signal Converters"
  },
  {
    "id": "gadget-acc",
    "name": "Gadget Acc",
    "icon": "smartphone",
    "count": 26,
    "desc": "GaN Fast Chargers, Car Chargers, Charging Cables, TWS Earbuds & Earphones"
  },
  {
    "id": "computer-acc",
    "name": "Computer Acc",
    "icon": "laptop",
    "count": 13,
    "desc": "Multiport USB-C Hub, Gigabit Ethernet Adapter, USB OTG & Multi-Display Adapter"
  }
];

const HOWELL_PRODUCTS = [
  {
    "id": "hw-patch-cat6-utp",
    "price": 24900,
    "name": "HOWELL Kabel UTP CAT6 (N6A02 - N6A11)",
    "category": "patch-cable",
    "categoryName": "Patch Cable & Networking",
    "rating": 4.9,
    "reviewsCount": 284,
    "badge": "Cat6 Gigabit",
    "sku": "N6A02 - N6A11",
    "tagline": "Cat6 Gigabit | 1M, 1.5M, 2M, 3M, 5M, 10M, 15M, 20M, 25M, 30M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel UTP CAT6 (N6A02 - N6A11) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "1M",
        "1.5M",
        "2M",
        "3M",
        "5M",
        "10M",
        "15M",
        "20M",
        "25M",
        "30M"
      ],
      "colors": [
        "Black PVC"
      ]
    },
    "specs": {
      "SKU Code": "N6A02 - N6A11",
      "Spesifikasi": "1M, 1.5M, 2M, 3M, 5M, 10M, 15M, 20M, 25M, 30M",
      "Kategori": "Patch Cable & Networking",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel UTP CAT6 (N6A02 - N6A11) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/patch-cable/N6A02 - N6A11.webp",
    "gallery": [
      "assets/products/gallery/hw-patch-cat6-utp/n6a02_-_n6a11-01.webp",
      "assets/products/gallery/hw-patch-cat6-utp/n6a02_-_n6a11-02.webp",
      "assets/products/gallery/hw-patch-cat6-utp/n6a02_-_n6a11-03.webp",
      "assets/products/gallery/hw-patch-cat6-utp/n6a02_-_n6a11-04.webp",
      "assets/products/gallery/hw-patch-cat6-utp/n6a02_-_n6a11-05.webp",
      "assets/products/gallery/hw-patch-cat6-utp/n6a02_-_n6a11-06.webp",
      "assets/products/gallery/hw-patch-cat6-utp/n6a02_-_n6a11-07.webp",
      "assets/products/gallery/hw-patch-cat6-utp/n6a02_-_n6a11-08.webp",
      "assets/products/gallery/hw-patch-cat6-utp/n6a02_-_n6a11-09.webp"
    ],
    "lengthSkuMap": {
      "1M": "N6A02",
      "1.5M": "N6A03",
      "2M": "N6A04",
      "3M": "N6A05",
      "5M": "N6A06",
      "10M": "N6A07",
      "15M": "N6A08",
      "20M": "N6A09",
      "25M": "N6A10",
      "30M": "N6A11"
    }
  },
  {
    "id": "hw-patch-cat8-flat-yellow",
    "price": 93100,
    "name": "HOWELL Kabel Flat FTP CAT8 (N8A02 - N8A08)",
    "category": "patch-cable",
    "categoryName": "Patch Cable & Networking",
    "rating": 5,
    "reviewsCount": 195,
    "badge": "Cat8 40Gbps",
    "sku": "N8A02 - N8A08",
    "tagline": "Cat8 40Gbps | 1M, 1.5M, 2M, 3M, 5M, 10M, 15M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Flat FTP CAT8 (N8A02 - N8A08) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "1M",
        "1.5M",
        "2M",
        "3M",
        "5M",
        "10M",
        "15M"
      ],
      "colors": [
        "High-Vis Yellow"
      ]
    },
    "lengthSkuMap": {
      "1M": "N8A02",
      "1.5M": "N8A03",
      "2M": "N8A04",
      "3M": "N8A05",
      "5M": "N8A06",
      "10M": "N8A07",
      "15M": "N8A08"
    },
    "specs": {
      "SKU Code": "N8A02 - N8A08",
      "Spesifikasi": "1M, 1.5M, 2M, 3M, 5M, 10M, 15M",
      "Kategori": "Patch Cable & Networking",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Flat FTP CAT8 (N8A02 - N8A08) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/patch-cable/N8A02 - N8A08.webp",
    "gallery": [
      "assets/products/gallery/hw-patch-cat8-flat-yellow/n8a02_-_n8a08-01.webp",
      "assets/products/gallery/hw-patch-cat8-flat-yellow/n8a02_-_n8a08-02.webp",
      "assets/products/gallery/hw-patch-cat8-flat-yellow/n8a02_-_n8a08-03.webp",
      "assets/products/gallery/hw-patch-cat8-flat-yellow/n8a02_-_n8a08-04.webp",
      "assets/products/gallery/hw-patch-cat8-flat-yellow/n8a02_-_n8a08-05.webp",
      "assets/products/gallery/hw-patch-cat8-flat-yellow/n8a02_-_n8a08-06.webp",
      "assets/products/gallery/hw-patch-cat8-flat-yellow/n8a02_-_n8a08-07.webp",
      "assets/products/gallery/hw-patch-cat8-flat-yellow/n8a02_-_n8a08-08.webp"
    ]
  },
  {
    "id": "hw-patch-cat8-flat-n8c04",
    "price": 135400,
    "name": "HOWELL Kabel Flat FTP CAT8 (N8C04)",
    "category": "patch-cable",
    "categoryName": "Patch Cable & Networking",
    "rating": 4.9,
    "reviewsCount": 88,
    "badge": "Cat8 40Gbps",
    "sku": "N8C04",
    "tagline": "Cat8 40Gbps | 3M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Flat FTP CAT8 (N8C04) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "3M"
      ],
      "colors": [
        "Yellow PVC"
      ]
    },
    "specs": {
      "SKU Code": "N8C04",
      "Spesifikasi": "3M",
      "Kategori": "Patch Cable & Networking",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Flat FTP CAT8 (N8C04) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/patch-cable/N8C04.webp",
    "gallery": [
      "assets/products/gallery/hw-patch-cat8-flat-n8c04/n8c04-01.webp",
      "assets/products/gallery/hw-patch-cat8-flat-n8c04/n8c04-02.webp",
      "assets/products/gallery/hw-patch-cat8-flat-n8c04/n8c04-03.webp",
      "assets/products/gallery/hw-patch-cat8-flat-n8c04/n8c04-04.webp",
      "assets/products/gallery/hw-patch-cat8-flat-n8c04/n8c04-05.webp",
      "assets/products/gallery/hw-patch-cat8-flat-n8c04/n8c04-06.webp",
      "assets/products/gallery/hw-patch-cat8-flat-n8c04/n8c04-07.webp",
      "assets/products/gallery/hw-patch-cat8-flat-n8c04/n8c04-08.webp"
    ]
  },
  {
    "id": "hw-patch-cat8-flat-n8d04",
    "price": 135400,
    "name": "HOWELL Kabel Flat FTP CAT8 (N8D04)",
    "category": "patch-cable",
    "categoryName": "Patch Cable & Networking",
    "rating": 4.9,
    "reviewsCount": 76,
    "badge": "Cat8 40Gbps",
    "sku": "N8D04",
    "tagline": "Cat8 40Gbps | 3M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Flat FTP CAT8 (N8D04) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "3M"
      ],
      "colors": [
        "Yellow PVC"
      ]
    },
    "specs": {
      "SKU Code": "N8D04",
      "Spesifikasi": "3M",
      "Kategori": "Patch Cable & Networking",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Flat FTP CAT8 (N8D04) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/patch-cable/N8D04.webp",
    "gallery": [
      "assets/products/gallery/hw-patch-cat8-flat-n8d04/n8d04-01.webp",
      "assets/products/gallery/hw-patch-cat8-flat-n8d04/n8d04-02.webp",
      "assets/products/gallery/hw-patch-cat8-flat-n8d04/n8d04-03.webp",
      "assets/products/gallery/hw-patch-cat8-flat-n8d04/n8d04-04.webp",
      "assets/products/gallery/hw-patch-cat8-flat-n8d04/n8d04-05.webp",
      "assets/products/gallery/hw-patch-cat8-flat-n8d04/n8d04-06.webp",
      "assets/products/gallery/hw-patch-cat8-flat-n8d04/n8d04-07.webp"
    ]
  },
  {
    "id": "hw-patch-cat8-sftp-black",
    "price": 93100,
    "name": "HOWELL Kabel SFTP CAT8 (N8B03 - N8B08)",
    "category": "patch-cable",
    "categoryName": "Patch Cable & Networking",
    "rating": 5,
    "reviewsCount": 162,
    "badge": "Cat8 40Gbps",
    "sku": "N8B03 - N8B08",
    "tagline": "Cat8 40Gbps | 1.5M, 2M, 3M, 5M, 10M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel SFTP CAT8 (N8B03 - N8B08) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "1.5M",
        "2M",
        "3M",
        "5M",
        "10M"
      ],
      "colors": [
        "Matte Black PVC"
      ]
    },
    "lengthSkuMap": {
      "1.5M": "N8B03",
      "2M": "N8B04",
      "3M": "N8B05",
      "5M": "N8B06",
      "10M": "N8B08"
    },
    "specs": {
      "SKU Code": "N8B03 - N8B08",
      "Spesifikasi": "1.5M, 2M, 3M, 5M, 10M",
      "Kategori": "Patch Cable & Networking",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel SFTP CAT8 (N8B03 - N8B08) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/patch-cable/N8B03 - N8B08.webp",
    "gallery": [
      "assets/products/gallery/hw-patch-cat8-sftp-black/n8b03_-_n8b08-01.webp",
      "assets/products/gallery/hw-patch-cat8-sftp-black/n8b03_-_n8b08-02.webp",
      "assets/products/gallery/hw-patch-cat8-sftp-black/n8b03_-_n8b08-03.webp",
      "assets/products/gallery/hw-patch-cat8-sftp-black/n8b03_-_n8b08-04.webp",
      "assets/products/gallery/hw-patch-cat8-sftp-black/n8b03_-_n8b08-05.webp",
      "assets/products/gallery/hw-patch-cat8-sftp-black/n8b03_-_n8b08-06.webp",
      "assets/products/gallery/hw-patch-cat8-sftp-black/n8b03_-_n8b08-07.webp",
      "assets/products/gallery/hw-patch-cat8-sftp-black/n8b03_-_n8b08-08.webp",
      "assets/products/gallery/hw-patch-cat8-sftp-black/n8b03_-_n8b08-09.webp",
      "assets/products/gallery/hw-patch-cat8-sftp-black/n8b03_-_n8b08-10.webp"
    ]
  },
  {
    "id": "hw-roll-cat6-utp",
    "price": 1049250,
    "name": "HOWELL Kabel Roll UTP CAT6 (305M) (N6101)",
    "category": "patch-cable",
    "categoryName": "Patch Cable & Networking",
    "rating": 4.9,
    "reviewsCount": 114,
    "badge": "Cat6 Gigabit",
    "sku": "N6101",
    "tagline": "Cat6 Gigabit | 305M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Roll UTP CAT6 (305M) (N6101) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "305M"
      ],
      "colors": [
        "Industrial Blue"
      ]
    },
    "specs": {
      "SKU Code": "N6101",
      "Spesifikasi": "305M",
      "Kategori": "Patch Cable & Networking",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Roll UTP CAT6 (305M) (N6101) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/patch-cable/N6101.webp",
    "gallery": [
      "assets/products/gallery/hw-roll-cat6-utp/n6101-01.webp",
      "assets/products/gallery/hw-roll-cat6-utp/n6101-02.webp",
      "assets/products/gallery/hw-roll-cat6-utp/n6101-03.webp",
      "assets/products/gallery/hw-roll-cat6-utp/n6101-04.webp",
      "assets/products/gallery/hw-roll-cat6-utp/n6101-05.webp",
      "assets/products/gallery/hw-roll-cat6-utp/n6101-06.webp",
      "assets/products/gallery/hw-roll-cat6-utp/n6101-07.webp"
    ]
  },
  {
    "id": "hw-roll-cat6-ftp",
    "price": 1289550,
    "name": "HOWELL Kabel Roll FTP CAT6 (305M) (N6201)",
    "category": "patch-cable",
    "categoryName": "Patch Cable & Networking",
    "rating": 5,
    "reviewsCount": 96,
    "badge": "Cat6 Gigabit",
    "sku": "N6201",
    "tagline": "Cat6 Gigabit | 305M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Roll FTP CAT6 (305M) (N6201) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "305M"
      ],
      "colors": [
        "Black"
      ]
    },
    "specs": {
      "SKU Code": "N6201",
      "Spesifikasi": "305M",
      "Kategori": "Patch Cable & Networking",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Roll FTP CAT6 (305M) (N6201) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/patch-cable/N6201.webp",
    "gallery": [
      "assets/products/gallery/hw-roll-cat6-ftp/n6201-01.webp",
      "assets/products/gallery/hw-roll-cat6-ftp/n6201-02.webp",
      "assets/products/gallery/hw-roll-cat6-ftp/n6201-03.webp",
      "assets/products/gallery/hw-roll-cat6-ftp/n6201-04.webp",
      "assets/products/gallery/hw-roll-cat6-ftp/n6201-05.webp"
    ]
  },
  {
    "id": "hw-conn-cat6-utp",
    "price": 93100,
    "name": "HOWELL Connector RJ45 CAT6 UTP (pack 50PCS) (RC01)",
    "category": "patch-cable",
    "categoryName": "Patch Cable & Networking",
    "rating": 4.8,
    "reviewsCount": 205,
    "badge": "Cat6 Gigabit",
    "sku": "RC01",
    "tagline": "Cat6 Gigabit | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Connector RJ45 CAT6 UTP (pack 50PCS) (RC01) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "50 Pack"
      ],
      "colors": [
        "Transparent"
      ]
    },
    "specs": {
      "SKU Code": "RC01",
      "Spesifikasi": "Standard",
      "Kategori": "Patch Cable & Networking",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Connector RJ45 CAT6 UTP (pack 50PCS) (RC01) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/patch-cable/RC01.webp",
    "gallery": [
      "assets/products/gallery/hw-conn-cat6-utp/rc01-01.webp",
      "assets/products/gallery/hw-conn-cat6-utp/rc01-02.webp",
      "assets/products/gallery/hw-conn-cat6-utp/rc01-03.webp",
      "assets/products/gallery/hw-conn-cat6-utp/rc01-04.webp",
      "assets/products/gallery/hw-conn-cat6-utp/rc01-05.webp",
      "assets/products/gallery/hw-conn-cat6-utp/rc01-06.webp",
      "assets/products/gallery/hw-conn-cat6-utp/rc01-07.webp",
      "assets/products/gallery/hw-conn-cat6-utp/rc01-08.webp"
    ]
  },
  {
    "id": "hw-conn-cat6-ftp",
    "price": 138800,
    "name": "HOWELL Connector RJ45 CAT6 FTP (pack 50PCS) (RC02)",
    "category": "patch-cable",
    "categoryName": "Patch Cable & Networking",
    "rating": 4.9,
    "reviewsCount": 178,
    "badge": "Cat6 Gigabit",
    "sku": "RC02",
    "tagline": "Cat6 Gigabit | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Connector RJ45 CAT6 FTP (pack 50PCS) (RC02) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "50 Pack"
      ],
      "colors": [
        "Silver Metal"
      ]
    },
    "specs": {
      "SKU Code": "RC02",
      "Spesifikasi": "Standard",
      "Kategori": "Patch Cable & Networking",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Connector RJ45 CAT6 FTP (pack 50PCS) (RC02) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/patch-cable/RC02.webp",
    "gallery": [
      "assets/products/gallery/hw-conn-cat6-ftp/rc02-01.webp",
      "assets/products/gallery/hw-conn-cat6-ftp/rc02-02.webp",
      "assets/products/gallery/hw-conn-cat6-ftp/rc02-03.webp",
      "assets/products/gallery/hw-conn-cat6-ftp/rc02-04.webp",
      "assets/products/gallery/hw-conn-cat6-ftp/rc02-05.webp",
      "assets/products/gallery/hw-conn-cat6-ftp/rc02-06.webp",
      "assets/products/gallery/hw-conn-cat6-ftp/rc02-07.webp",
      "assets/products/gallery/hw-conn-cat6-ftp/rc02-08.webp"
    ]
  },
  {
    "id": "hw-hdmi-4k-gold-h0103",
    "price": 39100,
    "name": "HOWELL Kabel HDMI - HDMI 4K (H0103 - H0110)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 540,
    "badge": "HDMI 4K",
    "sku": "H0103 - H0110",
    "tagline": "HDMI 4K | 1.5M, 2M, 3M, 5M, 10M, 15M, 20M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI 4K (H0103 - H0110) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "1.5M",
        "2M",
        "3M",
        "5M",
        "10M",
        "15M",
        "20M"
      ],
      "colors": [
        "Black PVC"
      ]
    },
    "lengthSkuMap": {
      "1.5M": "H0103",
      "2M": "H0104",
      "3M": "H0105",
      "5M": "H0106",
      "10M": "H0108",
      "15M": "H0109",
      "20M": "H0110"
    },
    "specs": {
      "SKU Code": "H0103 - H0110",
      "Spesifikasi": "1.5M, 2M, 3M, 5M, 10M, 15M, 20M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI 4K (H0103 - H0110) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H0103 - H0110.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-4k-gold-h0103/h0103_-_h0110-01.webp",
      "assets/products/gallery/hw-hdmi-4k-gold-h0103/h0103_-_h0110-02.webp",
      "assets/products/gallery/hw-hdmi-4k-gold-h0103/h0103_-_h0110-03.webp",
      "assets/products/gallery/hw-hdmi-4k-gold-h0103/h0103_-_h0110-04.webp",
      "assets/products/gallery/hw-hdmi-4k-gold-h0103/h0103_-_h0110-05.webp",
      "assets/products/gallery/hw-hdmi-4k-gold-h0103/h0103_-_h0110-06.webp",
      "assets/products/gallery/hw-hdmi-4k-gold-h0103/h0103_-_h0110-07.webp",
      "assets/products/gallery/hw-hdmi-4k-gold-h0103/h0103_-_h0110-08.webp"
    ]
  },
  {
    "id": "hw-hdmi-4k-gold-h0203",
    "price": 62650,
    "name": "HOWELL Kabel HDMI - HDMI 4K Premium Gold (H0203 - H0210)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 420,
    "badge": "HDMI 4K",
    "sku": "H0203 - H0210",
    "tagline": "HDMI 4K | 1.5M, 2M, 3M, 5M, 10M, 15M, 20M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI 4K Premium Gold (H0203 - H0210) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "1.5M",
        "2M",
        "3M",
        "5M",
        "10M",
        "15M",
        "20M"
      ],
      "colors": [
        "Gold Casing"
      ]
    },
    "lengthSkuMap": {
      "1.5M": "H0203",
      "2M": "H0204",
      "3M": "H0205",
      "5M": "H0206",
      "10M": "H0208",
      "15M": "H0209",
      "20M": "H0210"
    },
    "specs": {
      "SKU Code": "H0203 - H0210",
      "Spesifikasi": "1.5M, 2M, 3M, 5M, 10M, 15M, 20M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI 4K Premium Gold (H0203 - H0210) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H0203 - H0210.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-4k-gold-h0203/h0203_-_h0210-01.webp",
      "assets/products/gallery/hw-hdmi-4k-gold-h0203/h0203_-_h0210-02.webp",
      "assets/products/gallery/hw-hdmi-4k-gold-h0203/h0203_-_h0210-03.webp",
      "assets/products/gallery/hw-hdmi-4k-gold-h0203/h0203_-_h0210-04.webp",
      "assets/products/gallery/hw-hdmi-4k-gold-h0203/h0203_-_h0210-05.webp",
      "assets/products/gallery/hw-hdmi-4k-gold-h0203/h0203_-_h0210-06.webp",
      "assets/products/gallery/hw-hdmi-4k-gold-h0203/h0203_-_h0210-07.webp",
      "assets/products/gallery/hw-hdmi-4k-gold-h0203/h0203_-_h0210-08.webp"
    ]
  },
  {
    "id": "hw-hdmi-4k-core-h0303",
    "price": 85500,
    "name": "HOWELL Kabel HDMI - HDMI 4K Premium Core (H0303 - H0310)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 5,
    "reviewsCount": 310,
    "badge": "HDMI 4K",
    "sku": "H0303 - H0310",
    "tagline": "HDMI 4K | 1.5M, 2M, 3M, 5M, 10M, 15M, 20M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI 4K Premium Core (H0303 - H0310) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "1.5M",
        "2M",
        "3M",
        "5M",
        "10M",
        "15M",
        "20M"
      ],
      "colors": [
        "Black PVC"
      ]
    },
    "lengthSkuMap": {
      "1.5M": "H0303",
      "2M": "H0304",
      "3M": "H0305",
      "5M": "H0306",
      "10M": "H0308",
      "15M": "H0309",
      "20M": "H0310"
    },
    "specs": {
      "SKU Code": "H0303 - H0310",
      "Spesifikasi": "1.5M, 2M, 3M, 5M, 10M, 15M, 20M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI 4K Premium Core (H0303 - H0310) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H0303 - H0310.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-4k-core-h0303/h0303_-_h0310-01.webp",
      "assets/products/gallery/hw-hdmi-4k-core-h0303/h0303_-_h0310-02.webp",
      "assets/products/gallery/hw-hdmi-4k-core-h0303/h0303_-_h0310-03.webp",
      "assets/products/gallery/hw-hdmi-4k-core-h0303/h0303_-_h0310-04.webp",
      "assets/products/gallery/hw-hdmi-4k-core-h0303/h0303_-_h0310-05.webp",
      "assets/products/gallery/hw-hdmi-4k-core-h0303/h0303_-_h0310-06.webp",
      "assets/products/gallery/hw-hdmi-4k-core-h0303/h0303_-_h0310-07.webp",
      "assets/products/gallery/hw-hdmi-4k-core-h0303/h0303_-_h0310-08.webp"
    ]
  },
  {
    "id": "hw-hdmi-8k-gold-h0403",
    "price": 114250,
    "name": "HOWELL Kabel HDMI - HDMI 8K Ultra Gold (H0403 - H0408)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 5,
    "reviewsCount": 380,
    "badge": "HDMI 8K",
    "sku": "H0403 - H0408",
    "tagline": "HDMI 8K | 1.5M, 2M, 3M, 5M, 10M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI 8K Ultra Gold (H0403 - H0408) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "1.5M",
        "2M",
        "3M",
        "5M",
        "10M"
      ],
      "colors": [
        "Ultra Gold Casing"
      ]
    },
    "lengthSkuMap": {
      "1.5M": "H0403",
      "2M": "H0404",
      "3M": "H0405",
      "5M": "H0406",
      "10M": "H0408"
    },
    "specs": {
      "SKU Code": "H0403 - H0408",
      "Spesifikasi": "1.5M, 2M, 3M, 5M, 10M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI 8K Ultra Gold (H0403 - H0408) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H0403 - H0408.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-8k-gold-h0403/h0403_-_h0408-01.webp",
      "assets/products/gallery/hw-hdmi-8k-gold-h0403/h0403_-_h0408-02.webp",
      "assets/products/gallery/hw-hdmi-8k-gold-h0403/h0403_-_h0408-03.webp",
      "assets/products/gallery/hw-hdmi-8k-gold-h0403/h0403_-_h0408-04.webp",
      "assets/products/gallery/hw-hdmi-8k-gold-h0403/h0403_-_h0408-05.webp",
      "assets/products/gallery/hw-hdmi-8k-gold-h0403/h0403_-_h0408-06.webp",
      "assets/products/gallery/hw-hdmi-8k-gold-h0403/h0403_-_h0408-07.webp",
      "assets/products/gallery/hw-hdmi-8k-gold-h0403/h0403_-_h0408-08.webp"
    ]
  },
  {
    "id": "hw-hdmi-8k-core-h0503",
    "price": 126950,
    "name": "HOWELL Kabel HDMI - HDMI 8K Ultra Core (H0503 - H0508)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 5,
    "reviewsCount": 290,
    "badge": "HDMI 8K",
    "sku": "H0503 - H0508",
    "tagline": "HDMI 8K | 1.5M, 2M, 3M, 5M, 10M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI 8K Ultra Core (H0503 - H0508) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "1.5M",
        "2M",
        "3M",
        "5M",
        "10M"
      ],
      "colors": [
        "Black PVC"
      ]
    },
    "lengthSkuMap": {
      "1.5M": "H0503",
      "2M": "H0504",
      "3M": "H0505",
      "5M": "H0506",
      "10M": "H0508"
    },
    "specs": {
      "SKU Code": "H0503 - H0508",
      "Spesifikasi": "1.5M, 2M, 3M, 5M, 10M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI 8K Ultra Core (H0503 - H0508) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H0503 - H0507.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-8k-core-h0503/h0503_-_h0508-01.webp",
      "assets/products/gallery/hw-hdmi-8k-core-h0503/h0503_-_h0508-02.webp",
      "assets/products/gallery/hw-hdmi-8k-core-h0503/h0503_-_h0508-03.webp",
      "assets/products/gallery/hw-hdmi-8k-core-h0503/h0503_-_h0508-04.webp",
      "assets/products/gallery/hw-hdmi-8k-core-h0503/h0503_-_h0508-05.webp",
      "assets/products/gallery/hw-hdmi-8k-core-h0503/h0503_-_h0508-06.webp",
      "assets/products/gallery/hw-hdmi-8k-core-h0503/h0503_-_h0508-07.webp",
      "assets/products/gallery/hw-hdmi-8k-core-h0503/h0503_-_h0508-08.webp"
    ]
  },
  {
    "id": "hw-hdmi-fo-8k-h0601",
    "price": 770000,
    "name": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H0601 - H0612)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 5,
    "reviewsCount": 210,
    "badge": "HDMI Fiber 8K",
    "sku": "H0601 - H0612",
    "tagline": "HDMI Fiber 8K | 10M, 15M, 20M, 25M, 30M, 40M, 50M, 60M, 80M, 100M, 150M, 200M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI FO 8K Ultra (H0601 - H0612) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "10M",
        "15M",
        "20M",
        "25M",
        "30M",
        "40M",
        "50M",
        "60M",
        "80M",
        "100M",
        "150M",
        "200M"
      ],
      "colors": [
        "Aluminum Gold"
      ]
    },
    "lengthSkuMap": {
      "10M": "H0601",
      "15M": "H0602",
      "20M": "H0603",
      "25M": "H0604",
      "30M": "H0605",
      "40M": "H0606",
      "50M": "H0607",
      "60M": "H0608",
      "80M": "H0609",
      "100M": "H0610",
      "150M": "H0611",
      "200M": "H0612"
    },
    "specs": {
      "SKU Code": "H0601 - H0612",
      "Spesifikasi": "10M, 15M, 20M, 25M, 30M, 40M, 50M, 60M, 80M, 100M, 150M, 200M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H0601 - H0612) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H0601 - H0612.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-fo-8k-h0601/h0601_-_h0612-01.webp",
      "assets/products/gallery/hw-hdmi-fo-8k-h0601/h0601_-_h0612-02.webp",
      "assets/products/gallery/hw-hdmi-fo-8k-h0601/h0601_-_h0612-03.webp",
      "assets/products/gallery/hw-hdmi-fo-8k-h0601/h0601_-_h0612-04.webp",
      "assets/products/gallery/hw-hdmi-fo-8k-h0601/h0601_-_h0612-05.webp",
      "assets/products/gallery/hw-hdmi-fo-8k-h0601/h0601_-_h0612-06.webp",
      "assets/products/gallery/hw-hdmi-fo-8k-h0601/h0601_-_h0612-07.webp",
      "assets/products/gallery/hw-hdmi-fo-8k-h0601/h0601_-_h0612-08.webp",
      "assets/products/gallery/hw-hdmi-fo-8k-h0601/h0601_-_h0612-09.webp"
    ]
  },
  {
    "id": "hw-hdmi-4k-slim-h0703",
    "price": 62650,
    "name": "HOWELL Kabel HDMI - HDMI 4K (slim) (H0703)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.8,
    "reviewsCount": 140,
    "badge": "HDMI 4K",
    "sku": "H0703",
    "tagline": "HDMI 4K | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI 4K (slim) (H0703) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Black PVC"
      ]
    },
    "specs": {
      "SKU Code": "H0703",
      "Spesifikasi": "2M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI 4K (slim) (H0703) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H0703.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-4k-slim-h0703/h0703-01.webp",
      "assets/products/gallery/hw-hdmi-4k-slim-h0703/h0703-02.webp",
      "assets/products/gallery/hw-hdmi-4k-slim-h0703/h0703-03.webp",
      "assets/products/gallery/hw-hdmi-4k-slim-h0703/h0703-04.webp",
      "assets/products/gallery/hw-hdmi-4k-slim-h0703/h0703-05.webp",
      "assets/products/gallery/hw-hdmi-4k-slim-h0703/h0703-06.webp"
    ]
  },
  {
    "id": "hw-hdmi-4k-90d-h0803",
    "price": 62650,
    "name": "HOWELL Kabel HDMI - HDMI 4K 90D (H0803)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 165,
    "badge": "HDMI 4K",
    "sku": "H0803",
    "tagline": "HDMI 4K | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI 4K 90D (H0803) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Black PVC"
      ]
    },
    "specs": {
      "SKU Code": "H0803",
      "Spesifikasi": "2M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI 4K 90D (H0803) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H0803.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-4k-90d-h0803/h0803-01.webp",
      "assets/products/gallery/hw-hdmi-4k-90d-h0803/h0803-02.webp",
      "assets/products/gallery/hw-hdmi-4k-90d-h0803/h0803-03.webp",
      "assets/products/gallery/hw-hdmi-4k-90d-h0803/h0803-04.webp",
      "assets/products/gallery/hw-hdmi-4k-90d-h0803/h0803-05.webp"
    ]
  },
  {
    "id": "hw-hdmi-4k-braid-h0903",
    "price": 62650,
    "name": "HOWELL Kabel HDMI - HDMI 4K (slim) (H0903)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 155,
    "badge": "HDMI 4K",
    "sku": "H0903",
    "tagline": "HDMI 4K | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI 4K (slim) (H0903) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Grey Nylon Braid"
      ]
    },
    "specs": {
      "SKU Code": "H0903",
      "Spesifikasi": "2M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI 4K (slim) (H0903) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H0903.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-4k-braid-h0903/h0903-01.webp",
      "assets/products/gallery/hw-hdmi-4k-braid-h0903/h0903-02.webp",
      "assets/products/gallery/hw-hdmi-4k-braid-h0903/h0903-03.webp",
      "assets/products/gallery/hw-hdmi-4k-braid-h0903/h0903-04.webp",
      "assets/products/gallery/hw-hdmi-4k-braid-h0903/h0903-05.webp",
      "assets/products/gallery/hw-hdmi-4k-braid-h0903/h0903-06.webp"
    ]
  },
  {
    "id": "hw-hdmi-4k-flat-h1003",
    "price": 96500,
    "name": "HOWELL Kabel HDMI - HDMI 8K (slim) (H1003)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 130,
    "badge": "HDMI 8K",
    "sku": "H1003",
    "tagline": "HDMI 8K | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI 8K (slim) (H1003) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Matte Black"
      ]
    },
    "specs": {
      "SKU Code": "H1003",
      "Spesifikasi": "2M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI 8K (slim) (H1003) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H1003.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-4k-flat-h1003/h1003-01.webp",
      "assets/products/gallery/hw-hdmi-4k-flat-h1003/h1003-02.webp",
      "assets/products/gallery/hw-hdmi-4k-flat-h1003/h1003-03.webp",
      "assets/products/gallery/hw-hdmi-4k-flat-h1003/h1003-04.webp",
      "assets/products/gallery/hw-hdmi-4k-flat-h1003/h1003-05.webp",
      "assets/products/gallery/hw-hdmi-4k-flat-h1003/h1003-06.webp"
    ]
  },
  {
    "id": "hw-hdmi-4k-zinc-h1103",
    "price": 96500,
    "name": "HOWELL Kabel HDMI - HDMI 8K (slim) (H1103)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 5,
    "reviewsCount": 142,
    "badge": "HDMI 8K",
    "sku": "H1103",
    "tagline": "HDMI 8K | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI 8K (slim) (H1103) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Space Grey Metal"
      ]
    },
    "specs": {
      "SKU Code": "H1103",
      "Spesifikasi": "2M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI 8K (slim) (H1103) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H1103.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-4k-zinc-h1103/h1103-01.webp",
      "assets/products/gallery/hw-hdmi-4k-zinc-h1103/h1103-02.webp",
      "assets/products/gallery/hw-hdmi-4k-zinc-h1103/h1103-03.webp",
      "assets/products/gallery/hw-hdmi-4k-zinc-h1103/h1103-04.webp",
      "assets/products/gallery/hw-hdmi-4k-zinc-h1103/h1103-05.webp",
      "assets/products/gallery/hw-hdmi-4k-zinc-h1103/h1103-06.webp"
    ]
  },
  {
    "id": "hw-hdmi-4k-hd-h1303",
    "price": 96500,
    "name": "HOWELL Kabel HDMI - HDMI 8K (slim) (H1303)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 128,
    "badge": "HDMI 8K",
    "sku": "H1303",
    "tagline": "HDMI 8K | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI 8K (slim) (H1303) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Black Armor"
      ]
    },
    "specs": {
      "SKU Code": "H1303",
      "Spesifikasi": "2M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI 8K (slim) (H1303) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H1303.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-4k-hd-h1303/h1303-01.webp",
      "assets/products/gallery/hw-hdmi-4k-hd-h1303/h1303-02.webp",
      "assets/products/gallery/hw-hdmi-4k-hd-h1303/h1303-03.webp",
      "assets/products/gallery/hw-hdmi-4k-hd-h1303/h1303-04.webp",
      "assets/products/gallery/hw-hdmi-4k-hd-h1303/h1303-05.webp",
      "assets/products/gallery/hw-hdmi-4k-hd-h1303/h1303-06.webp"
    ]
  },
  {
    "id": "hw-hdmi-4k-short-h1401",
    "price": 106650,
    "name": "HOWELL Kabel HDMI - HDMI 8K Extension (H1401)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.8,
    "reviewsCount": 115,
    "badge": "HDMI 8K",
    "sku": "H1401",
    "tagline": "HDMI 8K | 50CM | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI 8K Extension (H1401) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "50CM"
      ],
      "colors": [
        "Black PVC"
      ]
    },
    "specs": {
      "SKU Code": "H1401",
      "Spesifikasi": "50CM",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI 8K Extension (H1401) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H1401.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-4k-short-h1401/h1401-01.webp",
      "assets/products/gallery/hw-hdmi-4k-short-h1401/h1401-02.webp",
      "assets/products/gallery/hw-hdmi-4k-short-h1401/h1401-03.webp",
      "assets/products/gallery/hw-hdmi-4k-short-h1401/h1401-04.webp",
      "assets/products/gallery/hw-hdmi-4k-short-h1401/h1401-05.webp",
      "assets/products/gallery/hw-hdmi-4k-short-h1401/h1401-06.webp",
      "assets/products/gallery/hw-hdmi-4k-short-h1401/h1401-07.webp"
    ]
  },
  {
    "id": "hw-hdmi-4k-alu-h1603",
    "price": 96500,
    "name": "HOWELL Kabel HDMI - HDMI 8K (H1603)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 135,
    "badge": "HDMI 8K",
    "sku": "H1603",
    "tagline": "HDMI 8K | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI 8K (H1603) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Silver Aluminum"
      ]
    },
    "specs": {
      "SKU Code": "H1603",
      "Spesifikasi": "2M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI 8K (H1603) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H1603.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-4k-alu-h1603/h1603-01.webp",
      "assets/products/gallery/hw-hdmi-4k-alu-h1603/h1603-02.webp",
      "assets/products/gallery/hw-hdmi-4k-alu-h1603/h1603-03.webp",
      "assets/products/gallery/hw-hdmi-4k-alu-h1603/h1603-04.webp",
      "assets/products/gallery/hw-hdmi-4k-alu-h1603/h1603-05.webp",
      "assets/products/gallery/hw-hdmi-4k-alu-h1603/h1603-06.webp"
    ]
  },
  {
    "id": "hw-hdmi-4k-goldpins-h1703",
    "price": 62650,
    "name": "HOWELL Kabel HDMI - HDMI 4K (slim) (H1703)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 160,
    "badge": "HDMI 4K",
    "sku": "H1703",
    "tagline": "HDMI 4K | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI 4K (slim) (H1703) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Black"
      ]
    },
    "specs": {
      "SKU Code": "H1703",
      "Spesifikasi": "2M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI 4K (slim) (H1703) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H1703.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-4k-goldpins-h1703/h1703-01.webp",
      "assets/products/gallery/hw-hdmi-4k-goldpins-h1703/h1703-02.webp",
      "assets/products/gallery/hw-hdmi-4k-goldpins-h1703/h1703-03.webp",
      "assets/products/gallery/hw-hdmi-4k-goldpins-h1703/h1703-04.webp",
      "assets/products/gallery/hw-hdmi-4k-goldpins-h1703/h1703-05.webp",
      "assets/products/gallery/hw-hdmi-4k-goldpins-h1703/h1703-06.webp",
      "assets/products/gallery/hw-hdmi-4k-goldpins-h1703/h1703-07.webp"
    ]
  },
  {
    "id": "hw-hdmi-4k-hdr-h1803",
    "price": 96500,
    "name": "HOWELL Kabel HDMI - HDMI 8K (H1803)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 144,
    "badge": "HDMI 8K",
    "sku": "H1803",
    "tagline": "HDMI 8K | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI 8K (H1803) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Dark Grey"
      ]
    },
    "specs": {
      "SKU Code": "H1803",
      "Spesifikasi": "2M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI 8K (H1803) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H1803.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-4k-hdr-h1803/h1803-01.webp",
      "assets/products/gallery/hw-hdmi-4k-hdr-h1803/h1803-02.webp",
      "assets/products/gallery/hw-hdmi-4k-hdr-h1803/h1803-03.webp",
      "assets/products/gallery/hw-hdmi-4k-hdr-h1803/h1803-04.webp",
      "assets/products/gallery/hw-hdmi-4k-hdr-h1803/h1803-05.webp",
      "assets/products/gallery/hw-hdmi-4k-hdr-h1803/h1803-06.webp",
      "assets/products/gallery/hw-hdmi-4k-hdr-h1803/h1803-07.webp"
    ]
  },
  {
    "id": "hw-hdmi-4k-port-h2001",
    "price": 103250,
    "name": "HOWELL Kabel HDMI - HDMI 4K (spring) (H2001)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.8,
    "reviewsCount": 108,
    "badge": "HDMI 4K",
    "sku": "H2001",
    "tagline": "HDMI 4K | 1.5M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI 4K (spring) (H2001) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "1.5M"
      ],
      "colors": [
        "Black PVC"
      ]
    },
    "specs": {
      "SKU Code": "H2001",
      "Spesifikasi": "1.5M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI 4K (spring) (H2001) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H2001.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-4k-port-h2001/h2001-01.webp",
      "assets/products/gallery/hw-hdmi-4k-port-h2001/h2001-02.webp",
      "assets/products/gallery/hw-hdmi-4k-port-h2001/h2001-03.webp",
      "assets/products/gallery/hw-hdmi-4k-port-h2001/h2001-04.webp",
      "assets/products/gallery/hw-hdmi-4k-port-h2001/h2001-05.webp",
      "assets/products/gallery/hw-hdmi-4k-port-h2001/h2001-06.webp"
    ]
  },
  {
    "id": "hw-hdmi-4k-studio-h2103",
    "price": 66000,
    "name": "HOWELL Kabel HDMI - HDMI 4K Ektension (slim) (H2103)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 5,
    "reviewsCount": 122,
    "badge": "HDMI 4K",
    "sku": "H2103",
    "tagline": "HDMI 4K | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI 4K Ektension (slim) (H2103) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Matte Black"
      ]
    },
    "specs": {
      "SKU Code": "H2103",
      "Spesifikasi": "2M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI 4K Ektension (slim) (H2103) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H2103.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-4k-studio-h2103/h2103-01.webp",
      "assets/products/gallery/hw-hdmi-4k-studio-h2103/h2103-02.webp",
      "assets/products/gallery/hw-hdmi-4k-studio-h2103/h2103-03.webp",
      "assets/products/gallery/hw-hdmi-4k-studio-h2103/h2103-04.webp",
      "assets/products/gallery/hw-hdmi-4k-studio-h2103/h2103-05.webp",
      "assets/products/gallery/hw-hdmi-4k-studio-h2103/h2103-06.webp",
      "assets/products/gallery/hw-hdmi-4k-studio-h2103/h2103-07.webp"
    ]
  },
  {
    "id": "hw-hdmi-8k-pro-h2303",
    "price": 913850,
    "name": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H2303)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 5,
    "reviewsCount": 180,
    "badge": "HDMI Fiber 8K",
    "sku": "H2303",
    "tagline": "HDMI Fiber 8K | 20M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI FO 8K Ultra (H2303) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "20M"
      ],
      "colors": [
        "Space Grey"
      ]
    },
    "specs": {
      "SKU Code": "H2303",
      "Spesifikasi": "20M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H2303) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H2303.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-8k-pro-h2303/h2303-01.webp",
      "assets/products/gallery/hw-hdmi-8k-pro-h2303/h2303-02.webp",
      "assets/products/gallery/hw-hdmi-8k-pro-h2303/h2303-03.webp",
      "assets/products/gallery/hw-hdmi-8k-pro-h2303/h2303-04.webp",
      "assets/products/gallery/hw-hdmi-8k-pro-h2303/h2303-05.webp",
      "assets/products/gallery/hw-hdmi-8k-pro-h2303/h2303-06.webp",
      "assets/products/gallery/hw-hdmi-8k-pro-h2303/h2303-07.webp"
    ]
  },
  {
    "id": "hw-hdmi-8k-braid-h2403",
    "price": 913850,
    "name": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H2403)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 5,
    "reviewsCount": 165,
    "badge": "HDMI Fiber 8K",
    "sku": "H2403",
    "tagline": "HDMI Fiber 8K | 20M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI FO 8K Ultra (H2403) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "20M"
      ],
      "colors": [
        "Black/Silver Braid"
      ]
    },
    "specs": {
      "SKU Code": "H2403",
      "Spesifikasi": "20M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H2403) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H2403.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-8k-braid-h2403/h2403-01.webp",
      "assets/products/gallery/hw-hdmi-8k-braid-h2403/h2403-02.webp",
      "assets/products/gallery/hw-hdmi-8k-braid-h2403/h2403-03.webp",
      "assets/products/gallery/hw-hdmi-8k-braid-h2403/h2403-04.webp",
      "assets/products/gallery/hw-hdmi-8k-braid-h2403/h2403-05.webp",
      "assets/products/gallery/hw-hdmi-8k-braid-h2403/h2403-06.webp",
      "assets/products/gallery/hw-hdmi-8k-braid-h2403/h2403-07.webp"
    ]
  },
  {
    "id": "hw-hdmi-8k-slim-h2503",
    "price": 913850,
    "name": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H2503)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 138,
    "badge": "HDMI Fiber 8K",
    "sku": "H2503",
    "tagline": "HDMI Fiber 8K | 20M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI FO 8K Ultra (H2503) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "20M"
      ],
      "colors": [
        "Matte Black"
      ]
    },
    "specs": {
      "SKU Code": "H2503",
      "Spesifikasi": "20M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H2503) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H2503.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-8k-slim-h2503/h2503-01.webp",
      "assets/products/gallery/hw-hdmi-8k-slim-h2503/h2503-02.webp",
      "assets/products/gallery/hw-hdmi-8k-slim-h2503/h2503-03.webp",
      "assets/products/gallery/hw-hdmi-8k-slim-h2503/h2503-04.webp",
      "assets/products/gallery/hw-hdmi-8k-slim-h2503/h2503-05.webp",
      "assets/products/gallery/hw-hdmi-8k-slim-h2503/h2503-06.webp",
      "assets/products/gallery/hw-hdmi-8k-slim-h2503/h2503-07.webp"
    ]
  },
  {
    "id": "hw-hdmi-8k-earc-h2603",
    "price": 913850,
    "name": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H2603)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 5,
    "reviewsCount": 172,
    "badge": "HDMI Fiber 8K",
    "sku": "H2603",
    "tagline": "HDMI Fiber 8K | 20M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI FO 8K Ultra (H2603) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "20M"
      ],
      "colors": [
        "Charcoal Grey"
      ]
    },
    "specs": {
      "SKU Code": "H2603",
      "Spesifikasi": "20M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H2603) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H2603.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-8k-earc-h2603/h2603-01.webp",
      "assets/products/gallery/hw-hdmi-8k-earc-h2603/h2603-02.webp",
      "assets/products/gallery/hw-hdmi-8k-earc-h2603/h2603-03.webp",
      "assets/products/gallery/hw-hdmi-8k-earc-h2603/h2603-04.webp",
      "assets/products/gallery/hw-hdmi-8k-earc-h2603/h2603-05.webp",
      "assets/products/gallery/hw-hdmi-8k-earc-h2603/h2603-06.webp"
    ]
  },
  {
    "id": "hw-hdmi-4k-multi-h2703",
    "price": 913850,
    "name": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H2703)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 119,
    "badge": "HDMI Fiber 8K",
    "sku": "H2703",
    "tagline": "HDMI Fiber 8K | 20M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI FO 8K Ultra (H2703) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "20M"
      ],
      "colors": [
        "Black"
      ]
    },
    "specs": {
      "SKU Code": "H2703",
      "Spesifikasi": "20M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H2703) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H2703.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-4k-multi-h2703/h2703-01.webp",
      "assets/products/gallery/hw-hdmi-4k-multi-h2703/h2703-02.webp",
      "assets/products/gallery/hw-hdmi-4k-multi-h2703/h2703-03.webp",
      "assets/products/gallery/hw-hdmi-4k-multi-h2703/h2703-04.webp",
      "assets/products/gallery/hw-hdmi-4k-multi-h2703/h2703-05.webp",
      "assets/products/gallery/hw-hdmi-4k-multi-h2703/h2703-06.webp",
      "assets/products/gallery/hw-hdmi-4k-multi-h2703/h2703-07.webp"
    ]
  },
  {
    "id": "hw-hdmi-4k-carbon-h2803",
    "price": 913850,
    "name": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H2803)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 5,
    "reviewsCount": 140,
    "badge": "HDMI Fiber 8K",
    "sku": "H2803",
    "tagline": "HDMI Fiber 8K | 20M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI FO 8K Ultra (H2803) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "20M"
      ],
      "colors": [
        "Carbon Black"
      ]
    },
    "specs": {
      "SKU Code": "H2803",
      "Spesifikasi": "20M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H2803) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H2803.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-4k-carbon-h2803/h2803-01.webp",
      "assets/products/gallery/hw-hdmi-4k-carbon-h2803/h2803-02.webp",
      "assets/products/gallery/hw-hdmi-4k-carbon-h2803/h2803-03.webp",
      "assets/products/gallery/hw-hdmi-4k-carbon-h2803/h2803-04.webp",
      "assets/products/gallery/hw-hdmi-4k-carbon-h2803/h2803-05.webp",
      "assets/products/gallery/hw-hdmi-4k-carbon-h2803/h2803-06.webp",
      "assets/products/gallery/hw-hdmi-4k-carbon-h2803/h2803-07.webp"
    ]
  },
  {
    "id": "hw-hdmi-4k-cotton-h2903",
    "price": 1218500,
    "name": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H2903)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 126,
    "badge": "HDMI Fiber 8K",
    "sku": "H2903",
    "tagline": "HDMI Fiber 8K | 20M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI FO 8K Ultra (H2903) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "20M"
      ],
      "colors": [
        "Grey Cotton"
      ]
    },
    "specs": {
      "SKU Code": "H2903",
      "Spesifikasi": "20M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H2903) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H2903.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-4k-cotton-h2903/h2903-01.webp",
      "assets/products/gallery/hw-hdmi-4k-cotton-h2903/h2903-02.webp",
      "assets/products/gallery/hw-hdmi-4k-cotton-h2903/h2903-03.webp",
      "assets/products/gallery/hw-hdmi-4k-cotton-h2903/h2903-04.webp",
      "assets/products/gallery/hw-hdmi-4k-cotton-h2903/h2903-05.webp",
      "assets/products/gallery/hw-hdmi-4k-cotton-h2903/h2903-06.webp",
      "assets/products/gallery/hw-hdmi-4k-cotton-h2903/h2903-07.webp"
    ]
  },
  {
    "id": "hw-hdmi-8k-game-h3003",
    "price": 913850,
    "name": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H3003)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 5,
    "reviewsCount": 188,
    "badge": "HDMI Fiber 8K",
    "sku": "H3003",
    "tagline": "HDMI Fiber 8K | 20M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI FO 8K Ultra (H3003) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "20M"
      ],
      "colors": [
        "Cyber Black"
      ]
    },
    "specs": {
      "SKU Code": "H3003",
      "Spesifikasi": "20M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H3003) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H3003.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-8k-game-h3003/h3003-01.webp",
      "assets/products/gallery/hw-hdmi-8k-game-h3003/h3003-02.webp",
      "assets/products/gallery/hw-hdmi-8k-game-h3003/h3003-03.webp",
      "assets/products/gallery/hw-hdmi-8k-game-h3003/h3003-04.webp",
      "assets/products/gallery/hw-hdmi-8k-game-h3003/h3003-05.webp",
      "assets/products/gallery/hw-hdmi-8k-game-h3003/h3003-06.webp",
      "assets/products/gallery/hw-hdmi-8k-game-h3003/h3003-07.webp"
    ]
  },
  {
    "id": "hw-hdmi-4k-tangle-h3103",
    "price": 2936200,
    "name": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H3103)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.8,
    "reviewsCount": 110,
    "badge": "HDMI Fiber 8K",
    "sku": "H3103",
    "tagline": "HDMI Fiber 8K | 20M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI FO 8K Ultra (H3103) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "20M"
      ],
      "colors": [
        "Matte Black"
      ]
    },
    "specs": {
      "SKU Code": "H3103",
      "Spesifikasi": "20M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H3103) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H3103.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-4k-tangle-h3103/h3103-01.webp",
      "assets/products/gallery/hw-hdmi-4k-tangle-h3103/h3103-02.webp",
      "assets/products/gallery/hw-hdmi-4k-tangle-h3103/h3103-03.webp",
      "assets/products/gallery/hw-hdmi-4k-tangle-h3103/h3103-04.webp",
      "assets/products/gallery/hw-hdmi-4k-tangle-h3103/h3103-05.webp",
      "assets/products/gallery/hw-hdmi-4k-tangle-h3103/h3103-06.webp"
    ]
  },
  {
    "id": "hw-hdmi-4k-pro-h3203",
    "price": 1218500,
    "name": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H3203)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 115,
    "badge": "HDMI Fiber 8K",
    "sku": "H3203",
    "tagline": "HDMI Fiber 8K | 20M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI FO 8K Ultra (H3203) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "20M"
      ],
      "colors": [
        "Black"
      ]
    },
    "specs": {
      "SKU Code": "H3203",
      "Spesifikasi": "20M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H3203) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H3203.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-4k-pro-h3203/h3203-01.webp",
      "assets/products/gallery/hw-hdmi-4k-pro-h3203/h3203-02.webp",
      "assets/products/gallery/hw-hdmi-4k-pro-h3203/h3203-03.webp",
      "assets/products/gallery/hw-hdmi-4k-pro-h3203/h3203-04.webp",
      "assets/products/gallery/hw-hdmi-4k-pro-h3203/h3203-05.webp",
      "assets/products/gallery/hw-hdmi-4k-pro-h3203/h3203-06.webp",
      "assets/products/gallery/hw-hdmi-4k-pro-h3203/h3203-07.webp",
      "assets/products/gallery/hw-hdmi-4k-pro-h3203/h3203-08.webp"
    ]
  },
  {
    "id": "hw-hdmi-8k-bw-h3303",
    "price": 913850,
    "name": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H3303)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 5,
    "reviewsCount": 154,
    "badge": "HDMI Fiber 8K",
    "sku": "H3303",
    "tagline": "HDMI Fiber 8K | 20M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI FO 8K Ultra (H3303) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "20M"
      ],
      "colors": [
        "Gunmetal Grey"
      ]
    },
    "specs": {
      "SKU Code": "H3303",
      "Spesifikasi": "20M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H3303) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H3303.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-8k-bw-h3303/h3303-01.webp",
      "assets/products/gallery/hw-hdmi-8k-bw-h3303/h3303-02.webp",
      "assets/products/gallery/hw-hdmi-8k-bw-h3303/h3303-03.webp",
      "assets/products/gallery/hw-hdmi-8k-bw-h3303/h3303-04.webp",
      "assets/products/gallery/hw-hdmi-8k-bw-h3303/h3303-05.webp",
      "assets/products/gallery/hw-hdmi-8k-bw-h3303/h3303-06.webp",
      "assets/products/gallery/hw-hdmi-8k-bw-h3303/h3303-07.webp"
    ]
  },
  {
    "id": "hw-hdmi-8k-lux-h3403",
    "price": 913850,
    "name": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H3403)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 5,
    "reviewsCount": 166,
    "badge": "HDMI Fiber 8K",
    "sku": "H3403",
    "tagline": "HDMI Fiber 8K | 20M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI FO 8K Ultra (H3403) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "20M"
      ],
      "colors": [
        "Gold Mirror"
      ]
    },
    "specs": {
      "SKU Code": "H3403",
      "Spesifikasi": "20M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H3403) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H3403.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-8k-lux-h3403/h3403-01.webp",
      "assets/products/gallery/hw-hdmi-8k-lux-h3403/h3403-02.webp",
      "assets/products/gallery/hw-hdmi-8k-lux-h3403/h3403-03.webp",
      "assets/products/gallery/hw-hdmi-8k-lux-h3403/h3403-04.webp",
      "assets/products/gallery/hw-hdmi-8k-lux-h3403/h3403-05.webp",
      "assets/products/gallery/hw-hdmi-8k-lux-h3403/h3403-06.webp",
      "assets/products/gallery/hw-hdmi-8k-lux-h3403/h3403-07.webp"
    ]
  },
  {
    "id": "hw-hdmi-4k-comm-h3503",
    "price": 913850,
    "name": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H3503)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 120,
    "badge": "HDMI Fiber 8K",
    "sku": "H3503",
    "tagline": "HDMI Fiber 8K | 20M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - HDMI FO 8K Ultra (H3503) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "20M"
      ],
      "colors": [
        "Matte Black"
      ]
    },
    "specs": {
      "SKU Code": "H3503",
      "Spesifikasi": "20M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - HDMI FO 8K Ultra (H3503) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/H3503.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-4k-comm-h3503/h3503-01.webp",
      "assets/products/gallery/hw-hdmi-4k-comm-h3503/h3503-02.webp",
      "assets/products/gallery/hw-hdmi-4k-comm-h3503/h3503-03.webp",
      "assets/products/gallery/hw-hdmi-4k-comm-h3503/h3503-04.webp",
      "assets/products/gallery/hw-hdmi-4k-comm-h3503/h3503-05.webp",
      "assets/products/gallery/hw-hdmi-4k-comm-h3503/h3503-06.webp",
      "assets/products/gallery/hw-hdmi-4k-comm-h3503/h3503-07.webp"
    ]
  },
  {
    "id": "hw-hdmi-typec-ch0101",
    "price": 2758500,
    "name": "HOWELL Kabel FO Type C to HDMI 4K 60HZ (CH0101)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 210,
    "badge": "HDMI Fiber 8K",
    "sku": "CH0101",
    "tagline": "HDMI Fiber 8K | 20M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel FO Type C to HDMI 4K 60HZ (CH0101) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "20M"
      ],
      "colors": [
        "Space Grey Metal"
      ]
    },
    "specs": {
      "SKU Code": "CH0101",
      "Spesifikasi": "20M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel FO Type C to HDMI 4K 60HZ (CH0101) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/CH0101.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-typec-ch0101/ch0101-01.webp",
      "assets/products/gallery/hw-hdmi-typec-ch0101/ch0101-02.webp",
      "assets/products/gallery/hw-hdmi-typec-ch0101/ch0101-03.webp",
      "assets/products/gallery/hw-hdmi-typec-ch0101/ch0101-04.webp",
      "assets/products/gallery/hw-hdmi-typec-ch0101/ch0101-05.webp",
      "assets/products/gallery/hw-hdmi-typec-ch0101/ch0101-06.webp",
      "assets/products/gallery/hw-hdmi-typec-ch0101/ch0101-07.webp"
    ]
  },
  {
    "id": "hw-hdmi-typec-ch0201",
    "price": 2758500,
    "name": "HOWELL Kabel FO Type C to HDMI 4K 60HZ (CH0201)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.8,
    "reviewsCount": 185,
    "badge": "HDMI Fiber 8K",
    "sku": "CH0201",
    "tagline": "HDMI Fiber 8K | 20M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel FO Type C to HDMI 4K 60HZ (CH0201) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "20M"
      ],
      "colors": [
        "Silver Aluminum"
      ]
    },
    "specs": {
      "SKU Code": "CH0201",
      "Spesifikasi": "20M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel FO Type C to HDMI 4K 60HZ (CH0201) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/CH0201.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-typec-ch0201/ch0201-01.webp",
      "assets/products/gallery/hw-hdmi-typec-ch0201/ch0201-02.webp",
      "assets/products/gallery/hw-hdmi-typec-ch0201/ch0201-03.webp",
      "assets/products/gallery/hw-hdmi-typec-ch0201/ch0201-04.webp",
      "assets/products/gallery/hw-hdmi-typec-ch0201/ch0201-05.webp",
      "assets/products/gallery/hw-hdmi-typec-ch0201/ch0201-06.webp",
      "assets/products/gallery/hw-hdmi-typec-ch0201/ch0201-07.webp"
    ]
  },
  {
    "id": "hw-hdmi-typec-ch0301",
    "price": 2758500,
    "name": "HOWELL Kabel FO Type C to HDMI 4K 60HZ (CH0301)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 195,
    "badge": "HDMI Fiber 8K",
    "sku": "CH0301",
    "tagline": "HDMI Fiber 8K | 20M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel FO Type C to HDMI 4K 60HZ (CH0301) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "20M"
      ],
      "colors": [
        "Grey Nylon Braid"
      ]
    },
    "specs": {
      "SKU Code": "CH0301",
      "Spesifikasi": "20M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel FO Type C to HDMI 4K 60HZ (CH0301) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/CH0301.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-typec-ch0301/ch0301-01.webp",
      "assets/products/gallery/hw-hdmi-typec-ch0301/ch0301-02.webp",
      "assets/products/gallery/hw-hdmi-typec-ch0301/ch0301-03.webp",
      "assets/products/gallery/hw-hdmi-typec-ch0301/ch0301-04.webp",
      "assets/products/gallery/hw-hdmi-typec-ch0301/ch0301-05.webp",
      "assets/products/gallery/hw-hdmi-typec-ch0301/ch0301-06.webp",
      "assets/products/gallery/hw-hdmi-typec-ch0301/ch0301-07.webp"
    ]
  },
  {
    "id": "hw-hdmi-dp-dh0103",
    "price": 55850,
    "name": "HOWELL Kabel Micro HDMI - HDMI 4K (slim) (DH0103)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 160,
    "badge": "HDMI 4K",
    "sku": "DH0103",
    "tagline": "HDMI 4K | 1.5M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Micro HDMI - HDMI 4K (slim) (DH0103) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "1.5M"
      ],
      "colors": [
        "Black PVC"
      ]
    },
    "specs": {
      "SKU Code": "DH0103",
      "Spesifikasi": "1.5M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Micro HDMI - HDMI 4K (slim) (DH0103) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/DH0103.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-dp-dh0103/dh0103-01.webp",
      "assets/products/gallery/hw-hdmi-dp-dh0103/dh0103-02.webp",
      "assets/products/gallery/hw-hdmi-dp-dh0103/dh0103-03.webp",
      "assets/products/gallery/hw-hdmi-dp-dh0103/dh0103-04.webp",
      "assets/products/gallery/hw-hdmi-dp-dh0103/dh0103-05.webp"
    ]
  },
  {
    "id": "hw-hdmi-minidp-dh0203",
    "price": 60950,
    "name": "HOWELL Kabel Micro HDMI - HDMI 4K (slim) Nylon (DH0203)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.8,
    "reviewsCount": 140,
    "badge": "HDMI 4K",
    "sku": "DH0203",
    "tagline": "HDMI 4K | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Micro HDMI - HDMI 4K (slim) Nylon (DH0203) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "White / Black"
      ]
    },
    "specs": {
      "SKU Code": "DH0203",
      "Spesifikasi": "2M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Micro HDMI - HDMI 4K (slim) Nylon (DH0203) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/DH0203.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-minidp-dh0203/dh0203-01.webp",
      "assets/products/gallery/hw-hdmi-minidp-dh0203/dh0203-02.webp",
      "assets/products/gallery/hw-hdmi-minidp-dh0203/dh0203-03.webp",
      "assets/products/gallery/hw-hdmi-minidp-dh0203/dh0203-04.webp",
      "assets/products/gallery/hw-hdmi-minidp-dh0203/dh0203-05.webp"
    ]
  },
  {
    "id": "hw-hdmi-dp-dh0301",
    "price": 103250,
    "name": "HOWELL Kabel Micro HDMI - HDMI 4K (spring) (DH0301)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 175,
    "badge": "HDMI 4K",
    "sku": "DH0301",
    "tagline": "HDMI 4K | 1.5M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Micro HDMI - HDMI 4K (spring) (DH0301) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "1.5M"
      ],
      "colors": [
        "Black"
      ]
    },
    "specs": {
      "SKU Code": "DH0301",
      "Spesifikasi": "1.5M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Micro HDMI - HDMI 4K (spring) (DH0301) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/DH0301.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-dp-dh0301/dh0301-01.webp",
      "assets/products/gallery/hw-hdmi-dp-dh0301/dh0301-02.webp",
      "assets/products/gallery/hw-hdmi-dp-dh0301/dh0301-03.webp",
      "assets/products/gallery/hw-hdmi-dp-dh0301/dh0301-04.webp",
      "assets/products/gallery/hw-hdmi-dp-dh0301/dh0301-05.webp"
    ]
  },
  {
    "id": "hw-hdmi-mini-mh0301",
    "price": 103250,
    "name": "HOWELL Kabel Mini HDMI - HDMI 4K (spring) (MH0301)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 132,
    "badge": "HDMI 4K",
    "sku": "MH0301",
    "tagline": "HDMI 4K | 1.5M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Mini HDMI - HDMI 4K (spring) (MH0301) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "1.5M"
      ],
      "colors": [
        "Black PVC"
      ]
    },
    "specs": {
      "SKU Code": "MH0301",
      "Spesifikasi": "1.5M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Mini HDMI - HDMI 4K (spring) (MH0301) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/MH0301.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-mini-mh0301/mh0301-01.webp",
      "assets/products/gallery/hw-hdmi-mini-mh0301/mh0301-02.webp",
      "assets/products/gallery/hw-hdmi-mini-mh0301/mh0301-03.webp",
      "assets/products/gallery/hw-hdmi-mini-mh0301/mh0301-04.webp",
      "assets/products/gallery/hw-hdmi-mini-mh0301/mh0301-05.webp",
      "assets/products/gallery/hw-hdmi-mini-mh0301/mh0301-06.webp"
    ]
  },
  {
    "id": "hw-hdmi-usb-usb0206",
    "price": 2758500,
    "name": "HOWELL Kabel USB 3.2 AM - AF (optic) (USB0206)",
    "category": "computer-acc",
    "categoryName": "Computer Acc",
    "rating": 4.8,
    "reviewsCount": 145,
    "badge": "USB0206",
    "sku": "USB0206",
    "tagline": "USB0206 | 30M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel USB 3.2 AM - AF (optic) (USB0206) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "30M"
      ],
      "colors": [
        "Silver Aluminum"
      ]
    },
    "specs": {
      "SKU Code": "USB0206",
      "Spesifikasi": "30M",
      "Kategori": "Computer Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel USB 3.2 AM - AF (optic) (USB0206) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/hdmi-cable/USB0206.webp",
    "gallery": [
      "assets/products/gallery/hw-hdmi-usb-usb0206/usb0206-01.webp",
      "assets/products/gallery/hw-hdmi-usb-usb0206/usb0206-02.webp",
      "assets/products/gallery/hw-hdmi-usb-usb0206/usb0206-03.webp",
      "assets/products/gallery/hw-hdmi-usb-usb0206/usb0206-04.webp",
      "assets/products/gallery/hw-hdmi-usb-usb0206/usb0206-05.webp",
      "assets/products/gallery/hw-hdmi-usb-usb0206/usb0206-06.webp"
    ]
  },
  {
    "id": "hw-audio-au0103",
    "price": 103250,
    "name": "HOWELL Kabel Audio 6.35MM - Xlr (f) (AU0103)",
    "category": "audio",
    "categoryName": "Audio Cables",
    "rating": 4.9,
    "reviewsCount": 185,
    "badge": "Audio Cable",
    "sku": "AU0103",
    "tagline": "Audio Cable | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Audio 6.35MM - Xlr (f) (AU0103) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Grey Cotton Braided"
      ]
    },
    "specs": {
      "SKU Code": "AU0103",
      "Spesifikasi": "2M",
      "Kategori": "Audio Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Audio 6.35MM - Xlr (f) (AU0103) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/audio-cable/AU0103.webp",
    "gallery": [
      "assets/products/gallery/hw-audio-au0103/au0103-01.webp",
      "assets/products/gallery/hw-audio-au0103/au0103-02.webp",
      "assets/products/gallery/hw-audio-au0103/au0103-03.webp",
      "assets/products/gallery/hw-audio-au0103/au0103-04.webp",
      "assets/products/gallery/hw-audio-au0103/au0103-05.webp"
    ]
  },
  {
    "id": "hw-audio-au0203",
    "price": 103250,
    "name": "HOWELL Kabel Audio 6.35MM - Xlr (m) (AU0203)",
    "category": "audio",
    "categoryName": "Audio Cables",
    "rating": 4.9,
    "reviewsCount": 160,
    "badge": "Audio Cable",
    "sku": "AU0203",
    "tagline": "Audio Cable | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Audio 6.35MM - Xlr (m) (AU0203) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Grey Cotton Braided"
      ]
    },
    "specs": {
      "SKU Code": "AU0203",
      "Spesifikasi": "2M",
      "Kategori": "Audio Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Audio 6.35MM - Xlr (m) (AU0203) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/audio-cable/AU0203.webp",
    "gallery": [
      "assets/products/gallery/hw-audio-au0203/au0203-01.webp",
      "assets/products/gallery/hw-audio-au0203/au0203-02.webp",
      "assets/products/gallery/hw-audio-au0203/au0203-03.webp",
      "assets/products/gallery/hw-audio-au0203/au0203-04.webp",
      "assets/products/gallery/hw-audio-au0203/au0203-05.webp"
    ]
  },
  {
    "id": "hw-audio-au0303",
    "price": 90550,
    "name": "HOWELL Kabel Audio AUX 3.5MM - 6.35MM (AU0303)",
    "category": "audio",
    "categoryName": "Audio Cables",
    "rating": 4.9,
    "reviewsCount": 220,
    "badge": "Audio Cable",
    "sku": "AU0303",
    "tagline": "Audio Cable | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Audio AUX 3.5MM - 6.35MM (AU0303) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Red Cotton Braided"
      ]
    },
    "specs": {
      "SKU Code": "AU0303",
      "Spesifikasi": "2M",
      "Kategori": "Audio Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Audio AUX 3.5MM - 6.35MM (AU0303) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/audio-cable/AU0303.webp",
    "gallery": [
      "assets/products/gallery/hw-audio-au0303/au0303-01.webp",
      "assets/products/gallery/hw-audio-au0303/au0303-02.webp",
      "assets/products/gallery/hw-audio-au0303/au0303-03.webp",
      "assets/products/gallery/hw-audio-au0303/au0303-04.webp",
      "assets/products/gallery/hw-audio-au0303/au0303-05.webp"
    ]
  },
  {
    "id": "hw-audio-au0403",
    "price": 99850,
    "name": "HOWELL Kabel Audio 6.35MM - 6.35MM (AU0403)",
    "category": "audio",
    "categoryName": "Audio Cables",
    "rating": 5,
    "reviewsCount": 140,
    "badge": "Audio Cable",
    "sku": "AU0403",
    "tagline": "Audio Cable | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Audio 6.35MM - 6.35MM (AU0403) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Red Cotton Braided"
      ]
    },
    "specs": {
      "SKU Code": "AU0403",
      "Spesifikasi": "2M",
      "Kategori": "Audio Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Audio 6.35MM - 6.35MM (AU0403) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/audio-cable/AU0403.webp",
    "gallery": [
      "assets/products/gallery/hw-audio-au0403/au0403-01.webp",
      "assets/products/gallery/hw-audio-au0403/au0403-02.webp",
      "assets/products/gallery/hw-audio-au0403/au0403-03.webp",
      "assets/products/gallery/hw-audio-au0403/au0403-04.webp",
      "assets/products/gallery/hw-audio-au0403/au0403-05.webp"
    ]
  },
  {
    "id": "hw-audio-au0503",
    "price": 114250,
    "name": "HOWELL Kabel Audio 6.35MM - 2rca (AU0503)",
    "category": "audio",
    "categoryName": "Audio Cables",
    "rating": 4.9,
    "reviewsCount": 210,
    "badge": "Audio Cable",
    "sku": "AU0503",
    "tagline": "Audio Cable | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Audio 6.35MM - 2rca (AU0503) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Black PVC / Gold"
      ]
    },
    "specs": {
      "SKU Code": "AU0503",
      "Spesifikasi": "2M",
      "Kategori": "Audio Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Audio 6.35MM - 2rca (AU0503) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/audio-cable/AU0503.webp",
    "gallery": [
      "assets/products/gallery/hw-audio-au0503/au0503-01.webp",
      "assets/products/gallery/hw-audio-au0503/au0503-02.webp",
      "assets/products/gallery/hw-audio-au0503/au0503-03.webp",
      "assets/products/gallery/hw-audio-au0503/au0503-04.webp",
      "assets/products/gallery/hw-audio-au0503/au0503-05.webp"
    ]
  },
  {
    "id": "hw-audio-au0603",
    "price": 86350,
    "name": "HOWELL Kabel Audio AUX 3.5MM (f) - 6.35MM (AU0603)",
    "category": "audio",
    "categoryName": "Audio Cables",
    "rating": 4.8,
    "reviewsCount": 245,
    "badge": "Audio Cable",
    "sku": "AU0603",
    "tagline": "Audio Cable | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Audio AUX 3.5MM (f) - 6.35MM (AU0603) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Black Braided"
      ]
    },
    "specs": {
      "SKU Code": "AU0603",
      "Spesifikasi": "2M",
      "Kategori": "Audio Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Audio AUX 3.5MM (f) - 6.35MM (AU0603) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/audio-cable/AU0603.webp",
    "gallery": [
      "assets/products/gallery/hw-audio-au0603/au0603-01.webp",
      "assets/products/gallery/hw-audio-au0603/au0603-02.webp",
      "assets/products/gallery/hw-audio-au0603/au0603-03.webp",
      "assets/products/gallery/hw-audio-au0603/au0603-04.webp",
      "assets/products/gallery/hw-audio-au0603/au0603-05.webp"
    ]
  },
  {
    "id": "hw-audio-au0703",
    "price": 101550,
    "name": "HOWELL Kabel Audio AUX 3.5MM - 2x 6.35MM (AU0703)",
    "category": "audio",
    "categoryName": "Audio Cables",
    "rating": 4.9,
    "reviewsCount": 165,
    "badge": "Audio Cable",
    "sku": "AU0703",
    "tagline": "Audio Cable | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Audio AUX 3.5MM - 2x 6.35MM (AU0703) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Charcoal Grey"
      ]
    },
    "specs": {
      "SKU Code": "AU0703",
      "Spesifikasi": "2M",
      "Kategori": "Audio Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Audio AUX 3.5MM - 2x 6.35MM (AU0703) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/audio-cable/AU0703.webp",
    "gallery": [
      "assets/products/gallery/hw-audio-au0703/au0703-01.webp",
      "assets/products/gallery/hw-audio-au0703/au0703-02.webp",
      "assets/products/gallery/hw-audio-au0703/au0703-03.webp",
      "assets/products/gallery/hw-audio-au0703/au0703-04.webp",
      "assets/products/gallery/hw-audio-au0703/au0703-05.webp"
    ]
  },
  {
    "id": "hw-audio-au0803",
    "price": 93100,
    "name": "HOWELL Kabel Audio AUX 3.5MM - 2rca (AU0803)",
    "category": "audio",
    "categoryName": "Audio Cables",
    "rating": 5,
    "reviewsCount": 190,
    "badge": "Audio Cable",
    "sku": "AU0803",
    "tagline": "Audio Cable | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Audio AUX 3.5MM - 2rca (AU0803) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Matte Black"
      ]
    },
    "specs": {
      "SKU Code": "AU0803",
      "Spesifikasi": "2M",
      "Kategori": "Audio Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Audio AUX 3.5MM - 2rca (AU0803) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/audio-cable/AU0803.webp",
    "gallery": [
      "assets/products/gallery/hw-audio-au0803/au0803-01.webp",
      "assets/products/gallery/hw-audio-au0803/au0803-02.webp",
      "assets/products/gallery/hw-audio-au0803/au0803-03.webp",
      "assets/products/gallery/hw-audio-au0803/au0803-04.webp",
      "assets/products/gallery/hw-audio-au0803/au0803-05.webp"
    ]
  },
  {
    "id": "hw-audio-au0903",
    "price": 77000,
    "name": "HOWELL Kabel Audio RCA (MF) (AU0903)",
    "category": "audio",
    "categoryName": "Audio Cables",
    "rating": 5,
    "reviewsCount": 215,
    "badge": "Audio Cable",
    "sku": "AU0903",
    "tagline": "Audio Cable | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Audio RCA (MF) (AU0903) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Black"
      ]
    },
    "specs": {
      "SKU Code": "AU0903",
      "Spesifikasi": "2M",
      "Kategori": "Audio Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Audio RCA (MF) (AU0903) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/audio-cable/AU0903.webp",
    "gallery": [
      "assets/products/gallery/hw-audio-au0903/au0903-01.webp",
      "assets/products/gallery/hw-audio-au0903/au0903-02.webp",
      "assets/products/gallery/hw-audio-au0903/au0903-03.webp",
      "assets/products/gallery/hw-audio-au0903/au0903-04.webp",
      "assets/products/gallery/hw-audio-au0903/au0903-05.webp"
    ]
  },
  {
    "id": "hw-audio-au1003",
    "price": 126950,
    "name": "HOWELL Kabel Audio Xlr (MF) (AU1003)",
    "category": "audio",
    "categoryName": "Audio Cables",
    "rating": 4.8,
    "reviewsCount": 178,
    "badge": "Audio Cable",
    "sku": "AU1003",
    "tagline": "Audio Cable | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Audio Xlr (MF) (AU1003) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Black PVC"
      ]
    },
    "specs": {
      "SKU Code": "AU1003",
      "Spesifikasi": "2M",
      "Kategori": "Audio Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Audio Xlr (MF) (AU1003) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/audio-cable/AU1003.webp",
    "gallery": [
      "assets/products/gallery/hw-audio-au1003/au1003-01.webp",
      "assets/products/gallery/hw-audio-au1003/au1003-02.webp",
      "assets/products/gallery/hw-audio-au1003/au1003-03.webp",
      "assets/products/gallery/hw-audio-au1003/au1003-04.webp",
      "assets/products/gallery/hw-audio-au1003/au1003-05.webp",
      "assets/products/gallery/hw-audio-au1003/au1003-06.webp",
      "assets/products/gallery/hw-audio-au1003/au1003-07.webp",
      "assets/products/gallery/hw-audio-au1003/au1003-08.webp",
      "assets/products/gallery/hw-audio-au1003/au1003-09.webp"
    ]
  },
  {
    "id": "hw-audio-au1103",
    "price": 126950,
    "name": "HOWELL Kabel Audio Xlr (MF) Nylon (AU1103)",
    "category": "audio",
    "categoryName": "Audio Cables",
    "rating": 4.8,
    "reviewsCount": 142,
    "badge": "Audio Cable",
    "sku": "AU1103",
    "tagline": "Audio Cable | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Audio Xlr (MF) Nylon (AU1103) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Black"
      ]
    },
    "specs": {
      "SKU Code": "AU1103",
      "Spesifikasi": "2M",
      "Kategori": "Audio Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Audio Xlr (MF) Nylon (AU1103) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/audio-cable/AU1103.webp",
    "gallery": [
      "assets/products/gallery/hw-audio-au1103/au1103-01.webp",
      "assets/products/gallery/hw-audio-au1103/au1103-02.webp",
      "assets/products/gallery/hw-audio-au1103/au1103-03.webp",
      "assets/products/gallery/hw-audio-au1103/au1103-04.webp",
      "assets/products/gallery/hw-audio-au1103/au1103-05.webp",
      "assets/products/gallery/hw-audio-au1103/au1103-06.webp",
      "assets/products/gallery/hw-audio-au1103/au1103-07.webp",
      "assets/products/gallery/hw-audio-au1103/au1103-08.webp",
      "assets/products/gallery/hw-audio-au1103/au1103-09.webp"
    ]
  },
  {
    "id": "hw-acc-ac01",
    "price": 133700,
    "name": "HOWELL Kabel USB 4IN1 Charger PD 65W (AC01)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 4.9,
    "reviewsCount": 260,
    "badge": "4-in-1 PD 65W",
    "sku": "AC01",
    "tagline": "4-in-1 PD 65W | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel USB 4IN1 Charger PD 65W (AC01) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "1M"
      ],
      "colors": [
        "White"
      ]
    },
    "specs": {
      "SKU Code": "AC01",
      "Spesifikasi": "Standard",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel USB 4IN1 Charger PD 65W (AC01) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/acc-ponsel/AC01.webp",
    "gallery": [
      "assets/products/gallery/hw-acc-ac01/ac01-01.webp",
      "assets/products/gallery/hw-acc-ac01/ac01-02.webp",
      "assets/products/gallery/hw-acc-ac01/ac01-03.webp",
      "assets/products/gallery/hw-acc-ac01/ac01-04.webp",
      "assets/products/gallery/hw-acc-ac01/ac01-05.webp"
    ]
  },
  {
    "id": "hw-acc-ac02",
    "price": 44850,
    "name": "HOWELL Kabel USB Type A to C 2A (1PACK = 2PCS) (AC02)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 4.9,
    "reviewsCount": 230,
    "badge": "AC02",
    "sku": "AC02",
    "tagline": "AC02 | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel USB Type A to C 2A (1PACK = 2PCS) (AC02) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "1M"
      ],
      "colors": [
        "Black"
      ]
    },
    "specs": {
      "SKU Code": "AC02",
      "Spesifikasi": "Standard",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel USB Type A to C 2A (1PACK = 2PCS) (AC02) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/acc-ponsel/AC02.webp",
    "gallery": [
      "assets/products/gallery/hw-acc-ac02/ac02-01.webp",
      "assets/products/gallery/hw-acc-ac02/ac02-02.webp",
      "assets/products/gallery/hw-acc-ac02/ac02-03.webp",
      "assets/products/gallery/hw-acc-ac02/ac02-04.webp",
      "assets/products/gallery/hw-acc-ac02/ac02-05.webp"
    ]
  },
  {
    "id": "hw-acc-ac03",
    "price": 44850,
    "name": "HOWELL Kabel USB Type A to C 3A Black (1.2 Meter) (AC03)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 4.8,
    "reviewsCount": 180,
    "badge": "AC03",
    "sku": "AC03",
    "tagline": "AC03 | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel USB Type A to C 3A Black (1.2 Meter) (AC03) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "1M"
      ],
      "colors": [
        "Black"
      ]
    },
    "specs": {
      "SKU Code": "AC03",
      "Spesifikasi": "Standard",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel USB Type A to C 3A Black (1.2 Meter) (AC03) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/acc-ponsel/AC03.webp",
    "gallery": [
      "assets/products/gallery/hw-acc-ac03/ac03-01.webp",
      "assets/products/gallery/hw-acc-ac03/ac03-02.webp",
      "assets/products/gallery/hw-acc-ac03/ac03-03.webp",
      "assets/products/gallery/hw-acc-ac03/ac03-04.webp",
      "assets/products/gallery/hw-acc-ac03/ac03-05.webp"
    ]
  },
  {
    "id": "hw-acc-ac04",
    "price": 44850,
    "name": "HOWELL Kabel USB Type A to C 3A Green (1.2 Meter) (AC04)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 4.9,
    "reviewsCount": 310,
    "badge": "AC04",
    "sku": "AC04",
    "tagline": "AC04 | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel USB Type A to C 3A Green (1.2 Meter) (AC04) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "1.2M"
      ],
      "colors": [
        "Red Braid / Black"
      ]
    },
    "specs": {
      "SKU Code": "AC04",
      "Spesifikasi": "Standard",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel USB Type A to C 3A Green (1.2 Meter) (AC04) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/acc-ponsel/AC04.webp",
    "gallery": [
      "assets/products/gallery/hw-acc-ac04/ac04-01.webp",
      "assets/products/gallery/hw-acc-ac04/ac04-02.webp",
      "assets/products/gallery/hw-acc-ac04/ac04-03.webp",
      "assets/products/gallery/hw-acc-ac04/ac04-04.webp",
      "assets/products/gallery/hw-acc-ac04/ac04-05.webp"
    ]
  },
  {
    "id": "hw-acc-ac05",
    "price": 27100,
    "name": "HOWELL Kabel USB 3.2 AM - CM (AC05)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 5,
    "reviewsCount": 275,
    "badge": "AC05",
    "sku": "AC05",
    "tagline": "AC05 | 30CM, 90CM, 1M, 1.8M, 3M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel USB 3.2 AM - CM (AC05) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "30CM",
        "90CM",
        "1M",
        "1.8M",
        "3M"
      ],
      "colors": [
        "White"
      ]
    },
    "specs": {
      "SKU Code": "AC05",
      "Spesifikasi": "30CM, 90CM, 1M, 1.8M, 3M",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel USB 3.2 AM - CM (AC05) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/acc-ponsel/AC05.webp",
    "gallery": [
      "assets/products/gallery/hw-acc-ac05/ac05-01.webp",
      "assets/products/gallery/hw-acc-ac05/ac05-02.webp",
      "assets/products/gallery/hw-acc-ac05/ac05-03.webp",
      "assets/products/gallery/hw-acc-ac05/ac05-04.webp",
      "assets/products/gallery/hw-acc-ac05/ac05-05.webp",
      "assets/products/gallery/hw-acc-ac05/ac05-06.webp",
      "assets/products/gallery/hw-acc-ac05/ac05-07.webp",
      "assets/products/gallery/hw-acc-ac05/ac05-08.webp",
      "assets/products/gallery/hw-acc-ac05/ac05-09.webp",
      "assets/products/gallery/hw-acc-ac05/ac05-10.webp",
      "assets/products/gallery/hw-acc-ac05/ac05-11.webp",
      "assets/products/gallery/hw-acc-ac05/ac05-12.webp",
      "assets/products/gallery/hw-acc-ac05/ac05-13.webp",
      "assets/products/gallery/hw-acc-ac05/ac05-14.webp"
    ],
    "lengthSkuMap": {
      "30CM": "AC0501",
      "90CM": "AC0502",
      "1M": "AC0503",
      "1.8M": "AC0504",
      "3M": "AC0505"
    }
  },
  {
    "id": "hw-acc-cc01",
    "price": 46550,
    "name": "HOWELL Kabel USB Type C to C 3A Black (1.2 Meter) (CC01)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 4.9,
    "reviewsCount": 195,
    "badge": "CC01",
    "sku": "CC01",
    "tagline": "CC01 | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel USB Type C to C 3A Black (1.2 Meter) (CC01) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Car Adapter"
      ],
      "colors": [
        "Metallic Black"
      ]
    },
    "specs": {
      "SKU Code": "CC01",
      "Spesifikasi": "Standard",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel USB Type C to C 3A Black (1.2 Meter) (CC01) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/acc-ponsel/CC01.webp",
    "gallery": [
      "assets/products/gallery/hw-acc-cc01/cc01-01.webp",
      "assets/products/gallery/hw-acc-cc01/cc01-02.webp",
      "assets/products/gallery/hw-acc-cc01/cc01-03.webp",
      "assets/products/gallery/hw-acc-cc01/cc01-04.webp"
    ]
  },
  {
    "id": "hw-acc-cc02",
    "price": 46550,
    "name": "HOWELL Kabel USB Type C to C 3A Green (1.2 Meter) (CC02)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 5,
    "reviewsCount": 180,
    "badge": "CC02",
    "sku": "CC02",
    "tagline": "CC02 | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel USB Type C to C 3A Green (1.2 Meter) (CC02) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Car Adapter"
      ],
      "colors": [
        "Space Grey"
      ]
    },
    "specs": {
      "SKU Code": "CC02",
      "Spesifikasi": "Standard",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel USB Type C to C 3A Green (1.2 Meter) (CC02) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/acc-ponsel/CC02.webp",
    "gallery": [
      "assets/products/gallery/hw-acc-cc02/cc02-01.webp",
      "assets/products/gallery/hw-acc-cc02/cc02-02.webp",
      "assets/products/gallery/hw-acc-cc02/cc02-03.webp",
      "assets/products/gallery/hw-acc-cc02/cc02-04.webp"
    ]
  },
  {
    "id": "hw-charger-gan-65w",
    "price": 62650,
    "name": "HOWELL Adaptor Charger 10W (HW-C01)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 5,
    "reviewsCount": 280,
    "badge": "Charger 10W",
    "sku": "HW-C01",
    "tagline": "Charger 10W | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adaptor Charger 10W (HW-C01) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Wall Plug"
      ],
      "colors": [
        "Matte Black"
      ]
    },
    "specs": {
      "SKU Code": "HW-C01",
      "Spesifikasi": "Standard",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adaptor Charger 10W (HW-C01) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/acc-ponsel/HW-C01.webp",
    "gallery": [
      "assets/products/gallery/hw-charger-gan-65w/hw-c01-01.webp",
      "assets/products/gallery/hw-charger-gan-65w/hw-c01-02.webp",
      "assets/products/gallery/hw-charger-gan-65w/hw-c01-03.webp",
      "assets/products/gallery/hw-charger-gan-65w/hw-c01-04.webp",
      "assets/products/gallery/hw-charger-gan-65w/hw-c01-05.webp"
    ]
  },
  {
    "id": "hw-charger-pd-30w",
    "price": 110850,
    "name": "HOWELL Adaptor Charger PD 20W + Cable (HW-C02A)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 4.9,
    "reviewsCount": 230,
    "badge": "PD 20W + Cable",
    "sku": "HW-C02A",
    "tagline": "PD 20W + Cable | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adaptor Charger PD 20W + Cable (HW-C02A) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Wall Plug"
      ],
      "colors": [
        "Pure White"
      ]
    },
    "specs": {
      "SKU Code": "HW-C02A",
      "Spesifikasi": "Standard",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adaptor Charger PD 20W + Cable (HW-C02A) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/acc-ponsel/HW-C02A.webp",
    "gallery": [
      "assets/products/gallery/hw-charger-pd-30w/hw-c02a-01.webp",
      "assets/products/gallery/hw-charger-pd-30w/hw-c02a-02.webp",
      "assets/products/gallery/hw-charger-pd-30w/hw-c02a-03.webp",
      "assets/products/gallery/hw-charger-pd-30w/hw-c02a-04.webp",
      "assets/products/gallery/hw-charger-pd-30w/hw-c02a-05.webp"
    ]
  },
  {
    "id": "hw-acc-hwc03",
    "price": 149800,
    "name": "HOWELL Adaptor Charger PD 30W (HW-C03)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 5,
    "reviewsCount": 210,
    "badge": "Charger 30W",
    "sku": "HW-C03",
    "tagline": "Charger 30W | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adaptor Charger PD 30W (HW-C03) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "1.5M"
      ],
      "colors": [
        "Black Braided"
      ]
    },
    "specs": {
      "SKU Code": "HW-C03",
      "Spesifikasi": "Standard",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adaptor Charger PD 30W (HW-C03) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/acc-ponsel/HW-C03.webp",
    "gallery": [
      "assets/products/gallery/hw-acc-hwc03/hw-c03-01.webp",
      "assets/products/gallery/hw-acc-hwc03/hw-c03-02.webp",
      "assets/products/gallery/hw-acc-hwc03/hw-c03-03.webp",
      "assets/products/gallery/hw-acc-hwc03/hw-c03-04.webp"
    ]
  },
  {
    "id": "hw-acc-hwc03a",
    "price": 176000,
    "name": "HOWELL Adaptor Charger PD 30W + Cable (HW-C03A)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 4.9,
    "reviewsCount": 185,
    "badge": "PD 30W + Cable",
    "sku": "HW-C03A",
    "tagline": "PD 30W + Cable | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adaptor Charger PD 30W + Cable (HW-C03A) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "1M"
      ],
      "colors": [
        "White"
      ]
    },
    "specs": {
      "SKU Code": "HW-C03A",
      "Spesifikasi": "Standard",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adaptor Charger PD 30W + Cable (HW-C03A) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/acc-ponsel/HW-C03A.webp",
    "gallery": [
      "assets/products/gallery/hw-acc-hwc03a/hw-c03a-01.webp",
      "assets/products/gallery/hw-acc-hwc03a/hw-c03a-02.webp",
      "assets/products/gallery/hw-acc-hwc03a/hw-c03a-03.webp",
      "assets/products/gallery/hw-acc-hwc03a/hw-c03a-04.webp"
    ]
  },
  {
    "id": "hw-acc-hwc04",
    "price": 384200,
    "name": "HOWELL Adaptor Charger PD 65W (HW-C04)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 4.9,
    "reviewsCount": 165,
    "badge": "Charger 65W",
    "sku": "HW-C04",
    "tagline": "Charger 65W | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adaptor Charger PD 65W (HW-C04) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Charging Pad + 1M Cable"
      ],
      "colors": [
        "Silver Alloy"
      ]
    },
    "specs": {
      "SKU Code": "HW-C04",
      "Spesifikasi": "Standard",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adaptor Charger PD 65W (HW-C04) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/acc-ponsel/HW-C04.webp",
    "gallery": [
      "assets/products/gallery/hw-acc-hwc04/hw-c04-01.webp",
      "assets/products/gallery/hw-acc-hwc04/hw-c04-02.webp",
      "assets/products/gallery/hw-acc-hwc04/hw-c04-03.webp",
      "assets/products/gallery/hw-acc-hwc04/hw-c04-04.webp",
      "assets/products/gallery/hw-acc-hwc04/hw-c04-05.webp",
      "assets/products/gallery/hw-acc-hwc04/hw-c04-06.webp",
      "assets/products/gallery/hw-acc-hwc04/hw-c04-07.webp"
    ]
  },
  {
    "id": "hw-power-cpu-c13-15m",
    "price": 26750,
    "name": "HOWELL Kabel Power Adaptor C5 (POW-101 - POW-102)",
    "category": "power-cable",
    "categoryName": "Power & PDU Cables",
    "rating": 4.9,
    "reviewsCount": 450,
    "badge": "Power C5",
    "sku": "POW-101 - POW-102",
    "tagline": "Power C5 | 1.2M, 1.8M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Power Adaptor C5 (POW-101 - POW-102) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "1.2M",
        "1.8M"
      ],
      "colors": [
        "Black PVC"
      ]
    },
    "specs": {
      "SKU Code": "POW-101 - POW-102",
      "Spesifikasi": "1.2M, 1.8M",
      "Kategori": "Power & PDU Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Power Adaptor C5 (POW-101 - POW-102) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/cable-power/POW-101 - POW-102.webp",
    "gallery": [
      "assets/products/gallery/hw-power-cpu-c13-15m/pow-101_-_pow-102-01.webp",
      "assets/products/gallery/hw-power-cpu-c13-15m/pow-101_-_pow-102-02.webp",
      "assets/products/gallery/hw-power-cpu-c13-15m/pow-101_-_pow-102-03.webp",
      "assets/products/gallery/hw-power-cpu-c13-15m/pow-101_-_pow-102-04.webp",
      "assets/products/gallery/hw-power-cpu-c13-15m/pow-101_-_pow-102-05.webp",
      "assets/products/gallery/hw-power-cpu-c13-15m/pow-101_-_pow-102-06.webp",
      "assets/products/gallery/hw-power-cpu-c13-15m/pow-101_-_pow-102-07.webp"
    ],
    "lengthSkuMap": {
      "1.2M": "POW-101",
      "1.8M": "POW-102"
    }
  },
  {
    "id": "hw-power-c5-mickey-15m",
    "price": 56900,
    "name": "HOWELL Kabel Power CPU C13 90D (POW-201 - POW-202)",
    "category": "power-cable",
    "categoryName": "Power & PDU Cables",
    "rating": 4.9,
    "reviewsCount": 390,
    "badge": "Power C13",
    "sku": "POW-201 - POW-202",
    "tagline": "Power C13 | 1.8M, 3M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Power CPU C13 90D (POW-201 - POW-202) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "1.8M",
        "3M"
      ],
      "colors": [
        "Black PVC"
      ]
    },
    "specs": {
      "SKU Code": "POW-201 - POW-202",
      "Spesifikasi": "1.8M, 3M",
      "Kategori": "Power & PDU Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Power CPU C13 90D (POW-201 - POW-202) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/cable-power/POW-201 - POW-202.webp",
    "gallery": [
      "assets/products/gallery/hw-power-c5-mickey-15m/pow-201_-_pow-202-01.webp",
      "assets/products/gallery/hw-power-c5-mickey-15m/pow-201_-_pow-202-02.webp",
      "assets/products/gallery/hw-power-c5-mickey-15m/pow-201_-_pow-202-03.webp",
      "assets/products/gallery/hw-power-c5-mickey-15m/pow-201_-_pow-202-04.webp",
      "assets/products/gallery/hw-power-c5-mickey-15m/pow-201_-_pow-202-05.webp",
      "assets/products/gallery/hw-power-c5-mickey-15m/pow-201_-_pow-202-06.webp",
      "assets/products/gallery/hw-power-c5-mickey-15m/pow-201_-_pow-202-07.webp"
    ],
    "lengthSkuMap": {
      "1.8M": "POW-201",
      "3M": "POW-202"
    }
  },
  {
    "id": "hw-power-server-c14-c13",
    "price": 26750,
    "name": "HOWELL Kabel Power CPU C13 (POW-301 - POW-302)",
    "category": "power-cable",
    "categoryName": "Power & PDU Cables",
    "rating": 5,
    "reviewsCount": 280,
    "badge": "Power C13",
    "sku": "POW-301 - POW-302",
    "tagline": "Power C13 | 1.2M, 1.8M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Power CPU C13 (POW-301 - POW-302) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "1.2M",
        "1.8M"
      ],
      "colors": [
        "Black PVC"
      ]
    },
    "specs": {
      "SKU Code": "POW-301 - POW-302",
      "Spesifikasi": "1.2M, 1.8M",
      "Kategori": "Power & PDU Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Power CPU C13 (POW-301 - POW-302) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/cable-power/POW-301 - POW-302.webp",
    "gallery": [
      "assets/products/gallery/hw-power-server-c14-c13/pow-301_-_pow-302-01.webp",
      "assets/products/gallery/hw-power-server-c14-c13/pow-301_-_pow-302-02.webp",
      "assets/products/gallery/hw-power-server-c14-c13/pow-301_-_pow-302-03.webp",
      "assets/products/gallery/hw-power-server-c14-c13/pow-301_-_pow-302-04.webp",
      "assets/products/gallery/hw-power-server-c14-c13/pow-301_-_pow-302-05.webp",
      "assets/products/gallery/hw-power-server-c14-c13/pow-301_-_pow-302-06.webp",
      "assets/products/gallery/hw-power-server-c14-c13/pow-301_-_pow-302-07.webp"
    ],
    "lengthSkuMap": {
      "1.2M": "POW-301",
      "1.8M": "POW-302"
    }
  },
  {
    "id": "hw-tws-hw01",
    "price": 446100,
    "name": "HOWELL Earphone Bluetooth HW01 (HW01)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 5,
    "reviewsCount": 190,
    "badge": "Bluetooth TWS",
    "sku": "HW01",
    "tagline": "Bluetooth TWS | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Earphone Bluetooth HW01 (HW01) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Earbuds + Case"
      ],
      "colors": [
        "Midnight Black"
      ]
    },
    "specs": {
      "SKU Code": "HW01",
      "Spesifikasi": "Standard",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Earphone Bluetooth HW01 (HW01) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/earphone/HW01.webp",
    "gallery": [
      "assets/products/gallery/hw-tws-hw01/hw01-01.webp"
    ]
  },
  {
    "id": "hw-tws-hw02b",
    "price": 223900,
    "name": "HOWELL Earphone Bluetooth HW02 Black (HW02-B)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 4.9,
    "reviewsCount": 165,
    "badge": "Bluetooth TWS",
    "sku": "HW02-B",
    "tagline": "Bluetooth TWS | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Earphone Bluetooth HW02 Black (HW02-B) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Earbuds + Case"
      ],
      "colors": [
        "Midnight Black"
      ]
    },
    "specs": {
      "SKU Code": "HW02-B",
      "Spesifikasi": "Standard",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Earphone Bluetooth HW02 Black (HW02-B) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/earphone/HW02-B.webp",
    "gallery": [
      "assets/products/gallery/hw-tws-hw02b/hw02-b-01.webp",
      "assets/products/gallery/hw-tws-hw02b/hw02-b-02.webp",
      "assets/products/gallery/hw-tws-hw02b/hw02-b-03.webp",
      "assets/products/gallery/hw-tws-hw02b/hw02-b-04.webp",
      "assets/products/gallery/hw-tws-hw02b/hw02-b-05.webp",
      "assets/products/gallery/hw-tws-hw02b/hw02-b-06.webp"
    ]
  },
  {
    "id": "hw-tws-hw02w",
    "price": 223900,
    "name": "HOWELL Earphone Bluetooth HW02 White (HW02-W)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 4.9,
    "reviewsCount": 150,
    "badge": "Bluetooth TWS",
    "sku": "HW02-W",
    "tagline": "Bluetooth TWS | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Earphone Bluetooth HW02 White (HW02-W) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Earbuds + Case"
      ],
      "colors": [
        "Pure White"
      ]
    },
    "specs": {
      "SKU Code": "HW02-W",
      "Spesifikasi": "Standard",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Earphone Bluetooth HW02 White (HW02-W) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/earphone/HW02-W.webp",
    "gallery": [
      "assets/products/gallery/hw-tws-hw02w/hw02-w-01.webp",
      "assets/products/gallery/hw-tws-hw02w/hw02-w-02.webp",
      "assets/products/gallery/hw-tws-hw02w/hw02-w-03.webp",
      "assets/products/gallery/hw-tws-hw02w/hw02-w-04.webp",
      "assets/products/gallery/hw-tws-hw02w/hw02-w-05.webp",
      "assets/products/gallery/hw-tws-hw02w/hw02-w-06.webp",
      "assets/products/gallery/hw-tws-hw02w/hw02-w-07.webp",
      "assets/products/gallery/hw-tws-hw02w/hw02-w-08.webp"
    ]
  },
  {
    "id": "hw-tws-hw03",
    "price": 32200,
    "name": "HOWELL Earphone Cable 3.5MM White (HW03-W & HW03-B)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 4.8,
    "reviewsCount": 140,
    "badge": "3.5mm Earphone",
    "sku": "HW03-W & HW03-B",
    "tagline": "3.5mm Earphone | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Earphone Cable 3.5MM White (HW03-W & HW03-B) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "1.2M Cable"
      ],
      "colors": [
        "Black & White Edition"
      ]
    },
    "specs": {
      "SKU Code": "HW03-W & HW03-B",
      "Spesifikasi": "1.2M Cable",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Earphone Cable 3.5MM White (HW03-W & HW03-B) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/earphone/HW03-W & HW03-B.webp",
    "gallery": [
      "assets/products/gallery/hw-tws-hw03/hw03-w_hw03-b-01.webp",
      "assets/products/gallery/hw-tws-hw03/hw03-w_hw03-b-02.webp",
      "assets/products/gallery/hw-tws-hw03/hw03-w_hw03-b-03.webp",
      "assets/products/gallery/hw-tws-hw03/hw03-w_hw03-b-04.webp"
    ]
  },
  {
    "id": "hw-tws-hw04",
    "price": 54200,
    "name": "HOWELL Earphone Cable 3.5MM Black (HW04)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 4.8,
    "reviewsCount": 175,
    "badge": "3.5mm Earphone",
    "sku": "HW04",
    "tagline": "3.5mm Earphone | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Earphone Cable 3.5MM Black (HW04) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "1.2M Cable"
      ],
      "colors": [
        "Metallic Grey"
      ]
    },
    "specs": {
      "SKU Code": "HW04",
      "Spesifikasi": "Standard",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Earphone Cable 3.5MM Black (HW04) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/earphone/HW04.webp",
    "gallery": [
      "assets/products/gallery/hw-tws-hw04/hw04-01.webp",
      "assets/products/gallery/hw-tws-hw04/hw04-02.webp",
      "assets/products/gallery/hw-tws-hw04/hw04-03.webp",
      "assets/products/gallery/hw-tws-hw04/hw04-04.webp"
    ]
  },
  {
    "id": "hw-tws-hw05",
    "price": 35550,
    "name": "HOWELL Earphone Cable 3.5MM White (HW05)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 4.9,
    "reviewsCount": 160,
    "badge": "3.5mm Earphone",
    "sku": "HW05",
    "tagline": "3.5mm Earphone | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Earphone Cable 3.5MM White (HW05) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "1.2M Cable"
      ],
      "colors": [
        "Pure White"
      ]
    },
    "specs": {
      "SKU Code": "HW05",
      "Spesifikasi": "Standard",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Earphone Cable 3.5MM White (HW05) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/earphone/HW05.webp",
    "gallery": [
      "assets/products/gallery/hw-tws-hw05/hw05-01.webp",
      "assets/products/gallery/hw-tws-hw05/hw05-02.webp",
      "assets/products/gallery/hw-tws-hw05/hw05-03.webp",
      "assets/products/gallery/hw-tws-hw05/hw05-04.webp"
    ]
  },
  {
    "id": "hw-tws-hw06",
    "price": 83800,
    "name": "HOWELL Earphone Cable Type C Black (HW06)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 4.8,
    "reviewsCount": 145,
    "badge": "Type-C Earphone",
    "sku": "HW06",
    "tagline": "Type-C Earphone | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Earphone Cable Type C Black (HW06) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Neckband"
      ],
      "colors": [
        "Sport Black"
      ]
    },
    "specs": {
      "SKU Code": "HW06",
      "Spesifikasi": "Standard",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Earphone Cable Type C Black (HW06) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/earphone/HW06.webp",
    "gallery": [
      "assets/products/gallery/hw-tws-hw06/hw06-01.webp",
      "assets/products/gallery/hw-tws-hw06/hw06-02.webp",
      "assets/products/gallery/hw-tws-hw06/hw06-03.webp",
      "assets/products/gallery/hw-tws-hw06/hw06-04.webp"
    ]
  },
  {
    "id": "hw-tws-hw07",
    "price": 69400,
    "name": "HOWELL Earphone Cable Type C Black (HW07)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 4.9,
    "reviewsCount": 185,
    "badge": "Type-C Earphone",
    "sku": "HW07",
    "tagline": "Type-C Earphone | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Earphone Cable Type C Black (HW07) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Earbuds + Case"
      ],
      "colors": [
        "Glossy White"
      ]
    },
    "specs": {
      "SKU Code": "HW07",
      "Spesifikasi": "Standard",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Earphone Cable Type C Black (HW07) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/earphone/HW07.webp",
    "gallery": [
      "assets/products/gallery/hw-tws-hw07/hw07-01.webp",
      "assets/products/gallery/hw-tws-hw07/hw07-02.webp",
      "assets/products/gallery/hw-tws-hw07/hw07-03.webp",
      "assets/products/gallery/hw-tws-hw07/hw07-04.webp",
      "assets/products/gallery/hw-tws-hw07/hw07-05.webp",
      "assets/products/gallery/hw-tws-hw07/hw07-06.webp",
      "assets/products/gallery/hw-tws-hw07/hw07-07.webp"
    ]
  },
  {
    "id": "hw-adp-001",
    "price": 32200,
    "name": "HOWELL Adapter 8K HDMI AF - AF (ADP001)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 210,
    "badge": "Adapter",
    "sku": "ADP001",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter 8K HDMI AF - AF (ADP001) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Adapter"
      ],
      "colors": [
        "Black Gold Plated"
      ]
    },
    "specs": {
      "SKU Code": "ADP001",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter 8K HDMI AF - AF (ADP001) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP001.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-001/adp001-01.webp",
      "assets/products/gallery/hw-adp-001/adp001-02.webp",
      "assets/products/gallery/hw-adp-001/adp001-03.webp",
      "assets/products/gallery/hw-adp-001/adp001-04.webp",
      "assets/products/gallery/hw-adp-001/adp001-05.webp",
      "assets/products/gallery/hw-adp-001/adp001-06.webp",
      "assets/products/gallery/hw-adp-001/adp001-07.webp",
      "assets/products/gallery/hw-adp-001/adp001-08.webp",
      "assets/products/gallery/hw-adp-001/adp001-09.webp",
      "assets/products/gallery/hw-adp-001/adp001-10.webp",
      "assets/products/gallery/hw-adp-001/adp001-11.webp"
    ]
  },
  {
    "id": "hw-adp-series",
    "price": 35000,
    "name": "HOWELL High-Precision Display & Audio Adapter Series (ADP002 - ADP013)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 5,
    "reviewsCount": 180,
    "badge": "Adapter Series",
    "sku": "ADP002 - ADP013",
    "tagline": "Complete Adapter Series | Display & Audio | Gold Plated",
    "summary": "Professional grade display and interconnect adapters from ADP002 through ADP013.",
    "variants": {
      "lengths": [
        "Universal"
      ],
      "colors": [
        "Gold / Black"
      ]
    },
    "specs": {
      "SKU Series": "ADP002 to ADP013",
      "Material": "High Impact PVC + Gold Pins",
      "Warranty": "12-Month Warranty"
    },
    "description": "Versatile adapter selection covering HDMI, DVI, VGA, and DisplayPort requirements.",
    "image": "assets/products/adapter/ADP002 - ADP013.webp"
  },
  {
    "id": "hw-adp-002",
    "price": 14400,
    "name": "HOWELL Adapter 4K HDMI AF - AF (ADP002)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 195,
    "badge": "Adapter",
    "sku": "ADP002",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter 4K HDMI AF - AF (ADP002) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Coupler"
      ],
      "colors": [
        "Black"
      ]
    },
    "specs": {
      "SKU Code": "ADP002",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter 4K HDMI AF - AF (ADP002) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP002.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-002/adp002-01.webp",
      "assets/products/gallery/hw-adp-002/adp002-02.webp",
      "assets/products/gallery/hw-adp-002/adp002-03.webp",
      "assets/products/gallery/hw-adp-002/adp002-04.webp",
      "assets/products/gallery/hw-adp-002/adp002-05.webp",
      "assets/products/gallery/hw-adp-002/adp002-06.webp",
      "assets/products/gallery/hw-adp-002/adp002-07.webp",
      "assets/products/gallery/hw-adp-002/adp002-08.webp",
      "assets/products/gallery/hw-adp-002/adp002-09.webp"
    ]
  },
  {
    "id": "hw-adp-003",
    "price": 32200,
    "name": "HOWELL Adapter 8K HDMI AM - AF 90D (ADP003)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.8,
    "reviewsCount": 140,
    "badge": "Adapter",
    "sku": "ADP003",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter 8K HDMI AM - AF 90D (ADP003) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Adapter"
      ],
      "colors": [
        "Black"
      ]
    },
    "specs": {
      "SKU Code": "ADP003",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter 8K HDMI AM - AF 90D (ADP003) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP003.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-003/adp003-01.webp",
      "assets/products/gallery/hw-adp-003/adp003-02.webp",
      "assets/products/gallery/hw-adp-003/adp003-03.webp",
      "assets/products/gallery/hw-adp-003/adp003-04.webp",
      "assets/products/gallery/hw-adp-003/adp003-05.webp",
      "assets/products/gallery/hw-adp-003/adp003-06.webp",
      "assets/products/gallery/hw-adp-003/adp003-07.webp",
      "assets/products/gallery/hw-adp-003/adp003-08.webp",
      "assets/products/gallery/hw-adp-003/adp003-09.webp",
      "assets/products/gallery/hw-adp-003/adp003-10.webp"
    ]
  },
  {
    "id": "hw-adp-004",
    "price": 32200,
    "name": "HOWELL Adapter 8K HDMI AM - AF 270d (ADP004)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.8,
    "reviewsCount": 135,
    "badge": "Adapter",
    "sku": "ADP004",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter 8K HDMI AM - AF 270d (ADP004) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Adapter"
      ],
      "colors": [
        "Black"
      ]
    },
    "specs": {
      "SKU Code": "ADP004",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter 8K HDMI AM - AF 270d (ADP004) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP004.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-004/adp004-01.webp",
      "assets/products/gallery/hw-adp-004/adp004-02.webp",
      "assets/products/gallery/hw-adp-004/adp004-03.webp",
      "assets/products/gallery/hw-adp-004/adp004-04.webp",
      "assets/products/gallery/hw-adp-004/adp004-05.webp",
      "assets/products/gallery/hw-adp-004/adp004-06.webp",
      "assets/products/gallery/hw-adp-004/adp004-07.webp",
      "assets/products/gallery/hw-adp-004/adp004-08.webp",
      "assets/products/gallery/hw-adp-004/adp004-09.webp",
      "assets/products/gallery/hw-adp-004/adp004-10.webp"
    ]
  },
  {
    "id": "hw-adp-005",
    "price": 35550,
    "name": "HOWELL Adapter 8K HDMI AM - AF Right (ADP005)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 170,
    "badge": "Adapter",
    "sku": "ADP005",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter 8K HDMI AM - AF Right (ADP005) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Adapter"
      ],
      "colors": [
        "Black Gold Plated"
      ]
    },
    "specs": {
      "SKU Code": "ADP005",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter 8K HDMI AM - AF Right (ADP005) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP005.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-005/adp005-01.webp",
      "assets/products/gallery/hw-adp-005/adp005-02.webp",
      "assets/products/gallery/hw-adp-005/adp005-03.webp",
      "assets/products/gallery/hw-adp-005/adp005-04.webp",
      "assets/products/gallery/hw-adp-005/adp005-05.webp",
      "assets/products/gallery/hw-adp-005/adp005-06.webp",
      "assets/products/gallery/hw-adp-005/adp005-07.webp",
      "assets/products/gallery/hw-adp-005/adp005-08.webp",
      "assets/products/gallery/hw-adp-005/adp005-09.webp",
      "assets/products/gallery/hw-adp-005/adp005-10.webp",
      "assets/products/gallery/hw-adp-005/adp005-11.webp",
      "assets/products/gallery/hw-adp-005/adp005-12.webp",
      "assets/products/gallery/hw-adp-005/adp005-13.webp",
      "assets/products/gallery/hw-adp-005/adp005-14.webp",
      "assets/products/gallery/hw-adp-005/adp005-15.webp"
    ]
  },
  {
    "id": "hw-adp-006",
    "price": 35550,
    "name": "HOWELL Adapter 8K HDMI AM - AF Left (ADP006)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 155,
    "badge": "Adapter",
    "sku": "ADP006",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter 8K HDMI AM - AF Left (ADP006) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Adapter"
      ],
      "colors": [
        "Black Gold Plated"
      ]
    },
    "specs": {
      "SKU Code": "ADP006",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter 8K HDMI AM - AF Left (ADP006) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP006.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-006/adp006-01.webp",
      "assets/products/gallery/hw-adp-006/adp006-02.webp",
      "assets/products/gallery/hw-adp-006/adp006-03.webp",
      "assets/products/gallery/hw-adp-006/adp006-04.webp",
      "assets/products/gallery/hw-adp-006/adp006-05.webp",
      "assets/products/gallery/hw-adp-006/adp006-06.webp",
      "assets/products/gallery/hw-adp-006/adp006-07.webp",
      "assets/products/gallery/hw-adp-006/adp006-08.webp",
      "assets/products/gallery/hw-adp-006/adp006-09.webp",
      "assets/products/gallery/hw-adp-006/adp006-10.webp",
      "assets/products/gallery/hw-adp-006/adp006-11.webp",
      "assets/products/gallery/hw-adp-006/adp006-12.webp",
      "assets/products/gallery/hw-adp-006/adp006-13.webp",
      "assets/products/gallery/hw-adp-006/adp006-14.webp",
      "assets/products/gallery/hw-adp-006/adp006-15.webp"
    ]
  },
  {
    "id": "hw-adp-007",
    "price": 32200,
    "name": "HOWELL Adapter 8K HDMI AM - AF (ADP007)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.8,
    "reviewsCount": 125,
    "badge": "Adapter",
    "sku": "ADP007",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter 8K HDMI AM - AF (ADP007) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Adapter"
      ],
      "colors": [
        "White / Black"
      ]
    },
    "specs": {
      "SKU Code": "ADP007",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter 8K HDMI AM - AF (ADP007) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP007.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-007/adp007-01.webp",
      "assets/products/gallery/hw-adp-007/adp007-02.webp",
      "assets/products/gallery/hw-adp-007/adp007-03.webp",
      "assets/products/gallery/hw-adp-007/adp007-04.webp",
      "assets/products/gallery/hw-adp-007/adp007-05.webp"
    ]
  },
  {
    "id": "hw-adp-008",
    "price": 32200,
    "name": "HOWELL Adapter 8K HDMI AM - AM (ADP008)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.8,
    "reviewsCount": 130,
    "badge": "Adapter",
    "sku": "ADP008",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter 8K HDMI AM - AM (ADP008) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Adapter"
      ],
      "colors": [
        "White / Black"
      ]
    },
    "specs": {
      "SKU Code": "ADP008",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter 8K HDMI AM - AM (ADP008) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP008.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-008/adp008-01.webp",
      "assets/products/gallery/hw-adp-008/adp008-02.webp",
      "assets/products/gallery/hw-adp-008/adp008-03.webp",
      "assets/products/gallery/hw-adp-008/adp008-04.webp",
      "assets/products/gallery/hw-adp-008/adp008-05.webp",
      "assets/products/gallery/hw-adp-008/adp008-06.webp",
      "assets/products/gallery/hw-adp-008/adp008-07.webp",
      "assets/products/gallery/hw-adp-008/adp008-08.webp"
    ]
  },
  {
    "id": "hw-adp-009",
    "price": 14400,
    "name": "HOWELL Adapter 4K HDMI AM - AF 90D (ADP009)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 185,
    "badge": "Adapter",
    "sku": "ADP009",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter 4K HDMI AM - AF 90D (ADP009) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Adapter Dongle"
      ],
      "colors": [
        "Black"
      ]
    },
    "specs": {
      "SKU Code": "ADP009",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter 4K HDMI AM - AF 90D (ADP009) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP009.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-009/adp009-01.webp",
      "assets/products/gallery/hw-adp-009/adp009-02.webp",
      "assets/products/gallery/hw-adp-009/adp009-03.webp",
      "assets/products/gallery/hw-adp-009/adp009-04.webp",
      "assets/products/gallery/hw-adp-009/adp009-05.webp",
      "assets/products/gallery/hw-adp-009/adp009-06.webp",
      "assets/products/gallery/hw-adp-009/adp009-07.webp",
      "assets/products/gallery/hw-adp-009/adp009-08.webp",
      "assets/products/gallery/hw-adp-009/adp009-09.webp",
      "assets/products/gallery/hw-adp-009/adp009-10.webp",
      "assets/products/gallery/hw-adp-009/adp009-11.webp"
    ]
  },
  {
    "id": "hw-adp-010",
    "price": 14400,
    "name": "HOWELL Adapter 4K HDMI AM - AF 270d (ADP010)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 165,
    "badge": "Adapter",
    "sku": "ADP010",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter 4K HDMI AM - AF 270d (ADP010) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Adapter Dongle"
      ],
      "colors": [
        "White"
      ]
    },
    "specs": {
      "SKU Code": "ADP010",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter 4K HDMI AM - AF 270d (ADP010) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP010.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-010/adp010-01.webp",
      "assets/products/gallery/hw-adp-010/adp010-02.webp",
      "assets/products/gallery/hw-adp-010/adp010-03.webp",
      "assets/products/gallery/hw-adp-010/adp010-04.webp",
      "assets/products/gallery/hw-adp-010/adp010-05.webp",
      "assets/products/gallery/hw-adp-010/adp010-06.webp",
      "assets/products/gallery/hw-adp-010/adp010-07.webp",
      "assets/products/gallery/hw-adp-010/adp010-08.webp",
      "assets/products/gallery/hw-adp-010/adp010-09.webp",
      "assets/products/gallery/hw-adp-010/adp010-10.webp",
      "assets/products/gallery/hw-adp-010/adp010-11.webp"
    ]
  },
  {
    "id": "hw-adp-011",
    "price": 23200,
    "name": "HOWELL Adapter 4K HDMI AM - AF Left (ADP011)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.8,
    "reviewsCount": 150,
    "badge": "Adapter",
    "sku": "ADP011",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter 4K HDMI AM - AF Left (ADP011) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Adapter Dongle"
      ],
      "colors": [
        "Black"
      ]
    },
    "specs": {
      "SKU Code": "ADP011",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter 4K HDMI AM - AF Left (ADP011) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP011.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-011/adp011-01.webp",
      "assets/products/gallery/hw-adp-011/adp011-02.webp",
      "assets/products/gallery/hw-adp-011/adp011-03.webp",
      "assets/products/gallery/hw-adp-011/adp011-04.webp",
      "assets/products/gallery/hw-adp-011/adp011-05.webp",
      "assets/products/gallery/hw-adp-011/adp011-06.webp",
      "assets/products/gallery/hw-adp-011/adp011-07.webp",
      "assets/products/gallery/hw-adp-011/adp011-08.webp",
      "assets/products/gallery/hw-adp-011/adp011-09.webp",
      "assets/products/gallery/hw-adp-011/adp011-10.webp",
      "assets/products/gallery/hw-adp-011/adp011-11.webp",
      "assets/products/gallery/hw-adp-011/adp011-12.webp",
      "assets/products/gallery/hw-adp-011/adp011-13.webp"
    ]
  },
  {
    "id": "hw-adp-012",
    "price": 23200,
    "name": "HOWELL Adapter 4K HDMI AM - AF Right (ADP012)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.8,
    "reviewsCount": 140,
    "badge": "Adapter",
    "sku": "ADP012",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter 4K HDMI AM - AF Right (ADP012) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Adapter Dongle"
      ],
      "colors": [
        "White"
      ]
    },
    "specs": {
      "SKU Code": "ADP012",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter 4K HDMI AM - AF Right (ADP012) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP012.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-012/adp012-01.webp",
      "assets/products/gallery/hw-adp-012/adp012-02.webp",
      "assets/products/gallery/hw-adp-012/adp012-03.webp",
      "assets/products/gallery/hw-adp-012/adp012-04.webp",
      "assets/products/gallery/hw-adp-012/adp012-05.webp",
      "assets/products/gallery/hw-adp-012/adp012-06.webp",
      "assets/products/gallery/hw-adp-012/adp012-07.webp",
      "assets/products/gallery/hw-adp-012/adp012-08.webp",
      "assets/products/gallery/hw-adp-012/adp012-09.webp",
      "assets/products/gallery/hw-adp-012/adp012-10.webp",
      "assets/products/gallery/hw-adp-012/adp012-11.webp",
      "assets/products/gallery/hw-adp-012/adp012-12.webp",
      "assets/products/gallery/hw-adp-012/adp012-13.webp"
    ]
  },
  {
    "id": "hw-adp-013",
    "price": 14400,
    "name": "HOWELL Adapter 4K HDMI AM - AF (ADP013)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 135,
    "badge": "Adapter",
    "sku": "ADP013",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter 4K HDMI AM - AF (ADP013) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Adapter Dongle"
      ],
      "colors": [
        "Black"
      ]
    },
    "specs": {
      "SKU Code": "ADP013",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter 4K HDMI AM - AF (ADP013) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP013.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-013/adp013-01.webp",
      "assets/products/gallery/hw-adp-013/adp013-02.webp",
      "assets/products/gallery/hw-adp-013/adp013-03.webp",
      "assets/products/gallery/hw-adp-013/adp013-04.webp",
      "assets/products/gallery/hw-adp-013/adp013-05.webp",
      "assets/products/gallery/hw-adp-013/adp013-06.webp",
      "assets/products/gallery/hw-adp-013/adp013-07.webp",
      "assets/products/gallery/hw-adp-013/adp013-08.webp",
      "assets/products/gallery/hw-adp-013/adp013-09.webp"
    ]
  },
  {
    "id": "hw-adp-014",
    "price": 32200,
    "name": "HOWELL Adapter 8K Mini HDMI (CM) - HDMI (AF) (ADP014)",
    "category": "computer-acc",
    "categoryName": "Computer Acc",
    "rating": 4.9,
    "reviewsCount": 220,
    "badge": "Adapter",
    "sku": "ADP014",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter 8K Mini HDMI (CM) - HDMI (AF) (ADP014) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Plug"
      ],
      "colors": [
        "Space Grey Metal"
      ]
    },
    "specs": {
      "SKU Code": "ADP014",
      "Spesifikasi": "Standard",
      "Kategori": "Computer Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter 8K Mini HDMI (CM) - HDMI (AF) (ADP014) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP014.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-014/adp014-01.webp",
      "assets/products/gallery/hw-adp-014/adp014-02.webp",
      "assets/products/gallery/hw-adp-014/adp014-03.webp",
      "assets/products/gallery/hw-adp-014/adp014-04.webp",
      "assets/products/gallery/hw-adp-014/adp014-05.webp",
      "assets/products/gallery/hw-adp-014/adp014-06.webp",
      "assets/products/gallery/hw-adp-014/adp014-07.webp",
      "assets/products/gallery/hw-adp-014/adp014-08.webp",
      "assets/products/gallery/hw-adp-014/adp014-09.webp"
    ]
  },
  {
    "id": "hw-adp-015",
    "price": 16100,
    "name": "HOWELL Adapter 4K Mini HDMI (CM) - HDMI (AF) (ADP015)",
    "category": "computer-acc",
    "categoryName": "Computer Acc",
    "rating": 4.9,
    "reviewsCount": 240,
    "badge": "Adapter",
    "sku": "ADP015",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter 4K Mini HDMI (CM) - HDMI (AF) (ADP015) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Plug"
      ],
      "colors": [
        "Space Grey Metal"
      ]
    },
    "specs": {
      "SKU Code": "ADP015",
      "Spesifikasi": "Standard",
      "Kategori": "Computer Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter 4K Mini HDMI (CM) - HDMI (AF) (ADP015) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP015.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-015/adp015-01.webp",
      "assets/products/gallery/hw-adp-015/adp015-02.webp",
      "assets/products/gallery/hw-adp-015/adp015-03.webp",
      "assets/products/gallery/hw-adp-015/adp015-04.webp",
      "assets/products/gallery/hw-adp-015/adp015-05.webp",
      "assets/products/gallery/hw-adp-015/adp015-06.webp",
      "assets/products/gallery/hw-adp-015/adp015-07.webp",
      "assets/products/gallery/hw-adp-015/adp015-08.webp",
      "assets/products/gallery/hw-adp-015/adp015-09.webp"
    ]
  },
  {
    "id": "hw-adp-016",
    "price": 28450,
    "name": "HOWELL Adapter 4K HDMI 3IN1 (micro+mini) - HDMI (AF) (ADP016)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.8,
    "reviewsCount": 175,
    "badge": "Adapter",
    "sku": "ADP016",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter 4K HDMI 3IN1 (micro+mini) - HDMI (AF) (ADP016) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Plug"
      ],
      "colors": [
        "Black / Silver"
      ]
    },
    "specs": {
      "SKU Code": "ADP016",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter 4K HDMI 3IN1 (micro+mini) - HDMI (AF) (ADP016) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP016.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-016/adp016-01.webp",
      "assets/products/gallery/hw-adp-016/adp016-02.webp",
      "assets/products/gallery/hw-adp-016/adp016-03.webp",
      "assets/products/gallery/hw-adp-016/adp016-04.webp",
      "assets/products/gallery/hw-adp-016/adp016-05.webp",
      "assets/products/gallery/hw-adp-016/adp016-06.webp",
      "assets/products/gallery/hw-adp-016/adp016-07.webp",
      "assets/products/gallery/hw-adp-016/adp016-08.webp",
      "assets/products/gallery/hw-adp-016/adp016-09.webp"
    ]
  },
  {
    "id": "hw-adp-017",
    "price": 32200,
    "name": "HOWELL Adapter 8K Micro HDMI (DM) - HDMI (AF) (ADP017)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.8,
    "reviewsCount": 160,
    "badge": "Adapter",
    "sku": "ADP017",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter 8K Micro HDMI (DM) - HDMI (AF) (ADP017) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Plug"
      ],
      "colors": [
        "Black / Silver"
      ]
    },
    "specs": {
      "SKU Code": "ADP017",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter 8K Micro HDMI (DM) - HDMI (AF) (ADP017) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP017.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-017/adp017-01.webp",
      "assets/products/gallery/hw-adp-017/adp017-02.webp",
      "assets/products/gallery/hw-adp-017/adp017-03.webp",
      "assets/products/gallery/hw-adp-017/adp017-04.webp",
      "assets/products/gallery/hw-adp-017/adp017-05.webp",
      "assets/products/gallery/hw-adp-017/adp017-06.webp",
      "assets/products/gallery/hw-adp-017/adp017-07.webp",
      "assets/products/gallery/hw-adp-017/adp017-08.webp",
      "assets/products/gallery/hw-adp-017/adp017-09.webp",
      "assets/products/gallery/hw-adp-017/adp017-10.webp",
      "assets/products/gallery/hw-adp-017/adp017-11.webp"
    ]
  },
  {
    "id": "hw-adp-018",
    "price": 16100,
    "name": "HOWELL Adapter 4K Micro HDMI (DM) - HDMI (AF) (ADP018)",
    "category": "computer-acc",
    "categoryName": "Computer Acc",
    "rating": 4.8,
    "reviewsCount": 130,
    "badge": "Adapter",
    "sku": "ADP018",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter 4K Micro HDMI (DM) - HDMI (AF) (ADP018) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Adapter"
      ],
      "colors": [
        "Black PVC"
      ]
    },
    "specs": {
      "SKU Code": "ADP018",
      "Spesifikasi": "Standard",
      "Kategori": "Computer Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter 4K Micro HDMI (DM) - HDMI (AF) (ADP018) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP018.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-018/adp018-01.webp",
      "assets/products/gallery/hw-adp-018/adp018-02.webp",
      "assets/products/gallery/hw-adp-018/adp018-03.webp",
      "assets/products/gallery/hw-adp-018/adp018-04.webp",
      "assets/products/gallery/hw-adp-018/adp018-05.webp",
      "assets/products/gallery/hw-adp-018/adp018-06.webp",
      "assets/products/gallery/hw-adp-018/adp018-07.webp",
      "assets/products/gallery/hw-adp-018/adp018-08.webp",
      "assets/products/gallery/hw-adp-018/adp018-09.webp",
      "assets/products/gallery/hw-adp-018/adp018-10.webp"
    ]
  },
  {
    "id": "hw-adp-019",
    "price": 23700,
    "name": "HOWELL Adapter USB 3.0 AM - AF (ADP019)",
    "category": "computer-acc",
    "categoryName": "Computer Acc",
    "rating": 4.8,
    "reviewsCount": 140,
    "badge": "Adapter",
    "sku": "ADP019",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter USB 3.0 AM - AF (ADP019) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Coupler"
      ],
      "colors": [
        "Black"
      ]
    },
    "specs": {
      "SKU Code": "ADP019",
      "Spesifikasi": "Standard",
      "Kategori": "Computer Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter USB 3.0 AM - AF (ADP019) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP019.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-019/adp019-01.webp",
      "assets/products/gallery/hw-adp-019/adp019-02.webp",
      "assets/products/gallery/hw-adp-019/adp019-03.webp",
      "assets/products/gallery/hw-adp-019/adp019-04.webp",
      "assets/products/gallery/hw-adp-019/adp019-05.webp",
      "assets/products/gallery/hw-adp-019/adp019-06.webp",
      "assets/products/gallery/hw-adp-019/adp019-07.webp",
      "assets/products/gallery/hw-adp-019/adp019-08.webp"
    ]
  },
  {
    "id": "hw-adp-020",
    "price": 23700,
    "name": "HOWELL Adapter USB 3.0 AM - AM (ADP020)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 195,
    "badge": "Adapter",
    "sku": "ADP020",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter USB 3.0 AM - AM (ADP020) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Audio Plug"
      ],
      "colors": [
        "Full Gold Plated"
      ]
    },
    "specs": {
      "SKU Code": "ADP020",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter USB 3.0 AM - AM (ADP020) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP020.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-020/adp020-01.webp",
      "assets/products/gallery/hw-adp-020/adp020-02.webp",
      "assets/products/gallery/hw-adp-020/adp020-03.webp",
      "assets/products/gallery/hw-adp-020/adp020-04.webp",
      "assets/products/gallery/hw-adp-020/adp020-05.webp",
      "assets/products/gallery/hw-adp-020/adp020-06.webp",
      "assets/products/gallery/hw-adp-020/adp020-07.webp",
      "assets/products/gallery/hw-adp-020/adp020-08.webp",
      "assets/products/gallery/hw-adp-020/adp020-09.webp"
    ]
  },
  {
    "id": "hw-adp-021",
    "price": 23700,
    "name": "HOWELL Adapter USB 3.0 AF - AF (ADP021)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 205,
    "badge": "Adapter",
    "sku": "ADP021",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter USB 3.0 AF - AF (ADP021) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Audio Plug"
      ],
      "colors": [
        "Full Gold Plated"
      ]
    },
    "specs": {
      "SKU Code": "ADP021",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter USB 3.0 AF - AF (ADP021) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP021.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-021/adp021-01.webp",
      "assets/products/gallery/hw-adp-021/adp021-02.webp",
      "assets/products/gallery/hw-adp-021/adp021-03.webp",
      "assets/products/gallery/hw-adp-021/adp021-04.webp",
      "assets/products/gallery/hw-adp-021/adp021-05.webp",
      "assets/products/gallery/hw-adp-021/adp021-06.webp",
      "assets/products/gallery/hw-adp-021/adp021-07.webp",
      "assets/products/gallery/hw-adp-021/adp021-08.webp",
      "assets/products/gallery/hw-adp-021/adp021-09.webp"
    ]
  },
  {
    "id": "hw-adp-022",
    "price": 28450,
    "name": "HOWELL Adapter USB 3.0 AM - AF Right (ADP022)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.8,
    "reviewsCount": 150,
    "badge": "Adapter",
    "sku": "ADP022",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter USB 3.0 AM - AF Right (ADP022) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Adapter"
      ],
      "colors": [
        "Black / Red / White"
      ]
    },
    "specs": {
      "SKU Code": "ADP022",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter USB 3.0 AM - AF Right (ADP022) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP022.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-022/adp022-01.webp",
      "assets/products/gallery/hw-adp-022/adp022-02.webp",
      "assets/products/gallery/hw-adp-022/adp022-03.webp",
      "assets/products/gallery/hw-adp-022/adp022-04.webp",
      "assets/products/gallery/hw-adp-022/adp022-05.webp",
      "assets/products/gallery/hw-adp-022/adp022-06.webp",
      "assets/products/gallery/hw-adp-022/adp022-07.webp",
      "assets/products/gallery/hw-adp-022/adp022-08.webp",
      "assets/products/gallery/hw-adp-022/adp022-09.webp",
      "assets/products/gallery/hw-adp-022/adp022-10.webp",
      "assets/products/gallery/hw-adp-022/adp022-11.webp",
      "assets/products/gallery/hw-adp-022/adp022-12.webp",
      "assets/products/gallery/hw-adp-022/adp022-13.webp"
    ]
  },
  {
    "id": "hw-adp-023",
    "price": 28450,
    "name": "HOWELL Adapter USB 3.0 AM - AF Left (ADP023)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.8,
    "reviewsCount": 145,
    "badge": "Adapter",
    "sku": "ADP023",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter USB 3.0 AM - AF Left (ADP023) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Adapter"
      ],
      "colors": [
        "Black Gold Plated"
      ]
    },
    "specs": {
      "SKU Code": "ADP023",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter USB 3.0 AM - AF Left (ADP023) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP023.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-023/adp023-01.webp",
      "assets/products/gallery/hw-adp-023/adp023-02.webp",
      "assets/products/gallery/hw-adp-023/adp023-03.webp",
      "assets/products/gallery/hw-adp-023/adp023-04.webp",
      "assets/products/gallery/hw-adp-023/adp023-05.webp",
      "assets/products/gallery/hw-adp-023/adp023-06.webp",
      "assets/products/gallery/hw-adp-023/adp023-07.webp",
      "assets/products/gallery/hw-adp-023/adp023-08.webp",
      "assets/products/gallery/hw-adp-023/adp023-09.webp",
      "assets/products/gallery/hw-adp-023/adp023-10.webp",
      "assets/products/gallery/hw-adp-023/adp023-11.webp",
      "assets/products/gallery/hw-adp-023/adp023-12.webp",
      "assets/products/gallery/hw-adp-023/adp023-13.webp"
    ]
  },
  {
    "id": "hw-adp-024",
    "price": 28450,
    "name": "HOWELL Adapter USB 3.0 AM - AF 90D (ADP024)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.8,
    "reviewsCount": 120,
    "badge": "Adapter",
    "sku": "ADP024",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter USB 3.0 AM - AF 90D (ADP024) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Coupler"
      ],
      "colors": [
        "Gold / Silver"
      ]
    },
    "specs": {
      "SKU Code": "ADP024",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter USB 3.0 AM - AF 90D (ADP024) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP024.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-024/adp024-01.webp",
      "assets/products/gallery/hw-adp-024/adp024-02.webp",
      "assets/products/gallery/hw-adp-024/adp024-03.webp",
      "assets/products/gallery/hw-adp-024/adp024-04.webp",
      "assets/products/gallery/hw-adp-024/adp024-05.webp",
      "assets/products/gallery/hw-adp-024/adp024-06.webp",
      "assets/products/gallery/hw-adp-024/adp024-07.webp",
      "assets/products/gallery/hw-adp-024/adp024-08.webp",
      "assets/products/gallery/hw-adp-024/adp024-09.webp",
      "assets/products/gallery/hw-adp-024/adp024-10.webp",
      "assets/products/gallery/hw-adp-024/adp024-11.webp"
    ]
  },
  {
    "id": "hw-adp-025",
    "price": 28450,
    "name": "HOWELL Adapter USB 3.0 AM - AF 270d (ADP025)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 135,
    "badge": "Adapter",
    "sku": "ADP025",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter USB 3.0 AM - AF 270d (ADP025) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Adapter"
      ],
      "colors": [
        "Gold Plated Tip"
      ]
    },
    "specs": {
      "SKU Code": "ADP025",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter USB 3.0 AM - AF 270d (ADP025) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP025.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-025/adp025-01.webp",
      "assets/products/gallery/hw-adp-025/adp025-02.webp",
      "assets/products/gallery/hw-adp-025/adp025-03.webp",
      "assets/products/gallery/hw-adp-025/adp025-04.webp",
      "assets/products/gallery/hw-adp-025/adp025-05.webp",
      "assets/products/gallery/hw-adp-025/adp025-06.webp",
      "assets/products/gallery/hw-adp-025/adp025-07.webp",
      "assets/products/gallery/hw-adp-025/adp025-08.webp",
      "assets/products/gallery/hw-adp-025/adp025-09.webp",
      "assets/products/gallery/hw-adp-025/adp025-10.webp",
      "assets/products/gallery/hw-adp-025/adp025-11.webp"
    ]
  },
  {
    "id": "hw-adp-026",
    "price": 32200,
    "name": "HOWELL Adapter USB 3.0 Af- AF Keystone (ADP026)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 125,
    "badge": "Adapter",
    "sku": "ADP026",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter USB 3.0 Af- AF Keystone (ADP026) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Coupler"
      ],
      "colors": [
        "Black Gold"
      ]
    },
    "specs": {
      "SKU Code": "ADP026",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter USB 3.0 Af- AF Keystone (ADP026) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP026.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-026/adp026-01.webp",
      "assets/products/gallery/hw-adp-026/adp026-02.webp",
      "assets/products/gallery/hw-adp-026/adp026-03.webp",
      "assets/products/gallery/hw-adp-026/adp026-04.webp",
      "assets/products/gallery/hw-adp-026/adp026-05.webp",
      "assets/products/gallery/hw-adp-026/adp026-06.webp",
      "assets/products/gallery/hw-adp-026/adp026-07.webp",
      "assets/products/gallery/hw-adp-026/adp026-08.webp",
      "assets/products/gallery/hw-adp-026/adp026-09.webp"
    ]
  },
  {
    "id": "hw-adp-027",
    "price": 22000,
    "name": "HOWELL Adapter RJ45 FF Keystone (ADP027)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 160,
    "badge": "Adapter",
    "sku": "ADP027",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter RJ45 FF Keystone (ADP027) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Adapter"
      ],
      "colors": [
        "Gold Plated"
      ]
    },
    "specs": {
      "SKU Code": "ADP027",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter RJ45 FF Keystone (ADP027) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP027.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-027/adp027-01.webp",
      "assets/products/gallery/hw-adp-027/adp027-02.webp",
      "assets/products/gallery/hw-adp-027/adp027-03.webp",
      "assets/products/gallery/hw-adp-027/adp027-04.webp",
      "assets/products/gallery/hw-adp-027/adp027-05.webp",
      "assets/products/gallery/hw-adp-027/adp027-06.webp",
      "assets/products/gallery/hw-adp-027/adp027-07.webp",
      "assets/products/gallery/hw-adp-027/adp027-08.webp"
    ]
  },
  {
    "id": "hw-adp-028",
    "price": 43200,
    "name": "HOWELL Adapter USB 3.0 Type C FF Keystone (ADP028)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 210,
    "badge": "Adapter",
    "sku": "ADP028",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter USB 3.0 Type C FF Keystone (ADP028) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Dongle 10cm"
      ],
      "colors": [
        "Silver Aluminum"
      ]
    },
    "specs": {
      "SKU Code": "ADP028",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter USB 3.0 Type C FF Keystone (ADP028) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP028.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-028/adp028-01.webp",
      "assets/products/gallery/hw-adp-028/adp028-02.webp",
      "assets/products/gallery/hw-adp-028/adp028-03.webp",
      "assets/products/gallery/hw-adp-028/adp028-04.webp",
      "assets/products/gallery/hw-adp-028/adp028-05.webp",
      "assets/products/gallery/hw-adp-028/adp028-06.webp",
      "assets/products/gallery/hw-adp-028/adp028-07.webp",
      "assets/products/gallery/hw-adp-028/adp028-08.webp"
    ]
  },
  {
    "id": "hw-adp-029",
    "price": 22000,
    "name": "HOWELL Coupler RJ45 FF (ADP029)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 195,
    "badge": "Coupler",
    "sku": "ADP029",
    "tagline": "Coupler | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Coupler RJ45 FF (ADP029) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Dongle 10cm"
      ],
      "colors": [
        "Pure White"
      ]
    },
    "specs": {
      "SKU Code": "ADP029",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Coupler RJ45 FF (ADP029) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP029.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-029/adp029-01.webp",
      "assets/products/gallery/hw-adp-029/adp029-02.webp",
      "assets/products/gallery/hw-adp-029/adp029-03.webp",
      "assets/products/gallery/hw-adp-029/adp029-04.webp",
      "assets/products/gallery/hw-adp-029/adp029-05.webp",
      "assets/products/gallery/hw-adp-029/adp029-06.webp",
      "assets/products/gallery/hw-adp-029/adp029-07.webp",
      "assets/products/gallery/hw-adp-029/adp029-08.webp",
      "assets/products/gallery/hw-adp-029/adp029-09.webp"
    ]
  },
  {
    "id": "hw-adp-030",
    "price": 54200,
    "name": "HOWELL Coupler RJ45 FF Aluminum (ADP030)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 180,
    "badge": "Coupler",
    "sku": "ADP030",
    "tagline": "Coupler | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Coupler RJ45 FF Aluminum (ADP030) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Coupler"
      ],
      "colors": [
        "White / Black"
      ]
    },
    "specs": {
      "SKU Code": "ADP030",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Coupler RJ45 FF Aluminum (ADP030) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP030.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-030/adp030-01.webp",
      "assets/products/gallery/hw-adp-030/adp030-02.webp",
      "assets/products/gallery/hw-adp-030/adp030-03.webp",
      "assets/products/gallery/hw-adp-030/adp030-04.webp",
      "assets/products/gallery/hw-adp-030/adp030-05.webp",
      "assets/products/gallery/hw-adp-030/adp030-06.webp",
      "assets/products/gallery/hw-adp-030/adp030-07.webp",
      "assets/products/gallery/hw-adp-030/adp030-08.webp",
      "assets/products/gallery/hw-adp-030/adp030-09.webp"
    ]
  },
  {
    "id": "hw-adp-031",
    "price": 33850,
    "name": "HOWELL Splitter RJ45 1X2 (ADP031)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.8,
    "reviewsCount": 160,
    "badge": "ADP031",
    "sku": "ADP031",
    "tagline": "ADP031 | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Splitter RJ45 1X2 (ADP031) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Adapter"
      ],
      "colors": [
        "Black"
      ]
    },
    "specs": {
      "SKU Code": "ADP031",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Splitter RJ45 1X2 (ADP031) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP031.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-031/adp031-01.webp",
      "assets/products/gallery/hw-adp-031/adp031-02.webp",
      "assets/products/gallery/hw-adp-031/adp031-03.webp",
      "assets/products/gallery/hw-adp-031/adp031-04.webp",
      "assets/products/gallery/hw-adp-031/adp031-05.webp",
      "assets/products/gallery/hw-adp-031/adp031-06.webp",
      "assets/products/gallery/hw-adp-031/adp031-07.webp",
      "assets/products/gallery/hw-adp-031/adp031-08.webp",
      "assets/products/gallery/hw-adp-031/adp031-09.webp"
    ]
  },
  {
    "id": "hw-adp-032",
    "price": 43200,
    "name": "HOWELL Adapter USB Type C MF (ADP032)",
    "category": "computer-acc",
    "categoryName": "Computer Acc",
    "rating": 4.9,
    "reviewsCount": 215,
    "badge": "Adapter",
    "sku": "ADP032",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter USB Type C MF (ADP032) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Dongle 15cm"
      ],
      "colors": [
        "Silver Aluminum"
      ]
    },
    "specs": {
      "SKU Code": "ADP032",
      "Spesifikasi": "Standard",
      "Kategori": "Computer Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter USB Type C MF (ADP032) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP032.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-032/adp032-01.webp",
      "assets/products/gallery/hw-adp-032/adp032-02.webp",
      "assets/products/gallery/hw-adp-032/adp032-03.webp",
      "assets/products/gallery/hw-adp-032/adp032-04.webp",
      "assets/products/gallery/hw-adp-032/adp032-05.webp",
      "assets/products/gallery/hw-adp-032/adp032-06.webp",
      "assets/products/gallery/hw-adp-032/adp032-07.webp",
      "assets/products/gallery/hw-adp-032/adp032-08.webp",
      "assets/products/gallery/hw-adp-032/adp032-09.webp"
    ]
  },
  {
    "id": "hw-adp-033",
    "price": 43200,
    "name": "HOWELL Adapter USB Type C 90D MF (ADP033)",
    "category": "computer-acc",
    "categoryName": "Computer Acc",
    "rating": 5,
    "reviewsCount": 230,
    "badge": "Adapter",
    "sku": "ADP033",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter USB Type C 90D MF (ADP033) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Dongle 15cm"
      ],
      "colors": [
        "Space Grey Aluminum"
      ]
    },
    "specs": {
      "SKU Code": "ADP033",
      "Spesifikasi": "Standard",
      "Kategori": "Computer Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter USB Type C 90D MF (ADP033) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP033.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-033/adp033-01.webp",
      "assets/products/gallery/hw-adp-033/adp033-02.webp",
      "assets/products/gallery/hw-adp-033/adp033-03.webp",
      "assets/products/gallery/hw-adp-033/adp033-04.webp",
      "assets/products/gallery/hw-adp-033/adp033-05.webp",
      "assets/products/gallery/hw-adp-033/adp033-06.webp",
      "assets/products/gallery/hw-adp-033/adp033-07.webp",
      "assets/products/gallery/hw-adp-033/adp033-08.webp"
    ]
  },
  {
    "id": "hw-adp-035",
    "price": 43200,
    "name": "HOWELL Adapter USB 3.0 Type C (m) - USB AF (ADP035)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.8,
    "reviewsCount": 150,
    "badge": "Adapter",
    "sku": "ADP035",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter USB 3.0 Type C (m) - USB AF (ADP035) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Adapter Dongle"
      ],
      "colors": [
        "Black"
      ]
    },
    "specs": {
      "SKU Code": "ADP035",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter USB 3.0 Type C (m) - USB AF (ADP035) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP035.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-035/adp035-01.webp",
      "assets/products/gallery/hw-adp-035/adp035-02.webp",
      "assets/products/gallery/hw-adp-035/adp035-03.webp",
      "assets/products/gallery/hw-adp-035/adp035-04.webp",
      "assets/products/gallery/hw-adp-035/adp035-05.webp",
      "assets/products/gallery/hw-adp-035/adp035-06.webp",
      "assets/products/gallery/hw-adp-035/adp035-07.webp",
      "assets/products/gallery/hw-adp-035/adp035-08.webp",
      "assets/products/gallery/hw-adp-035/adp035-09.webp"
    ]
  },
  {
    "id": "hw-adp-037",
    "price": 54200,
    "name": "HOWELL Adapter 4K DP (m) - HDMI (AF) (ADP037)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 185,
    "badge": "Adapter",
    "sku": "ADP037",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter 4K DP (m) - HDMI (AF) (ADP037) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Adapter Dongle"
      ],
      "colors": [
        "Black"
      ]
    },
    "specs": {
      "SKU Code": "ADP037",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter 4K DP (m) - HDMI (AF) (ADP037) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP037.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-037/adp037-01.webp",
      "assets/products/gallery/hw-adp-037/adp037-02.webp",
      "assets/products/gallery/hw-adp-037/adp037-03.webp",
      "assets/products/gallery/hw-adp-037/adp037-04.webp",
      "assets/products/gallery/hw-adp-037/adp037-05.webp",
      "assets/products/gallery/hw-adp-037/adp037-06.webp",
      "assets/products/gallery/hw-adp-037/adp037-07.webp",
      "assets/products/gallery/hw-adp-037/adp037-08.webp"
    ]
  },
  {
    "id": "hw-adp-038",
    "price": 54200,
    "name": "HOWELL Adapter 4K DP (m) - Mini DP (f) (ADP038)",
    "category": "computer-acc",
    "categoryName": "Computer Acc",
    "rating": 5,
    "reviewsCount": 240,
    "badge": "Adapter",
    "sku": "ADP038",
    "tagline": "Adapter | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter 4K DP (m) - Mini DP (f) (ADP038) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "Hub 15cm Cable"
      ],
      "colors": [
        "Space Grey Aluminum"
      ]
    },
    "specs": {
      "SKU Code": "ADP038",
      "Spesifikasi": "Standard",
      "Kategori": "Computer Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter 4K DP (m) - Mini DP (f) (ADP038) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/adapter/ADP038.webp",
    "gallery": [
      "assets/products/gallery/hw-adp-038/adp038-01.webp",
      "assets/products/gallery/hw-adp-038/adp038-02.webp",
      "assets/products/gallery/hw-adp-038/adp038-03.webp",
      "assets/products/gallery/hw-adp-038/adp038-04.webp",
      "assets/products/gallery/hw-adp-038/adp038-05.webp",
      "assets/products/gallery/hw-adp-038/adp038-06.webp",
      "assets/products/gallery/hw-adp-038/adp038-07.webp",
      "assets/products/gallery/hw-adp-038/adp038-08.webp",
      "assets/products/gallery/hw-adp-038/adp038-09.webp"
    ]
  },
  {
    "id": "hw-dp-8k-dp0203",
    "price": 1210000,
    "name": "HOWELL Kabel FO DP - DP 8K 60HZ (DP0203)",
    "category": "displayport",
    "categoryName": "DisplayPort 8K / 16K",
    "rating": 4.9,
    "reviewsCount": 310,
    "badge": "DP Fiber 8K",
    "sku": "DP0203",
    "tagline": "DP Fiber 8K | 20M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel FO DP - DP 8K 60HZ (DP0203) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "20M"
      ],
      "colors": [
        "Black PVC"
      ]
    },
    "specs": {
      "SKU Code": "DP0203",
      "Spesifikasi": "20M",
      "Kategori": "DisplayPort 8K / 16K",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel FO DP - DP 8K 60HZ (DP0203) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/dp-cable/DP0203.webp",
    "gallery": [
      "assets/products/gallery/hw-dp-8k-dp0203/dp0203-01.webp",
      "assets/products/gallery/hw-dp-8k-dp0203/dp0203-02.webp",
      "assets/products/gallery/hw-dp-8k-dp0203/dp0203-03.webp",
      "assets/products/gallery/hw-dp-8k-dp0203/dp0203-04.webp",
      "assets/products/gallery/hw-dp-8k-dp0203/dp0203-05.webp",
      "assets/products/gallery/hw-dp-8k-dp0203/dp0203-06.webp",
      "assets/products/gallery/hw-dp-8k-dp0203/dp0203-07.webp"
    ]
  },
  {
    "id": "hw-dp-fo-8k-dp0303",
    "price": 106650,
    "name": "HOWELL Kabel DP - DP 8K 60HZ (DP0303)",
    "category": "displayport",
    "categoryName": "DisplayPort 8K / 16K",
    "rating": 5,
    "reviewsCount": 145,
    "badge": "DP 8K",
    "sku": "DP0303",
    "tagline": "DP 8K | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel DP - DP 8K 60HZ (DP0303) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Zinc Alloy Shell"
      ]
    },
    "specs": {
      "SKU Code": "DP0303",
      "Spesifikasi": "2M",
      "Kategori": "DisplayPort 8K / 16K",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel DP - DP 8K 60HZ (DP0303) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/dp-cable/DP0303.webp",
    "gallery": [
      "assets/products/gallery/hw-dp-fo-8k-dp0303/dp0303-01.webp",
      "assets/products/gallery/hw-dp-fo-8k-dp0303/dp0303-02.webp",
      "assets/products/gallery/hw-dp-fo-8k-dp0303/dp0303-03.webp",
      "assets/products/gallery/hw-dp-fo-8k-dp0303/dp0303-04.webp",
      "assets/products/gallery/hw-dp-fo-8k-dp0303/dp0303-05.webp",
      "assets/products/gallery/hw-dp-fo-8k-dp0303/dp0303-06.webp",
      "assets/products/gallery/hw-dp-fo-8k-dp0303/dp0303-07.webp"
    ]
  },
  {
    "id": "hw-dp-16k-dp0403",
    "price": 106650,
    "name": "HOWELL Kabel DP - DP 8K 60HZ (DP0403)",
    "category": "displayport",
    "categoryName": "DisplayPort 8K / 16K",
    "rating": 5,
    "reviewsCount": 170,
    "badge": "DP 8K",
    "sku": "DP0403",
    "tagline": "DP 8K | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel DP - DP 8K 60HZ (DP0403) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Space Grey Metal"
      ]
    },
    "specs": {
      "SKU Code": "DP0403",
      "Spesifikasi": "2M",
      "Kategori": "DisplayPort 8K / 16K",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel DP - DP 8K 60HZ (DP0403) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/dp-cable/DP0403.webp",
    "gallery": [
      "assets/products/gallery/hw-dp-16k-dp0403/dp0403-01.webp",
      "assets/products/gallery/hw-dp-16k-dp0403/dp0403-02.webp",
      "assets/products/gallery/hw-dp-16k-dp0403/dp0403-03.webp",
      "assets/products/gallery/hw-dp-16k-dp0403/dp0403-04.webp",
      "assets/products/gallery/hw-dp-16k-dp0403/dp0403-05.webp",
      "assets/products/gallery/hw-dp-16k-dp0403/dp0403-06.webp",
      "assets/products/gallery/hw-dp-16k-dp0403/dp0403-07.webp"
    ]
  },
  {
    "id": "hw-dp-braid-dp0503",
    "price": 106650,
    "name": "HOWELL Kabel DP - DP 8K 60HZ (DP0503)",
    "category": "displayport",
    "categoryName": "DisplayPort 8K / 16K",
    "rating": 4.9,
    "reviewsCount": 155,
    "badge": "DP 8K",
    "sku": "DP0503",
    "tagline": "DP 8K | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel DP - DP 8K 60HZ (DP0503) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Black/Silver Braid"
      ]
    },
    "specs": {
      "SKU Code": "DP0503",
      "Spesifikasi": "2M",
      "Kategori": "DisplayPort 8K / 16K",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel DP - DP 8K 60HZ (DP0503) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/dp-cable/DP0503.webp",
    "gallery": [
      "assets/products/gallery/hw-dp-braid-dp0503/dp0503-01.webp",
      "assets/products/gallery/hw-dp-braid-dp0503/dp0503-02.webp",
      "assets/products/gallery/hw-dp-braid-dp0503/dp0503-03.webp",
      "assets/products/gallery/hw-dp-braid-dp0503/dp0503-04.webp",
      "assets/products/gallery/hw-dp-braid-dp0503/dp0503-05.webp",
      "assets/products/gallery/hw-dp-braid-dp0503/dp0503-06.webp",
      "assets/products/gallery/hw-dp-braid-dp0503/dp0503-07.webp"
    ]
  },
  {
    "id": "hw-dp-minidp-dp0703",
    "price": 106650,
    "name": "HOWELL Kabel DP - DP 8K 60HZ (DP0703)",
    "category": "displayport",
    "categoryName": "DisplayPort 8K / 16K",
    "rating": 4.9,
    "reviewsCount": 140,
    "badge": "DP 8K",
    "sku": "DP0703",
    "tagline": "DP 8K | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel DP - DP 8K 60HZ (DP0703) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Black PVC"
      ]
    },
    "specs": {
      "SKU Code": "DP0703",
      "Spesifikasi": "2M",
      "Kategori": "DisplayPort 8K / 16K",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel DP - DP 8K 60HZ (DP0703) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/dp-cable/DP0703.webp",
    "gallery": [
      "assets/products/gallery/hw-dp-minidp-dp0703/dp0703-01.webp",
      "assets/products/gallery/hw-dp-minidp-dp0703/dp0703-02.webp",
      "assets/products/gallery/hw-dp-minidp-dp0703/dp0703-03.webp",
      "assets/products/gallery/hw-dp-minidp-dp0703/dp0703-04.webp",
      "assets/products/gallery/hw-dp-minidp-dp0703/dp0703-05.webp",
      "assets/products/gallery/hw-dp-minidp-dp0703/dp0703-06.webp",
      "assets/products/gallery/hw-dp-minidp-dp0703/dp0703-07.webp"
    ]
  },
  {
    "id": "hw-dp-hdmi-dp0803",
    "price": 106650,
    "name": "HOWELL Kabel DP - DP 8K 60HZ (DP0803)",
    "category": "displayport",
    "categoryName": "DisplayPort 8K / 16K",
    "rating": 4.9,
    "reviewsCount": 160,
    "badge": "DP 8K",
    "sku": "DP0803",
    "tagline": "DP 8K | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel DP - DP 8K 60HZ (DP0803) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Black PVC"
      ]
    },
    "specs": {
      "SKU Code": "DP0803",
      "Spesifikasi": "2M",
      "Kategori": "DisplayPort 8K / 16K",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel DP - DP 8K 60HZ (DP0803) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/dp-cable/DP0803.webp",
    "gallery": [
      "assets/products/gallery/hw-dp-hdmi-dp0803/dp0803-01.webp",
      "assets/products/gallery/hw-dp-hdmi-dp0803/dp0803-02.webp",
      "assets/products/gallery/hw-dp-hdmi-dp0803/dp0803-03.webp",
      "assets/products/gallery/hw-dp-hdmi-dp0803/dp0803-04.webp",
      "assets/products/gallery/hw-dp-hdmi-dp0803/dp0803-05.webp",
      "assets/products/gallery/hw-dp-hdmi-dp0803/dp0803-06.webp",
      "assets/products/gallery/hw-dp-hdmi-dp0803/dp0803-07.webp",
      "assets/products/gallery/hw-dp-hdmi-dp0803/dp0803-08.webp"
    ]
  },
  {
    "id": "hw-dp-dvi-dp0903",
    "price": 123550,
    "name": "HOWELL Kabel DP - DP 16K 60HZ (DP0903)",
    "category": "displayport",
    "categoryName": "DisplayPort 8K / 16K",
    "rating": 4.8,
    "reviewsCount": 130,
    "badge": "DP 16K",
    "sku": "DP0903",
    "tagline": "DP 16K | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel DP - DP 16K 60HZ (DP0903) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Black PVC"
      ]
    },
    "specs": {
      "SKU Code": "DP0903",
      "Spesifikasi": "2M",
      "Kategori": "DisplayPort 8K / 16K",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel DP - DP 16K 60HZ (DP0903) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/dp-cable/DP0903.webp",
    "gallery": [
      "assets/products/gallery/hw-dp-dvi-dp0903/dp0903-01.webp",
      "assets/products/gallery/hw-dp-dvi-dp0903/dp0903-02.webp",
      "assets/products/gallery/hw-dp-dvi-dp0903/dp0903-03.webp",
      "assets/products/gallery/hw-dp-dvi-dp0903/dp0903-04.webp",
      "assets/products/gallery/hw-dp-dvi-dp0903/dp0903-05.webp",
      "assets/products/gallery/hw-dp-dvi-dp0903/dp0903-06.webp",
      "assets/products/gallery/hw-dp-dvi-dp0903/dp0903-07.webp"
    ]
  },
  {
    "id": "hw-dp-optic-dp1006",
    "price": 397700,
    "name": "HOWELL Kabel DP - DP 8K 60HZ (DP1006)",
    "category": "displayport",
    "categoryName": "DisplayPort 8K / 16K",
    "rating": 5,
    "reviewsCount": 115,
    "badge": "DP 8K",
    "sku": "DP1006",
    "tagline": "DP 8K | 10M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel DP - DP 8K 60HZ (DP1006) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "10M"
      ],
      "colors": [
        "Metallic Shell"
      ]
    },
    "specs": {
      "SKU Code": "DP1006",
      "Spesifikasi": "10M",
      "Kategori": "DisplayPort 8K / 16K",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel DP - DP 8K 60HZ (DP1006) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/dp-cable/DP1006.webp",
    "gallery": [
      "assets/products/gallery/hw-dp-optic-dp1006/dp1006-01.webp",
      "assets/products/gallery/hw-dp-optic-dp1006/dp1006-02.webp",
      "assets/products/gallery/hw-dp-optic-dp1006/dp1006-03.webp",
      "assets/products/gallery/hw-dp-optic-dp1006/dp1006-04.webp",
      "assets/products/gallery/hw-dp-optic-dp1006/dp1006-05.webp",
      "assets/products/gallery/hw-dp-optic-dp1006/dp1006-06.webp",
      "assets/products/gallery/hw-dp-optic-dp1006/dp1006-07.webp"
    ]
  },
  {
    "id": "hw-dp-minihdmi-dp1203",
    "price": 125250,
    "name": "HOWELL Kabel Mini DP - Mini DP 4K (DP1203)",
    "category": "displayport",
    "categoryName": "DisplayPort 8K / 16K",
    "rating": 4.8,
    "reviewsCount": 135,
    "badge": "DP1203",
    "sku": "DP1203",
    "tagline": "DP1203 | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Mini DP - Mini DP 4K (DP1203) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "White / Black"
      ]
    },
    "specs": {
      "SKU Code": "DP1203",
      "Spesifikasi": "2M",
      "Kategori": "DisplayPort 8K / 16K",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Mini DP - Mini DP 4K (DP1203) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/dp-cable/DP1203.webp",
    "gallery": [
      "assets/products/gallery/hw-dp-minihdmi-dp1203/dp1203-01.webp",
      "assets/products/gallery/hw-dp-minihdmi-dp1203/dp1203-02.webp",
      "assets/products/gallery/hw-dp-minihdmi-dp1203/dp1203-03.webp",
      "assets/products/gallery/hw-dp-minihdmi-dp1203/dp1203-04.webp",
      "assets/products/gallery/hw-dp-minihdmi-dp1203/dp1203-05.webp",
      "assets/products/gallery/hw-dp-minihdmi-dp1203/dp1203-06.webp"
    ]
  },
  {
    "id": "hw-dp-240hz-dp1303",
    "price": 125250,
    "name": "HOWELL Kabel Mini DP - DP 8K (DP1303)",
    "category": "displayport",
    "categoryName": "DisplayPort 8K / 16K",
    "rating": 5,
    "reviewsCount": 190,
    "badge": "DP 8K",
    "sku": "DP1303",
    "tagline": "DP 8K | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Mini DP - DP 8K (DP1303) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Cyber Black"
      ]
    },
    "specs": {
      "SKU Code": "DP1303",
      "Spesifikasi": "2M",
      "Kategori": "DisplayPort 8K / 16K",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Mini DP - DP 8K (DP1303) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/dp-cable/DP1303.webp",
    "gallery": [
      "assets/products/gallery/hw-dp-240hz-dp1303/dp1303-01.webp",
      "assets/products/gallery/hw-dp-240hz-dp1303/dp1303-02.webp",
      "assets/products/gallery/hw-dp-240hz-dp1303/dp1303-03.webp",
      "assets/products/gallery/hw-dp-240hz-dp1303/dp1303-04.webp",
      "assets/products/gallery/hw-dp-240hz-dp1303/dp1303-05.webp",
      "assets/products/gallery/hw-dp-240hz-dp1303/dp1303-06.webp",
      "assets/products/gallery/hw-dp-240hz-dp1303/dp1303-07.webp"
    ]
  },
  {
    "id": "hw-dvi-fo-20m",
    "price": 1336950,
    "name": "HOWELL Kabel Dvi-dvi D Dual Link FO (DVI0103)",
    "category": "dvi-vga",
    "categoryName": "DVI & VGA Cables",
    "rating": 5,
    "reviewsCount": 88,
    "badge": "DVI Cable",
    "sku": "DVI0103",
    "tagline": "DVI Cable | 20M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Dvi-dvi D Dual Link FO (DVI0103) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "20M"
      ],
      "colors": [
        "Gold Casing"
      ]
    },
    "specs": {
      "SKU Code": "DVI0103",
      "Spesifikasi": "20M",
      "Kategori": "DVI & VGA Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Dvi-dvi D Dual Link FO (DVI0103) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/dvi-cable/DVI0103.webp",
    "gallery": [
      "assets/products/gallery/hw-dvi-fo-20m/dvi0103-01.webp",
      "assets/products/gallery/hw-dvi-fo-20m/dvi0103-02.webp",
      "assets/products/gallery/hw-dvi-fo-20m/dvi0103-03.webp",
      "assets/products/gallery/hw-dvi-fo-20m/dvi0103-04.webp",
      "assets/products/gallery/hw-dvi-fo-20m/dvi0103-05.webp",
      "assets/products/gallery/hw-dvi-fo-20m/dvi0103-06.webp"
    ]
  },
  {
    "id": "hw-dvi-dual-link-2m",
    "price": 1336950,
    "name": "HOWELL Kabel Dvi-dvi D Dual Link FO (DVI0203)",
    "category": "dvi-vga",
    "categoryName": "DVI & VGA Cables",
    "rating": 4.8,
    "reviewsCount": 110,
    "badge": "DVI Cable",
    "sku": "DVI0203",
    "tagline": "DVI Cable | 20M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Dvi-dvi D Dual Link FO (DVI0203) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "20M"
      ],
      "colors": [
        "Black PVC"
      ]
    },
    "specs": {
      "SKU Code": "DVI0203",
      "Spesifikasi": "20M",
      "Kategori": "DVI & VGA Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Dvi-dvi D Dual Link FO (DVI0203) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/dvi-cable/DVI0203.webp",
    "gallery": [
      "assets/products/gallery/hw-dvi-dual-link-2m/dvi0203-01.webp",
      "assets/products/gallery/hw-dvi-dual-link-2m/dvi0203-02.webp",
      "assets/products/gallery/hw-dvi-dual-link-2m/dvi0203-03.webp",
      "assets/products/gallery/hw-dvi-dual-link-2m/dvi0203-04.webp",
      "assets/products/gallery/hw-dvi-dual-link-2m/dvi0203-05.webp",
      "assets/products/gallery/hw-dvi-dual-link-2m/dvi0203-06.webp"
    ]
  },
  {
    "id": "hw-dvi-braid-dvi0403",
    "price": 2047700,
    "name": "HOWELL Kabel Dvi-dvi D Dual Link FO (DVI0403)",
    "category": "dvi-vga",
    "categoryName": "DVI & VGA Cables",
    "rating": 4.9,
    "reviewsCount": 95,
    "badge": "DVI Cable",
    "sku": "DVI0403",
    "tagline": "DVI Cable | 20M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Dvi-dvi D Dual Link FO (DVI0403) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "20M"
      ],
      "colors": [
        "Black/Grey Braid"
      ]
    },
    "specs": {
      "SKU Code": "DVI0403",
      "Spesifikasi": "20M",
      "Kategori": "DVI & VGA Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Dvi-dvi D Dual Link FO (DVI0403) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/dvi-cable/DVI0403.webp",
    "gallery": [
      "assets/products/gallery/hw-dvi-braid-dvi0403/dvi0403-01.webp",
      "assets/products/gallery/hw-dvi-braid-dvi0403/dvi0403-02.webp",
      "assets/products/gallery/hw-dvi-braid-dvi0403/dvi0403-03.webp",
      "assets/products/gallery/hw-dvi-braid-dvi0403/dvi0403-04.webp",
      "assets/products/gallery/hw-dvi-braid-dvi0403/dvi0403-05.webp",
      "assets/products/gallery/hw-dvi-braid-dvi0403/dvi0403-06.webp"
    ]
  },
  {
    "id": "hw-dvi-vga-dvi0503",
    "price": 79550,
    "name": "HOWELL Kabel Dvi-dvi D Dual Link (DVI0503)",
    "category": "dvi-vga",
    "categoryName": "DVI & VGA Cables",
    "rating": 4.8,
    "reviewsCount": 105,
    "badge": "DVI Cable",
    "sku": "DVI0503",
    "tagline": "DVI Cable | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Dvi-dvi D Dual Link (DVI0503) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Black PVC"
      ]
    },
    "specs": {
      "SKU Code": "DVI0503",
      "Spesifikasi": "2M",
      "Kategori": "DVI & VGA Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Dvi-dvi D Dual Link (DVI0503) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/dvi-cable/DVI0503.webp",
    "gallery": [
      "assets/products/gallery/hw-dvi-vga-dvi0503/dvi0503-01.webp",
      "assets/products/gallery/hw-dvi-vga-dvi0503/dvi0503-02.webp",
      "assets/products/gallery/hw-dvi-vga-dvi0503/dvi0503-03.webp",
      "assets/products/gallery/hw-dvi-vga-dvi0503/dvi0503-04.webp",
      "assets/products/gallery/hw-dvi-vga-dvi0503/dvi0503-05.webp",
      "assets/products/gallery/hw-dvi-vga-dvi0503/dvi0503-06.webp"
    ]
  },
  {
    "id": "hw-dvi-hd-dvi0601",
    "price": 79550,
    "name": "HOWELL Kabel Dvi-dvi D Dual Link (DVI0601)",
    "category": "dvi-vga",
    "categoryName": "DVI & VGA Cables",
    "rating": 4.8,
    "reviewsCount": 90,
    "badge": "DVI Cable",
    "sku": "DVI0601",
    "tagline": "DVI Cable | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Dvi-dvi D Dual Link (DVI0601) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Black PVC"
      ]
    },
    "specs": {
      "SKU Code": "DVI0601",
      "Spesifikasi": "2M",
      "Kategori": "DVI & VGA Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Dvi-dvi D Dual Link (DVI0601) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/dvi-cable/DVI0601.webp",
    "gallery": [
      "assets/products/gallery/hw-dvi-hd-dvi0601/dvi0601-01.webp",
      "assets/products/gallery/hw-dvi-hd-dvi0601/dvi0601-02.webp",
      "assets/products/gallery/hw-dvi-hd-dvi0601/dvi0601-03.webp",
      "assets/products/gallery/hw-dvi-hd-dvi0601/dvi0601-04.webp",
      "assets/products/gallery/hw-dvi-hd-dvi0601/dvi0601-05.webp",
      "assets/products/gallery/hw-dvi-hd-dvi0601/dvi0601-06.webp"
    ]
  },
  {
    "id": "hw-dvi-hdmi-hd0102",
    "price": 50800,
    "name": "HOWELL Kabel HDMI - DVI D Dual Link (HD0102)",
    "category": "dvi-vga",
    "categoryName": "DVI & VGA Cables",
    "rating": 4.9,
    "reviewsCount": 135,
    "badge": "DVI Cable",
    "sku": "HD0102",
    "tagline": "DVI Cable | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - DVI D Dual Link (HD0102) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Black PVC"
      ]
    },
    "specs": {
      "SKU Code": "HD0102",
      "Spesifikasi": "2M",
      "Kategori": "DVI & VGA Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - DVI D Dual Link (HD0102) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/dvi-cable/HD0102.webp",
    "gallery": [
      "assets/products/gallery/hw-dvi-hdmi-hd0102/hd0102-01.webp",
      "assets/products/gallery/hw-dvi-hdmi-hd0102/hd0102-02.webp",
      "assets/products/gallery/hw-dvi-hdmi-hd0102/hd0102-03.webp",
      "assets/products/gallery/hw-dvi-hdmi-hd0102/hd0102-04.webp",
      "assets/products/gallery/hw-dvi-hdmi-hd0102/hd0102-05.webp",
      "assets/products/gallery/hw-dvi-hdmi-hd0102/hd0102-06.webp",
      "assets/products/gallery/hw-dvi-hdmi-hd0102/hd0102-07.webp",
      "assets/products/gallery/hw-dvi-hdmi-hd0102/hd0102-08.webp"
    ]
  },
  {
    "id": "hw-dvi-hdmi-hd0203",
    "price": 50800,
    "name": "HOWELL Kabel HDMI - DVI D Dual Link (HD0203)",
    "category": "dvi-vga",
    "categoryName": "DVI & VGA Cables",
    "rating": 4.9,
    "reviewsCount": 145,
    "badge": "DVI Cable",
    "sku": "HD0203",
    "tagline": "DVI Cable | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - DVI D Dual Link (HD0203) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Black / Gold"
      ]
    },
    "specs": {
      "SKU Code": "HD0203",
      "Spesifikasi": "2M",
      "Kategori": "DVI & VGA Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - DVI D Dual Link (HD0203) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/dvi-cable/HD0203.webp",
    "gallery": [
      "assets/products/gallery/hw-dvi-hdmi-hd0203/hd0203-01.webp",
      "assets/products/gallery/hw-dvi-hdmi-hd0203/hd0203-02.webp",
      "assets/products/gallery/hw-dvi-hdmi-hd0203/hd0203-03.webp",
      "assets/products/gallery/hw-dvi-hdmi-hd0203/hd0203-04.webp",
      "assets/products/gallery/hw-dvi-hdmi-hd0203/hd0203-05.webp",
      "assets/products/gallery/hw-dvi-hdmi-hd0203/hd0203-06.webp",
      "assets/products/gallery/hw-dvi-hdmi-hd0203/hd0203-07.webp"
    ]
  },
  {
    "id": "hw-vga-vga0106",
    "price": 204800,
    "name": "HOWELL Kabel Vga-vga 3+6 (VGA0106)",
    "category": "dvi-vga",
    "categoryName": "DVI & VGA Cables",
    "rating": 4.9,
    "reviewsCount": 180,
    "badge": "VGA Cable",
    "sku": "VGA0106",
    "tagline": "VGA Cable | 10M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Vga-vga 3+6 (VGA0106) dengan kualitas standar profesional dan dukungan garansi resmi 12 & 24 bulan.",
    "variants": {
      "lengths": [
        "10M"
      ],
      "colors": [
        "Industrial Black"
      ]
    },
    "specs": {
      "SKU Code": "VGA0106",
      "Spesifikasi": "10M",
      "Kategori": "DVI & VGA Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Vga-vga 3+6 (VGA0106) adalah lini produk resmi PT Howell Niaga Indonesia. Dirancang untuk koneksi stabil dan penggunaan harian maupun profesional dengan dukungan garansi resmi 12 & 24 bulan.",
    "image": "assets/products/vga-cable/VGA0106.webp",
    "gallery": [
      "assets/products/gallery/hw-vga-vga0106/vga0106-01.webp",
      "assets/products/gallery/hw-vga-vga0106/vga0106-02.webp",
      "assets/products/gallery/hw-vga-vga0106/vga0106-03.webp",
      "assets/products/gallery/hw-vga-vga0106/vga0106-04.webp",
      "assets/products/gallery/hw-vga-vga0106/vga0106-05.webp",
      "assets/products/gallery/hw-vga-vga0106/vga0106-06.webp"
    ]
  },
  {
    "id": "hw-new-cea001",
    "price": 121000,
    "name": "HOWELL Adapter Type C to Ethernet 100Mbps (ABS) (CEA001)",
    "category": "patch-cable",
    "categoryName": "Patch Cable & Networking",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "Type-C Ethernet",
    "sku": "CEA001",
    "tagline": "Type-C Ethernet | 15CM | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter Type C to Ethernet 100Mbps (ABS) (CEA001) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "15CM"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "CEA001",
      "Spesifikasi": "15CM",
      "Kategori": "Patch Cable & Networking",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter Type C to Ethernet 100Mbps (ABS) (CEA001) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/cea001.webp",
    "gallery": [
      "assets/products/gallery/hw-new-cea001/cea001-02.webp",
      "assets/products/gallery/hw-new-cea001/cea001-03.webp",
      "assets/products/gallery/hw-new-cea001/cea001-04.webp",
      "assets/products/gallery/hw-new-cea001/cea001-05.webp"
    ]
  },
  {
    "id": "hw-new-cea002",
    "price": 199700,
    "name": "HOWELL Adapter Type C to Ethernet Gigabit (ABS) (CEA002)",
    "category": "patch-cable",
    "categoryName": "Patch Cable & Networking",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "Gigabit Ethernet",
    "sku": "CEA002",
    "tagline": "Gigabit Ethernet | 15CM | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter Type C to Ethernet Gigabit (ABS) (CEA002) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "15CM"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "CEA002",
      "Spesifikasi": "15CM",
      "Kategori": "Patch Cable & Networking",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter Type C to Ethernet Gigabit (ABS) (CEA002) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/cea002.webp",
    "gallery": [
      "assets/products/gallery/hw-new-cea002/cea002-02.webp",
      "assets/products/gallery/hw-new-cea002/cea002-03.webp",
      "assets/products/gallery/hw-new-cea002/cea002-04.webp",
      "assets/products/gallery/hw-new-cea002/cea002-05.webp"
    ]
  },
  {
    "id": "hw-new-cea003",
    "price": 233550,
    "name": "HOWELL Adapter Type C to Ethernet Gigabit Aluminum (CEA003)",
    "category": "patch-cable",
    "categoryName": "Patch Cable & Networking",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "Gigabit Alum",
    "sku": "CEA003",
    "tagline": "Gigabit Alum | 15CM | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter Type C to Ethernet Gigabit Aluminum (CEA003) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "15CM"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "CEA003",
      "Spesifikasi": "15CM",
      "Kategori": "Patch Cable & Networking",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter Type C to Ethernet Gigabit Aluminum (CEA003) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/cea003.webp",
    "gallery": [
      "assets/products/gallery/hw-new-cea003/cea003-02.webp",
      "assets/products/gallery/hw-new-cea003/cea003-03.webp",
      "assets/products/gallery/hw-new-cea003/cea003-04.webp",
      "assets/products/gallery/hw-new-cea003/cea003-05.webp"
    ]
  },
  {
    "id": "hw-new-cea004",
    "price": 348650,
    "name": "HOWELL Adapter Type C / USB 3.0 to Ethernet Gigabit + Hub 3PORT + PD Aluminum (CEA004)",
    "category": "patch-cable",
    "categoryName": "Patch Cable & Networking",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "LAN + HUB + PD",
    "sku": "CEA004",
    "tagline": "LAN + HUB + PD | 15CM | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter Type C / USB 3.0 to Ethernet Gigabit + Hub 3PORT + PD Aluminum (CEA004) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "15CM"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "CEA004",
      "Spesifikasi": "15CM",
      "Kategori": "Patch Cable & Networking",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter Type C / USB 3.0 to Ethernet Gigabit + Hub 3PORT + PD Aluminum (CEA004) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/cea004.webp",
    "gallery": [
      "assets/products/gallery/hw-new-cea004/cea004-02.webp",
      "assets/products/gallery/hw-new-cea004/cea004-03.webp",
      "assets/products/gallery/hw-new-cea004/cea004-04.webp",
      "assets/products/gallery/hw-new-cea004/cea004-05.webp",
      "assets/products/gallery/hw-new-cea004/cea004-06.webp",
      "assets/products/gallery/hw-new-cea004/cea004-07.webp"
    ]
  },
  {
    "id": "hw-new-uea001",
    "price": 116800,
    "name": "HOWELL Adapter USB 2.0 to Ethernet 100Mbps (ABS) (UEA001)",
    "category": "patch-cable",
    "categoryName": "Patch Cable & Networking",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "USB Ethernet",
    "sku": "UEA001",
    "tagline": "USB Ethernet | 15CM | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter USB 2.0 to Ethernet 100Mbps (ABS) (UEA001) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "15CM"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "UEA001",
      "Spesifikasi": "15CM",
      "Kategori": "Patch Cable & Networking",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter USB 2.0 to Ethernet 100Mbps (ABS) (UEA001) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/uea001.webp",
    "gallery": [
      "assets/products/gallery/hw-new-uea001/uea001-02.webp",
      "assets/products/gallery/hw-new-uea001/uea001-03.webp",
      "assets/products/gallery/hw-new-uea001/uea001-04.webp",
      "assets/products/gallery/hw-new-uea001/uea001-05.webp",
      "assets/products/gallery/hw-new-uea001/uea001-06.webp",
      "assets/products/gallery/hw-new-uea001/uea001-07.webp"
    ]
  },
  {
    "id": "hw-new-uea002",
    "price": 194650,
    "name": "HOWELL Adapter USB 3.0 to Ethernet Gigabit (ABS) (UEA002)",
    "category": "patch-cable",
    "categoryName": "Patch Cable & Networking",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "USB 3.0 Gigabit",
    "sku": "UEA002",
    "tagline": "USB 3.0 Gigabit | 15CM | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter USB 3.0 to Ethernet Gigabit (ABS) (UEA002) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "15CM"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "UEA002",
      "Spesifikasi": "15CM",
      "Kategori": "Patch Cable & Networking",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter USB 3.0 to Ethernet Gigabit (ABS) (UEA002) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/uea002.webp",
    "gallery": [
      "assets/products/gallery/hw-new-uea002/uea002-02.webp",
      "assets/products/gallery/hw-new-uea002/uea002-03.webp",
      "assets/products/gallery/hw-new-uea002/uea002-04.webp",
      "assets/products/gallery/hw-new-uea002/uea002-05.webp",
      "assets/products/gallery/hw-new-uea002/uea002-06.webp"
    ]
  },
  {
    "id": "hw-new-uea003",
    "price": 230200,
    "name": "HOWELL Adapter USB 3.0 to Ethernet 100Mbps Aluminum (UEA003)",
    "category": "patch-cable",
    "categoryName": "Patch Cable & Networking",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "USB 3.0 Alum",
    "sku": "UEA003",
    "tagline": "USB 3.0 Alum | 15CM | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Adapter USB 3.0 to Ethernet 100Mbps Aluminum (UEA003) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "15CM"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "UEA003",
      "Spesifikasi": "15CM",
      "Kategori": "Patch Cable & Networking",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Adapter USB 3.0 to Ethernet 100Mbps Aluminum (UEA003) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/uea003.webp",
    "gallery": [
      "assets/products/gallery/hw-new-uea003/uea003-02.webp",
      "assets/products/gallery/hw-new-uea003/uea003-03.webp",
      "assets/products/gallery/hw-new-uea003/uea003-04.webp",
      "assets/products/gallery/hw-new-uea003/uea003-05.webp"
    ]
  },
  {
    "id": "hw-new-ch0403",
    "price": 163350,
    "name": "HOWELL Kabel Type C to HDMI 4K 30HZ (CH0403)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "Type-C to HDMI 4K",
    "sku": "CH0403",
    "tagline": "Type-C to HDMI 4K | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Type C to HDMI 4K 30HZ (CH0403) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "CH0403",
      "Spesifikasi": "2M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Type C to HDMI 4K 30HZ (CH0403) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/ch0403.webp",
    "gallery": [
      "assets/products/gallery/hw-new-ch0403/ch0403-02.webp",
      "assets/products/gallery/hw-new-ch0403/ch0403-03.webp",
      "assets/products/gallery/hw-new-ch0403/ch0403-04.webp",
      "assets/products/gallery/hw-new-ch0403/ch0403-05.webp",
      "assets/products/gallery/hw-new-ch0403/ch0403-06.webp"
    ]
  },
  {
    "id": "hw-new-ch0503",
    "price": 204800,
    "name": "HOWELL Kabel Type C to HDMI 60HZ (CH0503)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "Type-C to HDMI 60Hz",
    "sku": "CH0503",
    "tagline": "Type-C to HDMI 60Hz | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Type C to HDMI 60HZ (CH0503) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "CH0503",
      "Spesifikasi": "2M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Type C to HDMI 60HZ (CH0503) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/ch0503.webp",
    "gallery": [
      "assets/products/gallery/hw-new-ch0503/ch0503-02.webp",
      "assets/products/gallery/hw-new-ch0503/ch0503-03.webp",
      "assets/products/gallery/hw-new-ch0503/ch0503-04.webp",
      "assets/products/gallery/hw-new-ch0503/ch0503-05.webp"
    ]
  },
  {
    "id": "hw-new-ch0603",
    "price": 269100,
    "name": "HOWELL Kabel Type C (right Angle) to HDMI 4K 60HZ (CH0603)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "Right Angle 4K",
    "sku": "CH0603",
    "tagline": "Right Angle 4K | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Type C (right Angle) to HDMI 4K 60HZ (CH0603) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "CH0603",
      "Spesifikasi": "2M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Type C (right Angle) to HDMI 4K 60HZ (CH0603) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/ch0603.webp",
    "gallery": [
      "assets/products/gallery/hw-new-ch0603/ch0603-02.webp",
      "assets/products/gallery/hw-new-ch0603/ch0603-03.webp",
      "assets/products/gallery/hw-new-ch0603/ch0603-04.webp"
    ]
  },
  {
    "id": "hw-new-ch0703",
    "price": 431550,
    "name": "HOWELL Kabel Type C to HDMI 8K 60HZ (CH0703)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "Type-C to HDMI 8K",
    "sku": "CH0703",
    "tagline": "Type-C to HDMI 8K | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Type C to HDMI 8K 60HZ (CH0703) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "CH0703",
      "Spesifikasi": "2M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Type C to HDMI 8K 60HZ (CH0703) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/ch0703.webp",
    "gallery": [
      "assets/products/gallery/hw-new-ch0703/ch0703-02.webp",
      "assets/products/gallery/hw-new-ch0703/ch0703-03.webp",
      "assets/products/gallery/hw-new-ch0703/ch0703-04.webp",
      "assets/products/gallery/hw-new-ch0703/ch0703-05.webp",
      "assets/products/gallery/hw-new-ch0703/ch0703-06.webp"
    ]
  },
  {
    "id": "hw-new-dh0401",
    "price": 67700,
    "name": "HOWELL Kabel HDMI - Micro HDMI 4K (DH0401)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "Micro HDMI 4K",
    "sku": "DH0401",
    "tagline": "Micro HDMI 4K | 1M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - Micro HDMI 4K (DH0401) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "1M"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "DH0401",
      "Spesifikasi": "1M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - Micro HDMI 4K (DH0401) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/dh0401.webp",
    "gallery": [
      "assets/products/gallery/hw-new-dh0401/dh0401-02.webp",
      "assets/products/gallery/hw-new-dh0401/dh0401-03.webp",
      "assets/products/gallery/hw-new-dh0401/dh0401-04.webp",
      "assets/products/gallery/hw-new-dh0401/dh0401-05.webp",
      "assets/products/gallery/hw-new-dh0401/dh0401-06.webp",
      "assets/products/gallery/hw-new-dh0401/dh0401-07.webp",
      "assets/products/gallery/hw-new-dh0401/dh0401-08.webp",
      "assets/products/gallery/hw-new-dh0401/dh0401-09.webp"
    ]
  },
  {
    "id": "hw-new-mh0101",
    "price": 67700,
    "name": "HOWELL Kabel HDMI - Mini HDMI 4K (MH0101)",
    "category": "hdmi-video",
    "categoryName": "HDMI Cables",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "Mini HDMI 4K",
    "sku": "MH0101",
    "tagline": "Mini HDMI 4K | 1M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel HDMI - Mini HDMI 4K (MH0101) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "1M"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "MH0101",
      "Spesifikasi": "1M",
      "Kategori": "HDMI Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel HDMI - Mini HDMI 4K (MH0101) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/mh0101.webp",
    "gallery": [
      "assets/products/gallery/hw-new-mh0101/mh0101-02.webp",
      "assets/products/gallery/hw-new-mh0101/mh0101-03.webp",
      "assets/products/gallery/hw-new-mh0101/mh0101-04.webp",
      "assets/products/gallery/hw-new-mh0101/mh0101-05.webp",
      "assets/products/gallery/hw-new-mh0101/mh0101-06.webp",
      "assets/products/gallery/hw-new-mh0101/mh0101-07.webp",
      "assets/products/gallery/hw-new-mh0101/mh0101-08.webp",
      "assets/products/gallery/hw-new-mh0101/mh0101-09.webp"
    ]
  },
  {
    "id": "hw-new-cdp013",
    "price": 209850,
    "name": "HOWELL Kabel Type C to Displayport 8K 60HZ (CDP013)",
    "category": "displayport",
    "categoryName": "DisplayPort 8K / 16K",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "Type-C to DP 8K",
    "sku": "CDP013",
    "tagline": "Type-C to DP 8K | 2M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Type C to Displayport 8K 60HZ (CDP013) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "2M"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "CDP013",
      "Spesifikasi": "2M",
      "Kategori": "DisplayPort 8K / 16K",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Type C to Displayport 8K 60HZ (CDP013) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/cdp013.webp",
    "gallery": [
      "assets/products/gallery/hw-new-cdp013/cdp013-02.webp",
      "assets/products/gallery/hw-new-cdp013/cdp013-03.webp",
      "assets/products/gallery/hw-new-cdp013/cdp013-04.webp",
      "assets/products/gallery/hw-new-cdp013/cdp013-05.webp"
    ]
  },
  {
    "id": "hw-new-dp0103",
    "price": 1210000,
    "name": "HOWELL Kabel FO DP - DP 8K 60HZ (DP0103)",
    "category": "displayport",
    "categoryName": "DisplayPort 8K / 16K",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "Fiber Optic 8K",
    "sku": "DP0103",
    "tagline": "Fiber Optic 8K | 20M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel FO DP - DP 8K 60HZ (DP0103) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "20M"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "DP0103",
      "Spesifikasi": "20M",
      "Kategori": "DisplayPort 8K / 16K",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel FO DP - DP 8K 60HZ (DP0103) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/dp0103.webp",
    "gallery": [
      "assets/products/gallery/hw-new-dp0103/dp0103-02.webp",
      "assets/products/gallery/hw-new-dp0103/dp0103-03.webp",
      "assets/products/gallery/hw-new-dp0103/dp0103-04.webp",
      "assets/products/gallery/hw-new-dp0103/dp0103-05.webp",
      "assets/products/gallery/hw-new-dp0103/dp0103-06.webp",
      "assets/products/gallery/hw-new-dp0103/dp0103-07.webp"
    ]
  },
  {
    "id": "hw-new-au1201-au1207",
    "price": 49950,
    "name": "HOWELL Kabel Audio AUX 3.5mm - 3.5mm (AU1201 - AU1207)",
    "category": "audio",
    "categoryName": "Audio Cables",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "AUX 3.5mm",
    "sku": "AU1201 - AU1207",
    "tagline": "AUX 3.5mm | 1M / 10M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Audio AUX 3.5mm - 3.5mm (AU1201 - AU1207) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "1M",
        "10M"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "AU1201 - AU1207",
      "Spesifikasi": "1M / 10M",
      "Kategori": "Audio Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Audio AUX 3.5mm - 3.5mm (AU1201 - AU1207) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/au1201-au1207.webp",
    "lengthSkuMap": {
      "1M": "AU1201",
      "10M": "AU1207"
    },
    "gallery": [
      "assets/products/gallery/hw-new-au1201-au1207/au1201-au1207-02.webp",
      "assets/products/gallery/hw-new-au1201-au1207/au1201-au1207-03.webp",
      "assets/products/gallery/hw-new-au1201-au1207/au1201-au1207-04.webp",
      "assets/products/gallery/hw-new-au1201-au1207/au1201-au1207-05.webp",
      "assets/products/gallery/hw-new-au1201-au1207/au1201-au1207-06.webp",
      "assets/products/gallery/hw-new-au1201-au1207/au1201-au1207-07.webp",
      "assets/products/gallery/hw-new-au1201-au1207/au1201-au1207-08.webp",
      "assets/products/gallery/hw-new-au1201-au1207/au1201-au1207-09.webp",
      "assets/products/gallery/hw-new-au1201-au1207/au1201-au1207-10.webp"
    ]
  },
  {
    "id": "hw-new-au1301",
    "price": 80400,
    "name": "HOWELL Kabel Audio 6.35mm - 6.35mm MONO (AU1301)",
    "category": "audio",
    "categoryName": "Audio Cables",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "6.35mm Mono",
    "sku": "AU1301",
    "tagline": "6.35mm Mono | 1M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel Audio 6.35mm - 6.35mm MONO (AU1301) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "1M"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "AU1301",
      "Spesifikasi": "1M",
      "Kategori": "Audio Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel Audio 6.35mm - 6.35mm MONO (AU1301) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/au1301.webp",
    "gallery": [
      "assets/products/gallery/hw-new-au1301/au1301-02.webp",
      "assets/products/gallery/hw-new-au1301/au1301-03.webp",
      "assets/products/gallery/hw-new-au1301/au1301-04.webp",
      "assets/products/gallery/hw-new-au1301/au1301-05.webp",
      "assets/products/gallery/hw-new-au1301/au1301-06.webp",
      "assets/products/gallery/hw-new-au1301/au1301-07.webp",
      "assets/products/gallery/hw-new-au1301/au1301-08.webp",
      "assets/products/gallery/hw-new-au1301/au1301-09.webp"
    ]
  },
  {
    "id": "hw-new-mic001",
    "price": 448500,
    "name": "HOWELL USB Condenser Microphone (MIC001)",
    "category": "audio",
    "categoryName": "Audio Cables",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "USB Condenser Mic",
    "sku": "MIC001",
    "tagline": "USB Condenser Mic | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL USB Condenser Microphone (MIC001) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "MIC001",
      "Spesifikasi": "Standard",
      "Kategori": "Audio Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL USB Condenser Microphone (MIC001) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/mic001.webp",
    "gallery": [
      "assets/products/gallery/hw-new-mic001/mic001-02.webp",
      "assets/products/gallery/hw-new-mic001/mic001-03.webp",
      "assets/products/gallery/hw-new-mic001/mic001-04.webp",
      "assets/products/gallery/hw-new-mic001/mic001-05.webp",
      "assets/products/gallery/hw-new-mic001/mic001-06.webp",
      "assets/products/gallery/hw-new-mic001/mic001-07.webp"
    ]
  },
  {
    "id": "hw-new-mic002",
    "price": 639700,
    "name": "HOWELL USB Condenser Microphone (MIC002)",
    "category": "audio",
    "categoryName": "Audio Cables",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "USB Condenser Mic",
    "sku": "MIC002",
    "tagline": "USB Condenser Mic | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL USB Condenser Microphone (MIC002) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "MIC002",
      "Spesifikasi": "Standard",
      "Kategori": "Audio Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL USB Condenser Microphone (MIC002) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/mic002.webp",
    "gallery": [
      "assets/products/gallery/hw-new-mic002/mic002-02.webp",
      "assets/products/gallery/hw-new-mic002/mic002-03.webp",
      "assets/products/gallery/hw-new-mic002/mic002-04.webp",
      "assets/products/gallery/hw-new-mic002/mic002-05.webp",
      "assets/products/gallery/hw-new-mic002/mic002-06.webp",
      "assets/products/gallery/hw-new-mic002/mic002-07.webp",
      "assets/products/gallery/hw-new-mic002/mic002-08.webp"
    ]
  },
  {
    "id": "hw-new-mic003",
    "price": 912200,
    "name": "HOWELL USB Condenser Microphone (MIC003)",
    "category": "audio",
    "categoryName": "Audio Cables",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "USB Condenser Mic",
    "sku": "MIC003",
    "tagline": "USB Condenser Mic | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL USB Condenser Microphone (MIC003) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "MIC003",
      "Spesifikasi": "Standard",
      "Kategori": "Audio Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL USB Condenser Microphone (MIC003) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/mic003.webp",
    "gallery": [
      "assets/products/gallery/hw-new-mic003/mic003-02.webp",
      "assets/products/gallery/hw-new-mic003/mic003-03.webp",
      "assets/products/gallery/hw-new-mic003/mic003-04.webp",
      "assets/products/gallery/hw-new-mic003/mic003-05.webp",
      "assets/products/gallery/hw-new-mic003/mic003-06.webp",
      "assets/products/gallery/hw-new-mic003/mic003-07.webp",
      "assets/products/gallery/hw-new-mic003/mic003-08.webp"
    ]
  },
  {
    "id": "hw-new-mic004",
    "price": 319850,
    "name": "HOWELL USB Condenser Microphone (MIC004)",
    "category": "audio",
    "categoryName": "Audio Cables",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "USB Condenser Mic",
    "sku": "MIC004",
    "tagline": "USB Condenser Mic | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL USB Condenser Microphone (MIC004) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "MIC004",
      "Spesifikasi": "Standard",
      "Kategori": "Audio Cables",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL USB Condenser Microphone (MIC004) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/mic004.webp",
    "gallery": [
      "assets/products/gallery/hw-new-mic004/mic004-02.webp",
      "assets/products/gallery/hw-new-mic004/mic004-03.webp",
      "assets/products/gallery/hw-new-mic004/mic004-04.webp",
      "assets/products/gallery/hw-new-mic004/mic004-05.webp",
      "assets/products/gallery/hw-new-mic004/mic004-06.webp",
      "assets/products/gallery/hw-new-mic004/mic004-07.webp",
      "assets/products/gallery/hw-new-mic004/mic004-08.webp"
    ]
  },
  {
    "id": "hw-new-hp0101",
    "price": 69400,
    "name": "HOWELL Wall Plate 1hole HDMI 90d (HP0101)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "Wall Plate HDMI",
    "sku": "HP0101",
    "tagline": "Wall Plate HDMI | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Wall Plate 1hole HDMI 90d (HP0101) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "HP0101",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Wall Plate 1hole HDMI 90d (HP0101) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/hp0101.webp",
    "gallery": [
      "assets/products/gallery/hw-new-hp0101/hp0101-02.webp",
      "assets/products/gallery/hw-new-hp0101/hp0101-03.webp",
      "assets/products/gallery/hw-new-hp0101/hp0101-04.webp",
      "assets/products/gallery/hw-new-hp0101/hp0101-05.webp",
      "assets/products/gallery/hw-new-hp0101/hp0101-06.webp",
      "assets/products/gallery/hw-new-hp0101/hp0101-07.webp",
      "assets/products/gallery/hw-new-hp0101/hp0101-08.webp"
    ]
  },
  {
    "id": "hw-new-hne001",
    "price": 597400,
    "name": "HOWELL HDMI Extender Up to 65M Full HD (HNE001)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "HDMI Extender 65M",
    "sku": "HNE001",
    "tagline": "HDMI Extender 65M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL HDMI Extender Up to 65M Full HD (HNE001) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "HNE001",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL HDMI Extender Up to 65M Full HD (HNE001) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/hne001.webp",
    "gallery": [
      "assets/products/gallery/hw-new-hne001/hne001-02.webp",
      "assets/products/gallery/hw-new-hne001/hne001-03.webp",
      "assets/products/gallery/hw-new-hne001/hne001-04.webp",
      "assets/products/gallery/hw-new-hne001/hne001-05.webp",
      "assets/products/gallery/hw-new-hne001/hne001-06.webp",
      "assets/products/gallery/hw-new-hne001/hne001-07.webp",
      "assets/products/gallery/hw-new-hne001/hne001-08.webp",
      "assets/products/gallery/hw-new-hne001/hne001-09.webp"
    ]
  },
  {
    "id": "hw-new-hs1401",
    "price": 265700,
    "name": "HOWELL HDMI Splitter 4K 1X4 (HS1401)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "HDMI Splitter 1x4",
    "sku": "HS1401",
    "tagline": "HDMI Splitter 1x4 | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL HDMI Splitter 4K 1X4 (HS1401) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "HS1401",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL HDMI Splitter 4K 1X4 (HS1401) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/hs1401.webp",
    "gallery": [
      "assets/products/gallery/hw-new-hs1401/hs1401-02.webp",
      "assets/products/gallery/hw-new-hs1401/hs1401-03.webp",
      "assets/products/gallery/hw-new-hs1401/hs1401-04.webp",
      "assets/products/gallery/hw-new-hs1401/hs1401-05.webp",
      "assets/products/gallery/hw-new-hs1401/hs1401-06.webp",
      "assets/products/gallery/hw-new-hs1401/hs1401-07.webp",
      "assets/products/gallery/hw-new-hs1401/hs1401-08.webp",
      "assets/products/gallery/hw-new-hs1401/hs1401-09.webp",
      "assets/products/gallery/hw-new-hs1401/hs1401-10.webp"
    ]
  },
  {
    "id": "hw-new-hs1801",
    "price": 668500,
    "name": "HOWELL HDMI Splitter 4K 1X8 (HS1801)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "HDMI Splitter 1x8",
    "sku": "HS1801",
    "tagline": "HDMI Splitter 1x8 | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL HDMI Splitter 4K 1X8 (HS1801) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "HS1801",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL HDMI Splitter 4K 1X8 (HS1801) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/hs1801.webp",
    "gallery": [
      "assets/products/gallery/hw-new-hs1801/hs1801-02.webp",
      "assets/products/gallery/hw-new-hs1801/hs1801-03.webp",
      "assets/products/gallery/hw-new-hs1801/hs1801-04.webp",
      "assets/products/gallery/hw-new-hs1801/hs1801-05.webp",
      "assets/products/gallery/hw-new-hs1801/hs1801-06.webp",
      "assets/products/gallery/hw-new-hs1801/hs1801-07.webp",
      "assets/products/gallery/hw-new-hs1801/hs1801-08.webp"
    ]
  },
  {
    "id": "hw-new-hs3101",
    "price": 221700,
    "name": "HOWELL HDMI Switch 4K 3X1 with Remote (HS3101)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "HDMI Switch 3x1",
    "sku": "HS3101",
    "tagline": "HDMI Switch 3x1 | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL HDMI Switch 4K 3X1 with Remote (HS3101) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "HS3101",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL HDMI Switch 4K 3X1 with Remote (HS3101) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/hs3101.webp",
    "gallery": [
      "assets/products/gallery/hw-new-hs3101/hs3101-02.webp",
      "assets/products/gallery/hw-new-hs3101/hs3101-03.webp",
      "assets/products/gallery/hw-new-hs3101/hs3101-04.webp",
      "assets/products/gallery/hw-new-hs3101/hs3101-05.webp",
      "assets/products/gallery/hw-new-hs3101/hs3101-06.webp",
      "assets/products/gallery/hw-new-hs3101/hs3101-07.webp",
      "assets/products/gallery/hw-new-hs3101/hs3101-08.webp",
      "assets/products/gallery/hw-new-hs3101/hs3101-09.webp",
      "assets/products/gallery/hw-new-hs3101/hs3101-10.webp",
      "assets/products/gallery/hw-new-hs3101/hs3101-11.webp"
    ]
  },
  {
    "id": "hw-new-hs4101",
    "price": 258950,
    "name": "HOWELL HDMI Switch 4K 4X1 with Remote (HS4101)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "HDMI Switch 4x1",
    "sku": "HS4101",
    "tagline": "HDMI Switch 4x1 | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL HDMI Switch 4K 4X1 with Remote (HS4101) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "HS4101",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL HDMI Switch 4K 4X1 with Remote (HS4101) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/hs4101.webp",
    "gallery": [
      "assets/products/gallery/hw-new-hs4101/hs4101-02.webp",
      "assets/products/gallery/hw-new-hs4101/hs4101-03.webp",
      "assets/products/gallery/hw-new-hs4101/hs4101-04.webp",
      "assets/products/gallery/hw-new-hs4101/hs4101-05.webp",
      "assets/products/gallery/hw-new-hs4101/hs4101-06.webp",
      "assets/products/gallery/hw-new-hs4101/hs4101-07.webp",
      "assets/products/gallery/hw-new-hs4101/hs4101-08.webp",
      "assets/products/gallery/hw-new-hs4101/hs4101-09.webp"
    ]
  },
  {
    "id": "hw-new-hs5101",
    "price": 301250,
    "name": "HOWELL HDMI Switch 4K 5X1 with Remote (HS5101)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "HDMI Switch 5x1",
    "sku": "HS5101",
    "tagline": "HDMI Switch 5x1 | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL HDMI Switch 4K 5X1 with Remote (HS5101) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "HS5101",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL HDMI Switch 4K 5X1 with Remote (HS5101) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/hs5101.webp",
    "gallery": [
      "assets/products/gallery/hw-new-hs5101/hs5101-02.webp",
      "assets/products/gallery/hw-new-hs5101/hs5101-03.webp",
      "assets/products/gallery/hw-new-hs5101/hs5101-04.webp",
      "assets/products/gallery/hw-new-hs5101/hs5101-05.webp",
      "assets/products/gallery/hw-new-hs5101/hs5101-06.webp",
      "assets/products/gallery/hw-new-hs5101/hs5101-07.webp",
      "assets/products/gallery/hw-new-hs5101/hs5101-08.webp",
      "assets/products/gallery/hw-new-hs5101/hs5101-09.webp"
    ]
  },
  {
    "id": "hw-new-hsab01",
    "price": 191250,
    "name": "HOWELL HDMI Bi Direction Switcher 8K 2X1 / 1X2 (HSAB01)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "8K Bi-Direction",
    "sku": "HSAB01",
    "tagline": "8K Bi-Direction | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL HDMI Bi Direction Switcher 8K 2X1 / 1X2 (HSAB01) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "HSAB01",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL HDMI Bi Direction Switcher 8K 2X1 / 1X2 (HSAB01) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/hsab01.webp",
    "gallery": [
      "assets/products/gallery/hw-new-hsab01/hsab01-02.webp",
      "assets/products/gallery/hw-new-hsab01/hsab01-03.webp",
      "assets/products/gallery/hw-new-hsab01/hsab01-04.webp",
      "assets/products/gallery/hw-new-hsab01/hsab01-05.webp",
      "assets/products/gallery/hw-new-hsab01/hsab01-06.webp",
      "assets/products/gallery/hw-new-hsab01/hsab01-07.webp",
      "assets/products/gallery/hw-new-hsab01/hsab01-08.webp",
      "assets/products/gallery/hw-new-hsab01/hsab01-09.webp"
    ]
  },
  {
    "id": "hw-new-hsab02",
    "price": 213250,
    "name": "HOWELL HDMI Bi Direction Switcher 8K 2X1 / 1X2 (HSAB02)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "8K Bi-Direction",
    "sku": "HSAB02",
    "tagline": "8K Bi-Direction | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL HDMI Bi Direction Switcher 8K 2X1 / 1X2 (HSAB02) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "HSAB02",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL HDMI Bi Direction Switcher 8K 2X1 / 1X2 (HSAB02) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/hsab02.webp",
    "gallery": [
      "assets/products/gallery/hw-new-hsab02/hsab02-02.webp",
      "assets/products/gallery/hw-new-hsab02/hsab02-03.webp",
      "assets/products/gallery/hw-new-hsab02/hsab02-04.webp",
      "assets/products/gallery/hw-new-hsab02/hsab02-05.webp",
      "assets/products/gallery/hw-new-hsab02/hsab02-06.webp",
      "assets/products/gallery/hw-new-hsab02/hsab02-07.webp",
      "assets/products/gallery/hw-new-hsab02/hsab02-08.webp",
      "assets/products/gallery/hw-new-hsab02/hsab02-09.webp",
      "assets/products/gallery/hw-new-hsab02/hsab02-10.webp"
    ]
  },
  {
    "id": "hw-new-vc0101",
    "price": 181100,
    "name": "HOWELL HDMI Video Capture Card (VC0101)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "Video Capture",
    "sku": "VC0101",
    "tagline": "Video Capture | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL HDMI Video Capture Card (VC0101) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "VC0101",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL HDMI Video Capture Card (VC0101) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/vc0101.webp",
    "gallery": [
      "assets/products/gallery/hw-new-vc0101/vc0101-02.webp",
      "assets/products/gallery/hw-new-vc0101/vc0101-03.webp",
      "assets/products/gallery/hw-new-vc0101/vc0101-04.webp",
      "assets/products/gallery/hw-new-vc0101/vc0101-05.webp",
      "assets/products/gallery/hw-new-vc0101/vc0101-06.webp",
      "assets/products/gallery/hw-new-vc0101/vc0101-07.webp",
      "assets/products/gallery/hw-new-vc0101/vc0101-08.webp",
      "assets/products/gallery/hw-new-vc0101/vc0101-09.webp",
      "assets/products/gallery/hw-new-vc0101/vc0101-10.webp"
    ]
  },
  {
    "id": "hw-new-vc0201",
    "price": 458650,
    "name": "HOWELL HDMI Video Capture Card (VC0201)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "Video Capture",
    "sku": "VC0201",
    "tagline": "Video Capture | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL HDMI Video Capture Card (VC0201) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "VC0201",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL HDMI Video Capture Card (VC0201) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/vc0201.webp",
    "gallery": [
      "assets/products/gallery/hw-new-vc0201/vc0201-02.webp",
      "assets/products/gallery/hw-new-vc0201/vc0201-03.webp",
      "assets/products/gallery/hw-new-vc0201/vc0201-04.webp",
      "assets/products/gallery/hw-new-vc0201/vc0201-05.webp",
      "assets/products/gallery/hw-new-vc0201/vc0201-06.webp",
      "assets/products/gallery/hw-new-vc0201/vc0201-07.webp",
      "assets/products/gallery/hw-new-vc0201/vc0201-08.webp",
      "assets/products/gallery/hw-new-vc0201/vc0201-09.webp"
    ]
  },
  {
    "id": "hw-new-vc0302",
    "price": 0,
    "name": "HOWELL HDMI Video Capture & EDID Series (VC0302)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "Video Capture",
    "sku": "VC0302",
    "tagline": "Video Capture | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL HDMI Video Capture & EDID Series (VC0302) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "VC0302",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL HDMI Video Capture & EDID Series (VC0302) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/vc0302.webp",
    "gallery": [
      "assets/products/gallery/hw-new-vc0302/vc0302-02.webp",
      "assets/products/gallery/hw-new-vc0302/vc0302-03.webp",
      "assets/products/gallery/hw-new-vc0302/vc0302-04.webp",
      "assets/products/gallery/hw-new-vc0302/vc0302-05.webp",
      "assets/products/gallery/hw-new-vc0302/vc0302-06.webp",
      "assets/products/gallery/hw-new-vc0302/vc0302-07.webp",
      "assets/products/gallery/hw-new-vc0302/vc0302-08.webp",
      "assets/products/gallery/hw-new-vc0302/vc0302-09.webp",
      "assets/products/gallery/hw-new-vc0302/vc0302-10.webp"
    ]
  },
  {
    "id": "hw-new-vd0101",
    "price": 41500,
    "name": "HOWELL 4K DP EDID Virtual Display LED (VD0101)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "DP EDID Emulator",
    "sku": "VD0101",
    "tagline": "DP EDID Emulator | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL 4K DP EDID Virtual Display LED (VD0101) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "VD0101",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL 4K DP EDID Virtual Display LED (VD0101) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/vd0101.webp",
    "gallery": [
      "assets/products/gallery/hw-new-vd0101/vd0101-02.webp",
      "assets/products/gallery/hw-new-vd0101/vd0101-03.webp",
      "assets/products/gallery/hw-new-vd0101/vd0101-04.webp",
      "assets/products/gallery/hw-new-vd0101/vd0101-05.webp",
      "assets/products/gallery/hw-new-vd0101/vd0101-06.webp",
      "assets/products/gallery/hw-new-vd0101/vd0101-07.webp",
      "assets/products/gallery/hw-new-vd0101/vd0101-08.webp"
    ]
  },
  {
    "id": "hw-new-vd0201",
    "price": 34700,
    "name": "HOWELL 4K HDMI EDID Virtual Display (VD0201)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "HDMI EDID 4K",
    "sku": "VD0201",
    "tagline": "HDMI EDID 4K | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL 4K HDMI EDID Virtual Display (VD0201) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "VD0201",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL 4K HDMI EDID Virtual Display (VD0201) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/vd0201.webp",
    "gallery": [
      "assets/products/gallery/hw-new-vd0201/vd0201-02.webp",
      "assets/products/gallery/hw-new-vd0201/vd0201-03.webp",
      "assets/products/gallery/hw-new-vd0201/vd0201-04.webp",
      "assets/products/gallery/hw-new-vd0201/vd0201-05.webp",
      "assets/products/gallery/hw-new-vd0201/vd0201-06.webp",
      "assets/products/gallery/hw-new-vd0201/vd0201-07.webp",
      "assets/products/gallery/hw-new-vd0201/vd0201-08.webp",
      "assets/products/gallery/hw-new-vd0201/vd0201-09.webp",
      "assets/products/gallery/hw-new-vd0201/vd0201-10.webp",
      "assets/products/gallery/hw-new-vd0201/vd0201-11.webp",
      "assets/products/gallery/hw-new-vd0201/vd0201-12.webp",
      "assets/products/gallery/hw-new-vd0201/vd0201-13.webp",
      "assets/products/gallery/hw-new-vd0201/vd0201-14.webp"
    ]
  },
  {
    "id": "hw-new-vd0202",
    "price": 36400,
    "name": "HOWELL 4K HDMI EDID Virtual Display LED (VD0202)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "HDMI EDID LED",
    "sku": "VD0202",
    "tagline": "HDMI EDID LED | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL 4K HDMI EDID Virtual Display LED (VD0202) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "VD0202",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL 4K HDMI EDID Virtual Display LED (VD0202) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/vd0202.webp",
    "gallery": [
      "assets/products/gallery/hw-new-vd0202/vd0202-02.webp",
      "assets/products/gallery/hw-new-vd0202/vd0202-03.webp",
      "assets/products/gallery/hw-new-vd0202/vd0202-04.webp",
      "assets/products/gallery/hw-new-vd0202/vd0202-05.webp",
      "assets/products/gallery/hw-new-vd0202/vd0202-06.webp",
      "assets/products/gallery/hw-new-vd0202/vd0202-07.webp",
      "assets/products/gallery/hw-new-vd0202/vd0202-08.webp",
      "assets/products/gallery/hw-new-vd0202/vd0202-09.webp",
      "assets/products/gallery/hw-new-vd0202/vd0202-10.webp",
      "assets/products/gallery/hw-new-vd0202/vd0202-11.webp"
    ]
  },
  {
    "id": "hw-new-vd0301",
    "price": 53350,
    "name": "HOWELL 4K HDMI EDID Virtual Display Passthrough (VD0301)",
    "category": "adapter",
    "categoryName": "Adapter, Switch & Splitter",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "HDMI EDID Pass",
    "sku": "VD0301",
    "tagline": "HDMI EDID Pass | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL 4K HDMI EDID Virtual Display Passthrough (VD0301) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "VD0301",
      "Spesifikasi": "Standard",
      "Kategori": "Adapter, Switch & Splitter",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL 4K HDMI EDID Virtual Display Passthrough (VD0301) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/vd0301.webp",
    "gallery": [
      "assets/products/gallery/hw-new-vd0301/vd0301-02.webp",
      "assets/products/gallery/hw-new-vd0301/vd0301-03.webp",
      "assets/products/gallery/hw-new-vd0301/vd0301-04.webp",
      "assets/products/gallery/hw-new-vd0301/vd0301-05.webp",
      "assets/products/gallery/hw-new-vd0301/vd0301-06.webp",
      "assets/products/gallery/hw-new-vd0301/vd0301-07.webp",
      "assets/products/gallery/hw-new-vd0301/vd0301-08.webp",
      "assets/products/gallery/hw-new-vd0301/vd0301-09.webp"
    ]
  },
  {
    "id": "hw-new-ac0601",
    "price": 4250,
    "name": "HOWELL Kabel USB 2.0 Am - Micro 5pin (PNY) (AC0601)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "Micro USB 30CM",
    "sku": "AC0601",
    "tagline": "Micro USB 30CM | 30CM | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel USB 2.0 Am - Micro 5pin (PNY) (AC0601) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "30CM"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "AC0601",
      "Spesifikasi": "30CM",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel USB 2.0 Am - Micro 5pin (PNY) (AC0601) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/ac0601.webp",
    "gallery": [
      "assets/products/gallery/hw-new-ac0601/ac0601-02.webp",
      "assets/products/gallery/hw-new-ac0601/ac0601-03.webp",
      "assets/products/gallery/hw-new-ac0601/ac0601-04.webp",
      "assets/products/gallery/hw-new-ac0601/ac0601-05.webp"
    ]
  },
  {
    "id": "hw-new-u5p101",
    "price": 30500,
    "name": "HOWELL Kabel USB 2.0 Am - Micro 5pin (U5P101)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "USB Micro 5Pin",
    "sku": "U5P101",
    "tagline": "USB Micro 5Pin | 1M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel USB 2.0 Am - Micro 5pin (U5P101) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "1M"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "U5P101",
      "Spesifikasi": "1M",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel USB 2.0 Am - Micro 5pin (U5P101) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/u5p101.webp",
    "gallery": [
      "assets/products/gallery/hw-new-u5p101/u5p101-02.webp",
      "assets/products/gallery/hw-new-u5p101/u5p101-03.webp",
      "assets/products/gallery/hw-new-u5p101/u5p101-04.webp",
      "assets/products/gallery/hw-new-u5p101/u5p101-05.webp",
      "assets/products/gallery/hw-new-u5p101/u5p101-06.webp",
      "assets/products/gallery/hw-new-u5p101/u5p101-07.webp",
      "assets/products/gallery/hw-new-u5p101/u5p101-08.webp"
    ]
  },
  {
    "id": "hw-new-ubm102",
    "price": 33850,
    "name": "HOWELL Kabel USB 2.0 Am - Bm (printer) (UBM102)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "USB Printer Cable",
    "sku": "UBM102",
    "tagline": "USB Printer Cable | 1.5M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel USB 2.0 Am - Bm (printer) (UBM102) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "1.5M"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "UBM102",
      "Spesifikasi": "1.5M",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel USB 2.0 Am - Bm (printer) (UBM102) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/ubm102.webp",
    "gallery": [
      "assets/products/gallery/hw-new-ubm102/ubm102-02.webp",
      "assets/products/gallery/hw-new-ubm102/ubm102-03.webp",
      "assets/products/gallery/hw-new-ubm102/ubm102-04.webp",
      "assets/products/gallery/hw-new-ubm102/ubm102-05.webp",
      "assets/products/gallery/hw-new-ubm102/ubm102-06.webp",
      "assets/products/gallery/hw-new-ubm102/ubm102-07.webp",
      "assets/products/gallery/hw-new-ubm102/ubm102-08.webp",
      "assets/products/gallery/hw-new-ubm102/ubm102-09.webp",
      "assets/products/gallery/hw-new-ubm102/ubm102-10.webp",
      "assets/products/gallery/hw-new-ubm102/ubm102-11.webp"
    ]
  },
  {
    "id": "hw-new-umf101",
    "price": 30500,
    "name": "HOWELL Kabel USB 2.0 Am - Af (UMF101)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "USB Extension",
    "sku": "UMF101",
    "tagline": "USB Extension | 1M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel USB 2.0 Am - Af (UMF101) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "1M"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "UMF101",
      "Spesifikasi": "1M",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel USB 2.0 Am - Af (UMF101) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/umf101.webp",
    "gallery": [
      "assets/products/gallery/hw-new-umf101/umf101-02.webp",
      "assets/products/gallery/hw-new-umf101/umf101-03.webp",
      "assets/products/gallery/hw-new-umf101/umf101-04.webp",
      "assets/products/gallery/hw-new-umf101/umf101-05.webp",
      "assets/products/gallery/hw-new-umf101/umf101-06.webp",
      "assets/products/gallery/hw-new-umf101/umf101-07.webp",
      "assets/products/gallery/hw-new-umf101/umf101-08.webp"
    ]
  },
  {
    "id": "hw-new-umi101",
    "price": 30500,
    "name": "HOWELL Kabel USB 2.0 Am - Mini 5pin (UMI101)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "USB Mini 5Pin",
    "sku": "UMI101",
    "tagline": "USB Mini 5Pin | 1M | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Kabel USB 2.0 Am - Mini 5pin (UMI101) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "1M"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "UMI101",
      "Spesifikasi": "1M",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Kabel USB 2.0 Am - Mini 5pin (UMI101) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/umi101.webp",
    "gallery": [
      "assets/products/gallery/hw-new-umi101/umi101-02.webp",
      "assets/products/gallery/hw-new-umi101/umi101-03.webp",
      "assets/products/gallery/hw-new-umi101/umi101-04.webp",
      "assets/products/gallery/hw-new-umi101/umi101-05.webp",
      "assets/products/gallery/hw-new-umi101/umi101-06.webp",
      "assets/products/gallery/hw-new-umi101/umi101-07.webp",
      "assets/products/gallery/hw-new-umi101/umi101-08.webp",
      "assets/products/gallery/hw-new-umi101/umi101-09.webp",
      "assets/products/gallery/hw-new-umi101/umi101-10.webp"
    ]
  },
  {
    "id": "hw-new-ws2001",
    "price": 216650,
    "name": "HOWELL Wall Charging Socket 20W PD 1c1u (WS2001)",
    "category": "gadget-acc",
    "categoryName": "Gadget Acc",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "Wall Socket PD 20W",
    "sku": "WS2001",
    "tagline": "Wall Socket PD 20W | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Wall Charging Socket 20W PD 1c1u (WS2001) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "WS2001",
      "Spesifikasi": "Standard",
      "Kategori": "Gadget Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Wall Charging Socket 20W PD 1c1u (WS2001) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/ws2001.webp",
    "gallery": [
      "assets/products/gallery/hw-new-ws2001/ws2001-02.webp",
      "assets/products/gallery/hw-new-ws2001/ws2001-03.webp",
      "assets/products/gallery/hw-new-ws2001/ws2001-04.webp",
      "assets/products/gallery/hw-new-ws2001/ws2001-05.webp",
      "assets/products/gallery/hw-new-ws2001/ws2001-06.webp",
      "assets/products/gallery/hw-new-ws2001/ws2001-07.webp"
    ]
  },
  {
    "id": "hw-new-hub801",
    "price": 412950,
    "name": "HOWELL Docking Adapter Type C 8IN1 (HUB801)",
    "category": "computer-acc",
    "categoryName": "Computer Acc",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "Docking 8-in-1",
    "sku": "HUB801",
    "tagline": "Docking 8-in-1 | 15CM | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Docking Adapter Type C 8IN1 (HUB801) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "15CM"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "HUB801",
      "Spesifikasi": "15CM",
      "Kategori": "Computer Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Docking Adapter Type C 8IN1 (HUB801) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/hub801.webp",
    "gallery": [
      "assets/products/gallery/hw-new-hub801/hub801-02.webp",
      "assets/products/gallery/hw-new-hub801/hub801-03.webp",
      "assets/products/gallery/hw-new-hub801/hub801-04.webp",
      "assets/products/gallery/hw-new-hub801/hub801-05.webp",
      "assets/products/gallery/hw-new-hub801/hub801-06.webp",
      "assets/products/gallery/hw-new-hub801/hub801-07.webp"
    ]
  },
  {
    "id": "hw-new-dk1301",
    "price": 2442000,
    "name": "HOWELL Docking Adapter Type C 13IN1 (DK1301)",
    "category": "computer-acc",
    "categoryName": "Computer Acc",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "Docking 13-in-1",
    "sku": "DK1301",
    "tagline": "Docking 13-in-1 | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Docking Adapter Type C 13IN1 (DK1301) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "DK1301",
      "Spesifikasi": "Standard",
      "Kategori": "Computer Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Docking Adapter Type C 13IN1 (DK1301) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/dk1301.webp",
    "gallery": [
      "assets/products/gallery/hw-new-dk1301/dk1301-02.webp",
      "assets/products/gallery/hw-new-dk1301/dk1301-03.webp",
      "assets/products/gallery/hw-new-dk1301/dk1301-04.webp",
      "assets/products/gallery/hw-new-dk1301/dk1301-05.webp",
      "assets/products/gallery/hw-new-dk1301/dk1301-06.webp",
      "assets/products/gallery/hw-new-dk1301/dk1301-07.webp",
      "assets/products/gallery/hw-new-dk1301/dk1301-08.webp"
    ]
  },
  {
    "id": "hw-new-dk1501",
    "price": 3394800,
    "name": "HOWELL Docking Adapter Type C 15IN1 (DK1501)",
    "category": "computer-acc",
    "categoryName": "Computer Acc",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "Docking 15-in-1",
    "sku": "DK1501",
    "tagline": "Docking 15-in-1 | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Docking Adapter Type C 15IN1 (DK1501) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "DK1501",
      "Spesifikasi": "Standard",
      "Kategori": "Computer Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Docking Adapter Type C 15IN1 (DK1501) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/dk1501.webp",
    "gallery": [
      "assets/products/gallery/hw-new-dk1501/dk1501-02.webp",
      "assets/products/gallery/hw-new-dk1501/dk1501-03.webp",
      "assets/products/gallery/hw-new-dk1501/dk1501-04.webp",
      "assets/products/gallery/hw-new-dk1501/dk1501-05.webp",
      "assets/products/gallery/hw-new-dk1501/dk1501-06.webp",
      "assets/products/gallery/hw-new-dk1501/dk1501-07.webp"
    ]
  },
  {
    "id": "hw-new-lcp004",
    "price": 438350,
    "name": "HOWELL Laptop Stand Aluminum Alloy (LCP004)",
    "category": "computer-acc",
    "categoryName": "Computer Acc",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "Laptop Stand",
    "sku": "LCP004",
    "tagline": "Laptop Stand | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Laptop Stand Aluminum Alloy (LCP004) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "LCP004",
      "Spesifikasi": "Standard",
      "Kategori": "Computer Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Laptop Stand Aluminum Alloy (LCP004) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/lcp004.webp",
    "gallery": [
      "assets/products/gallery/hw-new-lcp004/lcp004-02.webp",
      "assets/products/gallery/hw-new-lcp004/lcp004-03.webp",
      "assets/products/gallery/hw-new-lcp004/lcp004-04.webp",
      "assets/products/gallery/hw-new-lcp004/lcp004-05.webp",
      "assets/products/gallery/hw-new-lcp004/lcp004-06.webp",
      "assets/products/gallery/hw-new-lcp004/lcp004-07.webp",
      "assets/products/gallery/hw-new-lcp004/lcp004-08.webp",
      "assets/products/gallery/hw-new-lcp004/lcp004-09.webp"
    ]
  },
  {
    "id": "hw-new-lcp005",
    "price": 661700,
    "name": "HOWELL Laptop Stand Aluminum Alloy with Fans (LCP005)",
    "category": "computer-acc",
    "categoryName": "Computer Acc",
    "rating": 4.9,
    "reviewsCount": 24,
    "badge": "Stand + Cooling Fan",
    "sku": "LCP005",
    "tagline": "Stand + Cooling Fan | Garansi Resmi 12 & 24 Bulan",
    "summary": "Produk resmi HOWELL Laptop Stand Aluminum Alloy with Fans (LCP005) untuk kebutuhan konektivitas dan produktivitas harian maupun profesional.",
    "variants": {
      "lengths": [
        "Standard"
      ],
      "colors": [
        "Standard"
      ]
    },
    "specs": {
      "SKU Code": "LCP005",
      "Spesifikasi": "Standard",
      "Kategori": "Computer Acc",
      "Warranty": "12 & 24 Bulan Resmi"
    },
    "description": "HOWELL Laptop Stand Aluminum Alloy with Fans (LCP005) merupakan lini resmi PT Howell Niaga Indonesia dengan kualitas material standar profesional dan dukungan garansi resmi.",
    "image": "assets/products/new/lcp005.webp",
    "gallery": [
      "assets/products/gallery/hw-new-lcp005/lcp005-02.webp",
      "assets/products/gallery/hw-new-lcp005/lcp005-03.webp",
      "assets/products/gallery/hw-new-lcp005/lcp005-04.webp",
      "assets/products/gallery/hw-new-lcp005/lcp005-05.webp",
      "assets/products/gallery/hw-new-lcp005/lcp005-06.webp",
      "assets/products/gallery/hw-new-lcp005/lcp005-07.webp"
    ]
  }
];

if (typeof window !== 'undefined') {
  window.HOWELL_CATEGORIES = HOWELL_CATEGORIES;
  window.HOWELL_PRODUCTS = HOWELL_PRODUCTS;
  window.HOWELL_SKU_CARTON = HOWELL_SKU_CARTON;
  window.products = HOWELL_PRODUCTS;
}
