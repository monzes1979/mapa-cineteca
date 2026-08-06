var config = {
    style: 'mapbox://styles/juankd26/cmrei2wn7002c01s748df33bm',
    accessToken: 'pk.eyJ1IjoianVhbmtkMjYiLCJhIjoiY21xamt5dzUxMGlzbTJwb2NoMG1jNGd4ZCJ9.zcpxmDt2Fo43G6IEZi4Gug',
    showMarkers: false,
    markerColor: '#3FB1CE',
    inset: true,
    insetOptions: {
        markerColor: 'orange'
    },
    insetPosition: 'bottom-right',
    theme: 'dark',
    projection: 'mercator',
    use3dTerrain: false,
    auto: false,
    title: 'Not a Vault, but a Map',
    subtitle: '(with many films at risk)',
    byline: 'By Juan Martín Montes',
    footer: 'Source: Cineteca Nacional archive data, own analysis. Lede Program, July 2026. <br> Created using <a href="https://github.com/mapbox/storytelling" target="_blank">Mapbox Storytelling</a> template.',
chapters: [
        {
            id: 'intro',
            alignment: 'center',
            hidden: false,
            photoFull: true,
            image: './assets/1895_Lumiere first images.jpg',
            location: {
                center: [-99.1613, 19.4326],
                zoom: 4,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'origins',
            alignment: 'center',
            hidden: false,
            textPosition: 'bottom-right',
            photoFull: true,
            image: './assets/1910_The Champion_Charles Chaplin.jpg',
            title: 'The Cineteca Nacional of Mexico holds thousands of films in its vaults. But who knows what\'s really in there — from what eras, from what countries? Here\'s what 13,420 catalogued titles can tell us.',
            description: 'This is a map of 83 countries and 119 years of film, quietly decaying.',
            location: {
                center: [-99.1613, 19.4326],
                zoom: 4,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'opening',
            alignment: 'center',
            hidden: false,
            photoFull: true,
            image: './assets/1933_El compadre Mendoza.png',
            textPosition: 'bottom-left',
            statLine: '1974',
            title: 'How the Vault Opened',
            description: 'On January 17, 1974, the Cineteca Nacional opened its doors for the first time — with a screening of El Compadre Mendoza (1933), by Fernando de Fuentes.',
            location: {
                center: [-99.1613, 19.4326],
                zoom: 4,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'decades',
            alignment: 'center',
            hidden: false,
            textPosition: 'middle-left',
            photoFull: true,
            image: './assets/1925_Battleship Potemkin.jpg',
            title: 'Growth and Decline',
            description: 'The archive holds a single film from the 1890s — and 3,592 from the 1980s alone, more than any other decade.',
            location: {
                center: [-99.1613, 19.4326],
                zoom: 4,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: 'dibujarGraficaDecadas',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'material',
            alignment: 'center',
            hidden: false,
            photoFull: true,
            image: './assets/1941_Citizen Kane.jpg',
            title: 'What the Film Is Made Of',
            description: 'Material matters for survival. Nitrate is highly flammable — it fed the fire that tore through the Cineteca in 1982. Acetate, meant to replace it, degrades chemically over time and needs costly conservation. Polyester, the modern standard, is by far the most stable of the three.',
            location: {
                center: [-99.1613, 19.4326],
                zoom: 4,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: 'dibujarGraficaSoporte',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'fire',
            alignment: 'center',
            hidden: false,
            photoFull: true,
            image: './assets/1950_Los Olvidados.jpg',
            textPosition: 'bottom-right',
            statLine: '6,506 negatives',
            title: 'The Fire',
            description: 'On March 24, 1982, a fire tore through the Cineteca for 16 hours. Seven people died. More than 6,500 film negatives were lost — including work by Sergei Eisenstein, Diego Rivera, and the film archive of a Mexican president.',
            location: {
                center: [-99.1613, 19.4326],
                zoom: 4,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'vinegar',
            alignment: 'center',
            hidden: false,
            photoFull: true,
            image: './assets/1964_Red Beard_Akira Kurosawa.jpg',
            textPosition: 'bottom-left',
            statLine: '150 of 300',
            title: 'Vinegar Syndrome',
            description: 'Acetate film — meant to replace flammable nitrate — degrades too, releasing acetic acid inside the vaults. The Cineteca has a list of the 300 most significant Mexican films in the collection to restore. They\'re about halfway through it, and need six more years just to finish that list. Restoring one film costs almost 100 thousand dollars. The rest of the world cinema in the archive has no restoration plan at all.',
            location: {
                center: [-99.1613, 19.4326],
                zoom: 4,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'countries',
            alignment: 'left',
            hidden: false,
            title: 'A World in the Vault',
            description: '83 countries are represented in the collection — far beyond Mexican cinema alone.',
            location: {
                center: [10, 20],
                zoom: 0.8,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: 'dibujarMapaPaises',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'riot',
            alignment: 'center',
            hidden: false,
            photoFull: true,
            image: './assets/1971_Clockwork Orange.jpg',
            textPosition: 'middle-left',
            statLine: '153 days',
            title: 'Riot at the Box Office',
            description: 'On January 22, 1974, days after the Cineteca opened, crowds broke through the box office trying to see A Clockwork Orange. It stayed on screen for 153 days that year.',
            location: {
                center: [-99.1613, 19.4326],
                zoom: 4,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'market',
            alignment: 'center',
            hidden: false,
            photoFull: true,
            image: './assets/1983_Frida, Naturaleza Viva_Paul Leduc.jpg',
            textPosition: 'bottom-right',
            statLine: '217M',
            title: 'The Biggest Screen in Latin America',
            description: 'Mexico is the largest cinema market in Latin America — 217 million admissions in 2024, the highest attendance rate in the region. In 2013, Alfonso Cuarón won the Best Director Oscar for Gravity, part of a wave of Mexican filmmakers reshaping Hollywood.',
            location: {
                center: [-99.1613, 19.4326],
                zoom: 4,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'catalog',
            alignment: 'center',
            hidden: false,
            photoFull: true,
            image: './assets/2013_Gravity.jpg',
            title: 'The Full Catalogue',
            description: 'Beyond the classics, the archive keeps political newsreels, testimonials, and oddities — even a 1986 beer commercial. Explore 11,839 titles organized by decade. Another 1,581 are catalogued with no date on record.',
            location: {
                center: [-99.1613, 19.4326],
                zoom: 4,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: 'inicializarCatalogo',
            onChapterEnter: [],
            onChapterExit: []
        }
    ]
};