// The colours of the drinks for the poured glass. The API does not have them.

// 1. The colours from the photos. Every colour has the ids of its drinks.
let photoColors = [
    // clear
    {
        color: '#dfe8e0',
        ids: [
            '11387', '11410', '11419', '11420', '11580', '12756', '14888', '16967', '17185', '178364',
            '11050', '11145', '11170', '14372', '15567', '17066', '17181', '178342', '178346', '178365',
            '178366'
        ]
    },
    // milky white
    {
        color: '#f3ead8',
        ids: [
            '11014', '11064', '11422', '11987', '12055', '12130', '12444', '12910', '14510', '14842',
            '15813', '17182', '17220'
        ]
    },
    // light yellow
    {
        color: '#efe0a0',
        ids: [
            '11375', '13196', '15266', '16963', '178307', '178363', '178370', '11084', '11157', '11164',
            '11222', '11227', '14053', '16202', '17250', '178317', '178320', '178334', '178344'
        ]
    },
    // yellow
    {
        color: '#eccb52',
        ids: [
            '11053',
            '12093', '12162', '12572', '16031', '16995', '17219', '178316', '178333', '178358', '11010',
            '11011', '11129', '11146', '12670', '12698', '12716', '12718', '12796', '13389', '14107',
            '14482', '15346', '15423', '15849', '16986', '178326', '178360'
        ]
    },
    // gold
    {
        color: '#e6ae52',
        ids: [
            '11004', '11020', '11124', '11382', '11423', '11424', '11524', '11991', '12097', '12370',
            '14456', '15006', '15106', '15178', '17035', '17218', '178371', '11013', '11119', '11147',
            '11205', '11224', '12720', '12724', '12854', '13731', '14608', '16958', '17005', '17184',
            '17830', '17831', '17834', '178311', '178353'
        ]
    },
    // amber
    {
        color: '#c9822f',
        ids: [
            '13899', '14610', '16985', '11255', '15288', '17065'
        ]
    },
    // dark orange
    {
        color: '#dc7430',
        ids: [
            '11060', '11662', '12362', '12446', '12450', '13539', '15941', '16311', '17193', '17215',
            '17228', '17837', '178322', '11028', '11128', '11251', '11720', '12786', '13194', '14584',
            '16485', '17094', '17135', '17223', '178329'
        ]
    },
    // orange
    {
        color: '#f2a438',
        ids: [
            '12674', '13621', '15841', '17209', '17222', '17249', '11054', '12564', '14578', '15200',
            '15330', '16943', '17246'
        ]
    },
    // peach
    {
        color: '#f0b48a',
        ids: [
            '11046', '11149', '14378', '16990', '16991', '17253', '17833', '17839', '12708', '14538',
            '178335'
        ]
    },
    // light peach
    {
        color: '#eccfa6',
        ids: [
            '11007', '11016', '11690', '12196', '12914', '12916', '15194', '15511', '15615', '16987'
        ]
    },
    // coral
    {
        color: '#ee7354',
        ids: [
            '11021', '11106', '11242', '11542', '11938', '12560', '14978', '16108', '17195', '17217',
            '178343', '12862', '13042', '14688', '15224', '15597', '16041', '16047', '16250', '17074',
            '17168', '17191', '17213', '178328', '178337', '178340'
        ]
    },
    // red
    {
        color: '#d2352e',
        ids: [
            '11418', '11983', '13222', '13775', '14095', '17230', '17827', '17840', '12802', '12876',
            '13070', '13190', '14087', '14446', '15024', '17006', '17167', '17188', '17825', '178312',
            '178313'
        ]
    },
    // dark red
    {
        color: '#8e2a2a',
        ids: [
            '178372',
            '11055', '11408', '12388', '12944', '12988', '17192', '17826', '17828', '11121', '11239',
            '15789', '16333', '16998'
        ]
    },
    // brown red
    {
        color: '#a8492a',
        ids: [
            '12792', '13837', '14364', '15691', '17203', '17226', '17241', '178310', '11029', '12790',
            '13068', '13202', '14564', '15082', '15092', '17060'
        ]
    },
    // raspberry
    {
        color: '#d2455a',
        ids: [
            '11989', '178347', '178349', '17239', '178355'
        ]
    },
    // dark pink
    {
        color: '#cf6c78',
        ids: [
            '11558', '13058', '17027', '17210', '178350', '11012', '12954', '16196', '17242'
        ]
    },
    // light pink
    {
        color: '#f4bfca',
        ids: [
            '11936', '17186', '12656', '12658', '15951', '17183'
        ]
    },
    // pink
    {
        color: '#ef7f9f',
        ids: [
            '13936', '16942', '17225', '12562', '12722', '12758', '16295', '178331'
        ]
    },
    // bright pink
    {
        color: '#e5357f',
        ids: [
            '16178', '17208'
        ]
    },
    // purple
    {
        color: '#8e3a72',
        ids: [
            '178336', '178356'
        ]
    },
    // lilac
    {
        color: '#c79fd6',
        ids: [
            '17105', '178354', '12710'
        ]
    },
    // grey violet
    {
        color: '#8f86a8',
        ids: [
            '17180'
        ]
    },
    // blue
    {
        color: '#4a9fc9',
        ids: [
            '17118'
        ]
    },
    // light green
    {
        color: '#c8e29a',
        ids: [
            '11416', '12704', '17187', '178319', '178359', '178362', '178314'
        ]
    },
    // green
    {
        color: '#9ccf4e',
        ids: [
            '14752', '12714', '13683'
        ]
    },
    // dark green
    {
        color: '#4fae72',
        ids: [
            '14956', '12808', '13497'
        ]
    },
    // olive
    {
        color: '#bcae4c',
        ids: [
            '11034', '11566', '11798', '12794', '15026', '15761', '17254', '17835', '17836', '17177'
        ]
    },
    // light brown
    {
        color: '#cda882',
        ids: [
            '12668', '12688', '12762', '12764', '12800', '15254', '15825', '15933', '16419', '12770',
            '12772', '12780', '12782', '12784', '12820', '13405', '14209', '14588', '15521', '17221'
        ]
    },
    // cocoa
    {
        color: '#8f6450',
        ids: [
            '11023', '12856', '14181', '15328', '12730', '12744', '12746'
        ]
    },
    // dark brown
    {
        color: '#4f2f22',
        ids: [
            '13128', '12768', '16262', '13066', '13282', '14282', '16403', '17020', '17079'
        ]
    }
];

// 2. For drinks that are not in the first list: a colour from the ingredients.
// The strongest colours are first:
// a drink with coffee and vodka is brown, because coffee is higher in the list.
let drinkColors = [
    { word: 'blue curacao', color: '#4a9fc9' },
    { word: 'melon', color: '#8dbb4a' },
    { word: 'midori', color: '#8dbb4a' },
    { word: 'green creme', color: '#8fc9a0' },
    { word: 'chartreuse', color: '#c3cb6a' },
    { word: 'absinthe', color: '#c3cb6a' },
    { word: 'angelica', color: '#c9cf72' },
    { word: 'colada', color: '#f1e6c8' },
    { word: 'tomato', color: '#bf3f27' },
    { word: 'clamato', color: '#bf3f27' },
    { word: 'irish cream', color: '#cda882' },
    { word: 'chocolate', color: '#7a4a33' },
    { word: 'milk', color: '#ead8bd' },
    { word: 'heavy cream', color: '#ead8bd' },
    { word: 'light cream', color: '#ead8bd' },
    { word: 'coconut', color: '#f1e6c8' },
    { word: 'yoghurt', color: '#f1e6d6' },
    { word: 'coffee', color: '#4f2f22' },
    { word: 'espresso', color: '#4f2f22' },
    { word: 'kahlua', color: '#4f2f22' },
    { word: 'cola', color: '#5e3420' },
    { word: 'red wine', color: '#7c2036' },
    { word: 'blackberr', color: '#7c2036' },
    { word: 'cassis', color: '#8f2440' },
    { word: 'campari', color: '#c43a22' },
    { word: 'cranberry', color: '#d2455a' },
    { word: 'raspberry', color: '#cf3f58' },
    { word: 'strawberr', color: '#dc5560' },
    { word: 'sloe', color: '#c23a4a' },
    { word: 'aperol', color: '#ee7430' },
    { word: 'grenadine', color: '#e0633f' },
    { word: 'cherry brandy', color: '#c4483a' },
    { word: 'sweet vermouth', color: '#b4592a' },
    { word: 'orange juice', color: '#f2a438' },
    { word: 'apricot', color: '#eda24a' },
    { word: 'peach', color: '#f0ae62' },
    { word: 'mango', color: '#f2a438' },
    { word: 'passion', color: '#f0b23f' },
    { word: 'pineapple', color: '#f1cd62' },
    { word: 'whiskey', color: '#c9822f' },
    { word: 'whisky', color: '#c9822f' },
    { word: 'bourbon', color: '#c9822f' },
    { word: 'scotch', color: '#c9822f' },
    { word: 'brandy', color: '#c9822f' },
    { word: 'cognac', color: '#c9822f' },
    { word: 'dark rum', color: '#b56f2c' },
    { word: 'amaretto', color: '#cf8a3c' },
    { word: 'tea', color: '#b8692b' },
    { word: 'apple', color: '#dfb04e' },
    { word: 'ginger', color: '#ead9a2' },
    { word: 'beer', color: '#e0a238' },
    { word: 'lager', color: '#e0a238' },
    { word: 'champagne', color: '#ecd48a' },
    { word: 'prosecco', color: '#ecd48a' },
    { word: 'wine', color: '#ecd48a' },
    { word: 'grapefruit', color: '#f0b79a' },
    { word: 'lemon', color: '#efe0a0' },
    { word: 'lime', color: '#dce3ae' }
];

// First looks for the id in the photo colours, then for a word in the ingredients.
function getDrinkColor(ingredients, id) {
    for (let item of photoColors) {
        if (item.ids.includes(id)) {
            return item.color;
        }
    }

    for (let item of drinkColors) {
        for (let ingredient of ingredients) {
            if (ingredient.name.toLowerCase().includes(item.word)) {
                return item.color;
            }
        }
    }

    // almost clear, for example gin or vodka
    return '#dfe8e0';
}
