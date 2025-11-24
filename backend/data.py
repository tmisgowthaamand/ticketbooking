# Static data for locations and routes

LOCATIONS = [
    "Chennai Central",
    "Egmore",
    "T Nagar",
    "Guindy",
    "Tambaram",
    "Anna Nagar",
    "Adyar",
    "Velachery",
    "OMR",
    "Beach Station",
    "Koyambedu",
    "Porur",
    "Chrompet",
    "Mylapore",
    "Nungambakkam"
]

TRANSPORT_MODES = {
    'bus': {'name': 'MTC Bus', 'icon': 'Bus', 'color': '#E63946'},
    'metro': {'name': 'Metro Rail', 'icon': 'Train', 'color': '#F77F00'},
    'train': {'name': 'Suburban Train', 'icon': 'TrainFront', 'color': '#06A77D'},
    'auto': {'name': 'Auto', 'icon': 'Bike', 'color': '#2A9D8F'},
    'cab': {'name': 'Cab', 'icon': 'Car', 'color': '#264653'}
}

def generate_routes(from_location, to_location):
    """Generate mock routes based on from and to locations"""
    routes = [
        {
            "id": 1,
            "modes": ["metro"],
            "duration": "25 min",
            "fare": 40,
            "steps": [
                {
                    "mode": "metro",
                    "from": from_location,
                    "to": to_location,
                    "duration": "25 min",
                    "fare": 40
                }
            ],
            "recommended": True
        },
        {
            "id": 2,
            "modes": ["bus"],
            "duration": "35 min",
            "fare": 25,
            "steps": [
                {
                    "mode": "bus",
                    "from": from_location,
                    "to": to_location,
                    "route": "21G",
                    "duration": "35 min",
                    "fare": 25
                }
            ]
        },
        {
            "id": 3,
            "modes": ["metro", "bus"],
            "duration": "30 min",
            "fare": 50,
            "steps": [
                {
                    "mode": "metro",
                    "from": from_location,
                    "to": "Egmore",
                    "duration": "8 min",
                    "fare": 20
                },
                {
                    "mode": "bus",
                    "from": "Egmore",
                    "to": to_location,
                    "route": "5C",
                    "duration": "22 min",
                    "fare": 30
                }
            ]
        }
    ]
    return routes