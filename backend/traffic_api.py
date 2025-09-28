"""
Traffic & Mobility Management API
Handles parking guidance, shuttle coordination, and traffic flow systems
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime, timedelta
import json
import random

app = Flask(__name__)
CORS(app)

# Mock data storage (in production, use proper database)
parking_lots = {
    "lot_1": {
        "id": "lot_1",
        "name": "Main Temple Parking",
        "total_spaces": 200,
        "occupied_spaces": 145,
        "available_spaces": 55,
        "location": {"lat": 28.6139, "lng": 77.2090},
        "distance_to_temple": "100m",
        "walking_time": "2 minutes",
        "price_per_hour": 20,
        "facilities": ["CCTV", "Security", "Lighting"],
        "status": "available"
    },
    "lot_2": {
        "id": "lot_2", 
        "name": "North Gate Parking",
        "total_spaces": 150,
        "occupied_spaces": 140,
        "available_spaces": 10,
        "location": {"lat": 28.6149, "lng": 77.2080},
        "distance_to_temple": "200m",
        "walking_time": "4 minutes",
        "price_per_hour": 15,
        "facilities": ["CCTV", "Security"],
        "status": "nearly_full"
    },
    "lot_3": {
        "id": "lot_3",
        "name": "South Gate Parking",
        "total_spaces": 300,
        "occupied_spaces": 180,
        "available_spaces": 120,
        "location": {"lat": 28.6129, "lng": 77.2100},
        "distance_to_temple": "150m",
        "walking_time": "3 minutes",
        "price_per_hour": 18,
        "facilities": ["CCTV", "Security", "Lighting", "Restrooms"],
        "status": "available"
    },
    "lot_4": {
        "id": "lot_4",
        "name": "Emergency Overflow Parking",
        "total_spaces": 100,
        "occupied_spaces": 95,
        "available_spaces": 5,
        "location": {"lat": 28.6119, "lng": 77.2110},
        "distance_to_temple": "400m",
        "walking_time": "8 minutes",
        "price_per_hour": 10,
        "facilities": ["Basic Security"],
        "status": "nearly_full"
    }
}

shuttle_routes = {
    "route_1": {
        "id": "route_1",
        "name": "Main Circuit",
        "stops": [
            {"name": "Railway Station", "lat": 28.6000, "lng": 77.2000, "eta": "5 min"},
            {"name": "Bus Stand", "lat": 28.6050, "lng": 77.2050, "eta": "10 min"},
            {"name": "Temple Main Gate", "lat": 28.6139, "lng": 77.2090, "eta": "15 min"}
        ],
        "frequency": "Every 10 minutes",
        "operating_hours": "05:00 - 22:00",
        "current_buses": [
            {"id": "bus_1", "location": {"lat": 28.6020, "lng": 77.2030}, "next_stop": "Bus Stand", "eta": "3 min", "capacity": 40, "occupied": 25},
            {"id": "bus_2", "location": {"lat": 28.6100, "lng": 77.2070}, "next_stop": "Temple Main Gate", "eta": "2 min", "capacity": 40, "occupied": 35}
        ]
    },
    "route_2": {
        "id": "route_2", 
        "name": "Airport Express",
        "stops": [
            {"name": "Airport", "lat": 28.5562, "lng": 77.1000, "eta": "30 min"},
            {"name": "Metro Station", "lat": 28.5800, "lng": 77.1500, "eta": "45 min"},
            {"name": "Temple Main Gate", "lat": 28.6139, "lng": 77.2090, "eta": "60 min"}
        ],
        "frequency": "Every 30 minutes",
        "operating_hours": "06:00 - 20:00",
        "current_buses": [
            {"id": "bus_3", "location": {"lat": 28.5700, "lng": 77.1300}, "next_stop": "Metro Station", "eta": "8 min", "capacity": 50, "occupied": 30}
        ]
    }
}

traffic_data = {
    "main_road": {
        "road_id": "main_road",
        "name": "Temple Main Road",
        "current_flow": "heavy",
        "average_speed": 15,  # km/h
        "congestion_level": 85,  # percentage
        "estimated_delay": "15-20 minutes",
        "alternative_routes": ["bypass_road", "inner_circle"],
        "police_deployed": True,
        "last_updated": datetime.now().isoformat()
    },
    "bypass_road": {
        "road_id": "bypass_road",
        "name": "Temple Bypass Road",
        "current_flow": "moderate",
        "average_speed": 35,
        "congestion_level": 45,
        "estimated_delay": "5-8 minutes",
        "alternative_routes": ["main_road"],
        "police_deployed": False,
        "last_updated": datetime.now().isoformat()
    },
    "inner_circle": {
        "road_id": "inner_circle",
        "name": "Inner Circle Road",
        "current_flow": "light",
        "average_speed": 25,
        "congestion_level": 25,
        "estimated_delay": "2-5 minutes",
        "alternative_routes": ["main_road", "bypass_road"],
        "police_deployed": True,
        "last_updated": datetime.now().isoformat()
    }
}

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy", "service": "traffic_management"})

# Parking Management APIs
@app.route('/api/parking/lots', methods=['GET'])
def get_parking_lots():
    """Get all parking lots with availability"""
    # Simulate real-time updates
    for lot_id in parking_lots:
        # Random fluctuation in occupancy
        change = random.randint(-5, 8)
        parking_lots[lot_id]["occupied_spaces"] = max(0, min(
            parking_lots[lot_id]["total_spaces"],
            parking_lots[lot_id]["occupied_spaces"] + change
        ))
        parking_lots[lot_id]["available_spaces"] = (
            parking_lots[lot_id]["total_spaces"] - parking_lots[lot_id]["occupied_spaces"]
        )
        
        # Update status based on availability
        availability_ratio = parking_lots[lot_id]["available_spaces"] / parking_lots[lot_id]["total_spaces"]
        if availability_ratio < 0.1:
            parking_lots[lot_id]["status"] = "full"
        elif availability_ratio < 0.2:
            parking_lots[lot_id]["status"] = "nearly_full"
        else:
            parking_lots[lot_id]["status"] = "available"
    
    return jsonify({
        "success": True,
        "data": list(parking_lots.values()),
        "last_updated": datetime.now().isoformat()
    })

@app.route('/api/parking/lots/<lot_id>', methods=['GET'])
def get_parking_lot(lot_id):
    """Get specific parking lot details"""
    if lot_id not in parking_lots:
        return jsonify({"success": False, "error": "Parking lot not found"}), 404
    
    return jsonify({
        "success": True,
        "data": parking_lots[lot_id],
        "last_updated": datetime.now().isoformat()
    })

@app.route('/api/parking/reserve', methods=['POST'])
def reserve_parking():
    """Reserve a parking spot"""
    data = request.get_json()
    lot_id = data.get('lot_id')
    duration_hours = data.get('duration_hours', 2)
    
    if lot_id not in parking_lots:
        return jsonify({"success": False, "error": "Parking lot not found"}), 404
    
    lot = parking_lots[lot_id]
    if lot["available_spaces"] <= 0:
        return jsonify({"success": False, "error": "No spaces available"}), 400
    
    # Simulate reservation
    reservation_id = f"RES_{random.randint(100000, 999999)}"
    total_cost = lot["price_per_hour"] * duration_hours
    
    # Update availability
    parking_lots[lot_id]["occupied_spaces"] += 1
    parking_lots[lot_id]["available_spaces"] -= 1
    
    return jsonify({
        "success": True,
        "data": {
            "reservation_id": reservation_id,
            "lot_name": lot["name"],
            "duration_hours": duration_hours,
            "total_cost": total_cost,
            "expires_at": (datetime.now() + timedelta(minutes=15)).isoformat(),
            "directions": f"Navigate to {lot['name']} - {lot['distance_to_temple']} from temple"
        }
    })

# Shuttle Management APIs
@app.route('/api/shuttles/routes', methods=['GET'])
def get_shuttle_routes():
    """Get all shuttle routes and real-time bus locations"""
    return jsonify({
        "success": True,
        "data": list(shuttle_routes.values()),
        "last_updated": datetime.now().isoformat()
    })

@app.route('/api/shuttles/routes/<route_id>', methods=['GET'])
def get_shuttle_route(route_id):
    """Get specific shuttle route details"""
    if route_id not in shuttle_routes:
        return jsonify({"success": False, "error": "Route not found"}), 404
    
    return jsonify({
        "success": True,
        "data": shuttle_routes[route_id],
        "last_updated": datetime.now().isoformat()
    })

@app.route('/api/shuttles/nearest', methods=['POST'])
def find_nearest_shuttle():
    """Find nearest shuttle based on user location"""
    data = request.get_json()
    user_lat = data.get('latitude')
    user_lng = data.get('longitude')
    
    if not user_lat or not user_lng:
        return jsonify({"success": False, "error": "Location required"}), 400
    
    # Simple distance calculation (in production, use proper geospatial calculations)
    nearest_buses = []
    for route in shuttle_routes.values():
        for bus in route["current_buses"]:
            distance = abs(bus["location"]["lat"] - user_lat) + abs(bus["location"]["lng"] - user_lng)
            nearest_buses.append({
                "bus_id": bus["id"],
                "route_name": route["name"],
                "distance": round(distance * 111, 2),  # Rough km conversion
                "eta": bus["eta"],
                "capacity": bus["capacity"],
                "occupied": bus["occupied"],
                "available_seats": bus["capacity"] - bus["occupied"]
            })
    
    # Sort by distance
    nearest_buses.sort(key=lambda x: x["distance"])
    
    return jsonify({
        "success": True,
        "data": nearest_buses[:3],  # Return top 3 nearest
        "last_updated": datetime.now().isoformat()
    })

# Traffic Management APIs
@app.route('/api/traffic/status', methods=['GET'])
def get_traffic_status():
    """Get current traffic status for all roads"""
    # Simulate traffic updates
    for road_id in traffic_data:
        # Random traffic fluctuation
        congestion_change = random.randint(-10, 15)
        traffic_data[road_id]["congestion_level"] = max(0, min(100, 
            traffic_data[road_id]["congestion_level"] + congestion_change
        ))
        
        # Update flow and speed based on congestion
        congestion = traffic_data[road_id]["congestion_level"]
        if congestion > 80:
            traffic_data[road_id]["current_flow"] = "heavy"
            traffic_data[road_id]["average_speed"] = random.randint(10, 20)
        elif congestion > 50:
            traffic_data[road_id]["current_flow"] = "moderate"
            traffic_data[road_id]["average_speed"] = random.randint(25, 40)
        else:
            traffic_data[road_id]["current_flow"] = "light"
            traffic_data[road_id]["average_speed"] = random.randint(35, 50)
        
        traffic_data[road_id]["last_updated"] = datetime.now().isoformat()
    
    return jsonify({
        "success": True,
        "data": list(traffic_data.values()),
        "last_updated": datetime.now().isoformat()
    })

@app.route('/api/traffic/route-recommendation', methods=['POST'])
def get_route_recommendation():
    """Get best route recommendation based on current traffic"""
    data = request.get_json()
    destination = data.get('destination', 'temple')
    
    # Sort roads by congestion level (ascending)
    sorted_roads = sorted(traffic_data.values(), key=lambda x: x["congestion_level"])
    
    recommended_route = sorted_roads[0]
    alternative_routes = sorted_roads[1:3]
    
    return jsonify({
        "success": True,
        "data": {
            "recommended_route": {
                "road_name": recommended_route["name"],
                "congestion_level": recommended_route["congestion_level"],
                "estimated_delay": recommended_route["estimated_delay"],
                "average_speed": recommended_route["average_speed"],
                "reason": "Lowest congestion level"
            },
            "alternative_routes": [
                {
                    "road_name": route["name"],
                    "congestion_level": route["congestion_level"],
                    "estimated_delay": route["estimated_delay"],
                    "average_speed": route["average_speed"]
                } for route in alternative_routes
            ]
        },
        "last_updated": datetime.now().isoformat()
    })

@app.route('/api/traffic/police-deployment', methods=['GET'])
def get_police_deployment():
    """Get current police deployment status"""
    police_units = []
    for road in traffic_data.values():
        if road["police_deployed"]:
            police_units.append({
                "location": road["name"],
                "road_id": road["road_id"],
                "status": "deployed",
                "congestion_level": road["congestion_level"],
                "last_updated": road["last_updated"]
            })
    
    return jsonify({
        "success": True,
        "data": {
            "total_units_deployed": len(police_units),
            "deployment_locations": police_units,
            "coverage_percentage": (len(police_units) / len(traffic_data)) * 100
        },
        "last_updated": datetime.now().isoformat()
    })

@app.route('/api/traffic/emergency-alert', methods=['POST'])
def send_emergency_alert():
    """Send emergency traffic alert to police and traffic management"""
    data = request.get_json()
    alert_type = data.get('type')  # accident, breakdown, congestion
    location = data.get('location')
    description = data.get('description')
    
    alert_id = f"ALERT_{random.randint(100000, 999999)}"
    
    # In production, this would trigger real alerts to police systems
    return jsonify({
        "success": True,
        "data": {
            "alert_id": alert_id,
            "type": alert_type,
            "location": location,
            "description": description,
            "status": "dispatched",
            "estimated_response_time": "5-10 minutes",
            "created_at": datetime.now().isoformat()
        }
    })

if __name__ == '__main__':
    app.run(debug=True, port=5002, host='0.0.0.0')
