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
    byline: 'By Juan Martín Montes',
    footer: 'Source: Cineteca Nacional archive data, own analysis, July 2026. <br> Created using <a href="https://github.com/mapbox/storytelling" target="_blank">Mapbox Storytelling</a> template.',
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
            id: 'decades',
            alignment: 'center',
            hidden: false,
            photoFull: true,
            image: './assets/1925_Battleship Potemkin.jpg',
            title: 'Growth and Decline',
            description: 'From 4 films in the 1890s to a peak of 3,592 in the 1980s.',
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
            id: 'material',
            alignment: 'center',
            hidden: false,
            photoFull: true,
            image: './assets/1933_El compadre Mendoza.png',
            title: 'What the Film Is Made Of',
            description: 'In 1982, a fire destroyed part of the old Cineteca — the same nitrate film that fed the flames is still in the vaults today.',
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
            id: 'trivia',
            alignment: 'center',
            hidden: false,
            photoFull: true,
            title: 'Not Everything Here Is a Masterpiece',
            description: 'Alongside the classics, the archive keeps hundreds of oddities — presidential newsreels, political records, even beer commercials. This one, from the 1986 World Cup, became a cultural icon in its own right.',
            location: {
                center: [-99.1613, 19.4326],
                zoom: 4,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: 'insertarVideoCartaBlanca',
            onChapterEnter: [],
            onChapterExit: []
        }
    ]
};