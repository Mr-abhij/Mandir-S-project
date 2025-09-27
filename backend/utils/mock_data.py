# """
# Mock data generator for demo purposes
# Provides dummy data for crowd status and forecast
# """
# import random
# from datetime import datetime, timedelta

# def get_crowd_status():
#     """
#     Generate mock crowd status data
#     Returns current crowd levels at different locations
#     """
#     # Random crowd counts
#     gate1_count = random.randint(20, 80)
#     gate2_count = random.randint(15, 60)
#     hall_count = random.randint(50, 150)
#     sanctum_count = random.randint(30, 100)
    
#     # Calculate crowd levels based on counts
#     def get_level(count, thresholds):
#         if count < thresholds[0]:
#             return "low"
#         elif count < thresholds[1]:
#             return "medium"
#         else:
#             return "high"
    
#     gate1_level = get_level(gate1_count, [30, 60])
#     gate2_level = get_level(gate2_count, [25, 50])
#     hall_level = get_level(hall_count, [70, 120])
#     sanctum_level = get_level(sanctum_count, [50, 80])
    
#     # Calculate wait times based on crowd
#     gate1_wait = int(gate1_count * 0.5)  # minutes
#     gate2_wait = int(gate2_count * 0.4)
#     hall_wait = int(hall_count * 0.3)
#     sanctum_wait = int(sanctum_count * 0.6)
    
#     # Overall crowd level
#     total_count = gate1_count + gate2_count + hall_count + sanctum_count
#     overall_level = get_level(total_count, [150, 300])
    
#     return {
#         "gate1": {
#             "count": gate1_count,
#             "level": gate1_level,
#             "wait_time": gate1_wait
#         },
#         "gate2": {
#             "count": gate2_count,
#             "level": gate2_level,
#             "wait_time": gate2_wait
#         },
#         "hall": {
#             "count": hall_count,
#             "level": hall_level,
#             "wait_time": hall_wait
#         },
#         "sanctum": {
#             "count": sanctum_count,
#             "level": sanctum_level,
#             "wait_time": sanctum_wait
#         },
#         "overall": overall_level,
#         "last_updated": datetime.utcnow().isoformat()
#     }

# def get_forecast_data():
#     """
#     Generate forecast data for the next 12 hours
#     Returns predicted crowd levels and wait times
#     """
#     forecast = []
#     current_time = datetime.now()
    
#     # Generate hourly forecast for next 12 hours
#     for i in range(12):
#         time_slot = current_time + timedelta(hours=i)
#         hour = time_slot.hour
        
#         # Simulate peak hours (morning 6-10 AM and evening 5-8 PM)
#         if 6 <= hour <= 10 or 17 <= hour <= 20:
#             predicted_crowd = random.randint(60, 100)
#         # Mid-day moderate crowd
#         elif 11 <= hour <= 16:
#             predicted_crowd = random.randint(40, 70)
#         # Low crowd at other times
#         else:
#             predicted_crowd = random.randint(20, 40)
        
#         # Add some randomness for current crowd
#         current_crowd = predicted_crowd + random.randint(-10, 10)
#         current_crowd = max(10, current_crowd)  # Ensure positive value
        
#         forecast.append({
#             "time": time_slot.strftime("%H:%M"),
#             "hour": hour,
#             "predicted": predicted_crowd,
#             "current": current_crowd if i == 0 else None,  # Current only for first hour
#             "wait_time": int(predicted_crowd * 0.4),  # Estimated wait time
#             "date": time_slot.strftime("%Y-%m-%d")
#         })
    
#     return forecast

# def get_waiting_times():
#     """
#     Get current estimated waiting times at different locations
#     """
#     crowd_status = get_crowd_status()
    
#     return {
#         "Gate 1": crowd_status["gate1"]["wait_time"],
#         "Gate 2": crowd_status["gate2"]["wait_time"],
#         "Hall": crowd_status["hall"]["wait_time"],
#         "Sanctum": crowd_status["sanctum"]["wait_time"],
#         "average": int((crowd_status["gate1"]["wait_time"] + 
#                        crowd_status["gate2"]["wait_time"] + 
#                        crowd_status["hall"]["wait_time"] + 
#                        crowd_status["sanctum"]["wait_time"]) / 4)
#     }

# def get_dashboard_stats(db):
#     """
#     Generate dashboard statistics using database data and mock crowd data
#     """
#     from models import Token
#     from datetime import datetime, timedelta
    
#     # Get token statistics from database
#     total_tokens = Token.query.count()
    
#     # Today's tokens
#     today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
#     today_end = today_start + timedelta(days=1)
    
#     today_tokens = Token.query.filter(
#         Token.slot_time >= today_start,
#         Token.slot_time < today_end
#     ).count()
    
#     checked_in = Token.query.filter_by(status='checked-in').count()
#     completed = Token.query.filter_by(status='completed').count()
#     upcoming = Token.query.filter_by(status='upcoming').count()
    
#     # Get crowd status
#     crowd_status = get_crowd_status()
    
#     return {
#         "total_tokens": total_tokens,
#         "today_tokens": today_tokens,
#         "checked_in": checked_in,
#         "completed": completed,
#         "upcoming": upcoming,
#         "crowd_status": {
#             "Gate 1": crowd_status["gate1"]["count"],
#             "Gate 2": crowd_status["gate2"]["count"],
#             "Hall": crowd_status["hall"]["count"],
#             "Sanctum": crowd_status["sanctum"]["count"],
#             "level": crowd_status["overall"]
#         },
#         "wait_times": get_waiting_times(),
#         "last_updated": datetime.utcnow().isoformat()
#     }

# def generate_sample_tokens(db, num_tokens=50):
#     """
#     Generate sample tokens for testing
#     """
#     from models import User, Token
#     import random
#     from datetime import datetime, timedelta
    
#     # Sample names
#     first_names = ["Raj", "Priya", "Amit", "Sita", "Krishna", "Radha", "Arjun", "Lakshmi"]
#     last_names = ["Kumar", "Sharma", "Patel", "Singh", "Reddy", "Rao", "Gupta", "Verma"]
    
#     tokens_created = []
    
#     for i in range(num_tokens):
#         # Create user
#         user = User(
#             name=f"{random.choice(first_names)} {random.choice(last_names)}",
#             phone=f"+91{random.randint(7000000000, 9999999999)}",
#             id_proof=f"AADHAAR{random.randint(100000000000, 999999999999)}"
#         )
#         db.session.add(user)
#         db.session.flush()  # Get user ID
        
#         # Create token
#         slot_time = datetime.utcnow() + timedelta(
#             days=random.randint(0, 7),
#             hours=random.randint(6, 18)
#         )
        
#         token = Token(
#             user_id=user.id,
#             slot_time=slot_time,
#             status=random.choice(['upcoming', 'upcoming', 'upcoming', 'checked-in', 'completed']),
#             qr_code=f"PILGRIM_{random.randint(100000, 999999)}"
#         )
        
#         db.session.add(token)
#         tokens_created.append(token)
    
#     db.session.commit()
#     return tokens_created