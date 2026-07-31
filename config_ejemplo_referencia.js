var config = {
    style: 'mapbox://styles/juankd26/cmrei2wn7002c01s748df33bm',
    showMarkers: true,
    markerColor: '#3FB1CE',
    inset: true,
    insetOptions: {
        markerColor: 'orange'
    },
    insetPosition: 'bottom-right',
    theme: 'dark',
    use3dTerrain: false,
    auto: false,
    title: 'Who Feeds My Neighbourhood?',
    subtitle: 'Every place that feeds Extremadura Insurgentes, in Mexico City',
    byline: 'By Juan Martín Montes',
    footer: 'Source: original reporting, July 2026. <br> Created using <a href="https://github.com/mapbox/storytelling" target="_blank">Mapbox Storytelling</a> template.',
    chapters: [
        {
            id: 'intro',
            photoFull: true,
            image: './assets/pan_de_pueblo.jpeg',
            location: {
                center: [-99.180, 19.377],
                zoom: 15,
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
    id: 'portrait',
    photoFull: true,
    image: './assets/garnachas_iglesia.jpeg',
    textPosition: 'top-left',
    title: 'Extremadura Insurgentes, CDMX',
    description: 'How does one neighbourhood feed itself? You can find every place that sells food here, from street vendors and bakeries to cafés, bars and restaurants. This is a portrait of the local food ecosystem.',
    location: {
        center: [-99.180, 19.377],
        zoom: 15,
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
            id: 'overview',
            alignment: 'right',
            hidden: false,
            title: 'The neighbourhood at a glance',
            description: 'These are the 55 places that feed Extremadura Insurgentes — bakeries, cafés, restaurants, bars and street vendors, coexisting within just a few blocks.',
            statsHTML: `
    <p style="margin-bottom:8px; opacity:0.7; font-size:12px; text-transform:uppercase; letter-spacing:0.5px;">When the neighbourhood eats</p>
    <div style="background:#fff; border-radius:8px; padding:10px; margin-bottom:20px;">
        <iframe title="Places for..." aria-label="Bar Chart" id="datawrapper-chart-L0ga8" src="https://datawrapper.dwcdn.net/L0ga8/7/" scrolling="no" frameborder="0" style="width: 0; min-width: 100% !important; border: none;" height="125" data-external="1"></iframe>
    </div>
    <p style="margin-bottom:8px; opacity:0.7; font-size:12px; text-transform:uppercase; letter-spacing:0.5px;">Formal vs. informal</p>
    <div style="background:#fff; border-radius:8px; padding:10px;">
        <iframe title="Type of places" aria-label="Column Chart" id="datawrapper-chart-S0jOO" src="https://datawrapper.dwcdn.net/S0jOO/4/" scrolling="no" frameborder="0" style="width: 0; min-width: 100% !important; border: none;" height="113" data-external="1"></iframe>
    </div>
`,
            location: {
                center: [-99.180, 19.377],
                zoom: 15.8,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            filter: null,
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'morning-1',
            photoFull: true,
            image: './assets/aurelia_panaderia.jpeg',
            title: 'This is how the neighbourhood wakes up',
            textPosition: 'middle-left',
            description: 'Sixteen places open early: bakeries pulling bread from the oven, juice stands, and cafés setting up their first tables of the day.',
            location: {
                center: [-99.1815, 19.378],
                zoom: 16.3,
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
            id: 'morning-2',
            photoFull: true,
            image: './assets/garnachas_barbacoa.jpeg',
            imagePosition: 'center 20%',
            title: 'Street stands set the morning rhythm too',
            description: 'Garnachas, barbacoa and tortillas made fresh on the sidewalk — informal vendors are as much a part of breakfast here as any bakery.',
            location: {
                center: [-99.1815, 19.378],
                zoom: 16.3,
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
            id: 'meal',
            photoFull: true,
            image: './assets/carrito_chicharron.jpeg',
            imagePosition: 'center 15%',
            title: 'Lunchtime is when the neighbourhood has the most to offer',
            description: 'Twenty-two places serve a proper meal — tacos, tortas, fondas and sit-down restaurants — more than any other time of day.',
            location: {
                center: [-99.180, 19.377],
                zoom: 15.8,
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
            id: 'dinner',
            photoFull: true,
            image: './assets/bar_berlin.jpeg',
            title: 'When the sun goes down',
            description: 'Eight places stay open for dinner and beyond — bars and restaurants that carry the neighbourhood into the night.',
            location: {
                center: [-99.180, 19.377],
                zoom: 15.8,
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
            id: 'closing',
            alignment: 'center',
            hidden: false,
            title: 'Explore it yourself!',
            description: '55 places, a handful of blocks. Click on any point on the map to see the place, its hours, and a photo.',
            location: {
                center: [-99.180, 19.377],
                zoom: 15,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            filter: null,
            onChapterEnter: [],
            onChapterExit: []
        }
    ]
};
