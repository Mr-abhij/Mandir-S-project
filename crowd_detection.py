import cv2
import numpy as np
from ultralytics import YOLO
import threading
import time
import json
from datetime import datetime
import os
import base64
from io import BytesIO

class CrowdDetector:
    def __init__(self):
        # Load YOLO model for person detection
        self.model = YOLO('models/yolov8n.pt')  # Using nano version for speed
        self.video_sources = {
            'main_gate': 'videos/MOT20-08-raw.webm',
            'rear_gate': 'videos/MOT17-03-raw.webm', 
            'hall': 'videos/MOT17-08-FRCNN-raw.webm',
            'entrance': 'videos/4k video Crowd waiting to get into queue evening shot tear temple Free Video Stock Footage.mp4'
        }
        self.crowd_data = {
            'main_gate': {'count': 0, 'level': 'low', 'wait_time': 0, 'last_updated': None},
            'rear_gate': {'count': 0, 'level': 'low', 'wait_time': 0, 'last_updated': None},
            'hall': {'count': 0, 'level': 'low', 'wait_time': 0, 'last_updated': None},
            'entrance': {'count': 0, 'level': 'low', 'wait_time': 0, 'last_updated': None}
        }
        self.running = False
        self.threads = []

    def detect_people(self, frame, location):
        """Detect people in a frame using YOLO"""
        try:
            # Run YOLO detection
            results = self.model(frame, verbose=False)
            
            # Count people (class 0 in COCO dataset)
            person_count = 0
            for result in results:
                if result.boxes is not None:
                    for box in result.boxes:
                        # Check if detected object is a person (class 0)
                        if int(box.cls[0]) == 0:
                            person_count += 1
            
            return person_count
        except Exception as e:
            print(f"Error detecting people in {location}: {e}")
            return 0

    def calculate_crowd_level(self, count):
        """Calculate crowd level based on person count"""
        if count < 20:
            return 'low'
        elif count < 50:
            return 'medium'
        else:
            return 'high'

    def calculate_wait_time(self, count, level):
        """Calculate estimated wait time based on crowd level"""
        if level == 'low':
            return max(0, count * 0.5)  # 0.5 minutes per person
        elif level == 'medium':
            return max(0, count * 0.8)  # 0.8 minutes per person
        else:
            return max(0, count * 1.2)  # 1.2 minutes per person

    def process_video(self, location, video_path):
        """Process a single video stream"""
        cap = cv2.VideoCapture(video_path)
        
        if not cap.isOpened():
            print(f"Error: Could not open video {video_path}")
            return
        
        frame_count = 0
        while self.running:
            ret, frame = cap.read()
            if not ret:
                # Restart video if it ends
                cap.set(cv2.CAP_PROP_POS_FRAMES, 0)
                continue
            
            # Process every 10th frame for performance
            if frame_count % 10 == 0:
                # Resize frame for faster processing
                small_frame = cv2.resize(frame, (640, 480))
                
                # Detect people
                person_count = self.detect_people(small_frame, location)
                
                # Update crowd data
                level = self.calculate_crowd_level(person_count)
                wait_time = self.calculate_wait_time(person_count, level)
                
                self.crowd_data[location] = {
                    'count': person_count,
                    'level': level,
                    'wait_time': int(wait_time),
                    'last_updated': datetime.now().isoformat()
                }
                
                print(f"{location}: {person_count} people, {level} level, {wait_time:.1f} min wait")
            
            frame_count += 1
            time.sleep(0.1)  # Small delay to prevent excessive CPU usage
        
        cap.release()

    def start_detection(self):
        """Start crowd detection for all video sources"""
        self.running = True
        
        for location, video_path in self.video_sources.items():
            # Check if video file exists
            if os.path.exists(video_path):
                thread = threading.Thread(
                    target=self.process_video, 
                    args=(location, video_path)
                )
                thread.daemon = True
                thread.start()
                self.threads.append(thread)
                print(f"Started detection for {location}: {video_path}")
            else:
                print(f"Video file not found: {video_path}")
                # Set default data for missing videos
                self.crowd_data[location] = {
                    'count': 0,
                    'level': 'low',
                    'wait_time': 0,
                    'last_updated': datetime.now().isoformat()
                }

    def stop_detection(self):
        """Stop crowd detection"""
        self.running = False
        for thread in self.threads:
            thread.join()

    def generate_heatmap(self, frame, detections, location):
        """Generate heatmap overlay for crowd density"""
        try:
            # Create a copy of the frame
            heatmap_frame = frame.copy()
            height, width = heatmap_frame.shape[:2]
            
            # Create density map
            density_map = np.zeros((height, width), dtype=np.float32)
            
            # Add density points for each detection
            for detection in detections:
                if len(detection) >= 4:  # x1, y1, x2, y2
                    x1, y1, x2, y2 = detection[:4]
                    center_x = int((x1 + x2) / 2)
                    center_y = int((y1 + y2) / 2)
                    
                    # Create Gaussian kernel for each person
                    kernel_size = 50
                    sigma = 15
                    
                    # Create Gaussian kernel
                    y, x = np.ogrid[-kernel_size//2:kernel_size//2, -kernel_size//2:kernel_size//2]
                    kernel = np.exp(-(x*x + y*y) / (2 * sigma * sigma))
                    
                    # Place kernel on density map
                    y_start = max(0, center_y - kernel_size//2)
                    y_end = min(height, center_y + kernel_size//2)
                    x_start = max(0, center_x - kernel_size//2)
                    x_end = min(width, center_x + kernel_size//2)
                    
                    kernel_y_start = max(0, kernel_size//2 - center_y)
                    kernel_y_end = kernel_y_start + (y_end - y_start)
                    kernel_x_start = max(0, kernel_size//2 - center_x)
                    kernel_x_end = kernel_x_start + (x_end - x_start)
                    
                    if y_end > y_start and x_end > x_start:
                        density_map[y_start:y_end, x_start:x_end] += kernel[
                            kernel_y_start:kernel_y_end, 
                            kernel_x_start:kernel_x_end
                        ]
            
            # Normalize density map
            if density_map.max() > 0:
                density_map = density_map / density_map.max()
            
            # Apply color map
            heatmap_colored = cv2.applyColorMap(
                (density_map * 255).astype(np.uint8), 
                cv2.COLORMAP_JET
            )
            
            # Blend with original frame
            alpha = 0.6
            heatmap_overlay = cv2.addWeighted(heatmap_frame, 1-alpha, heatmap_colored, alpha, 0)
            
            # Add location label
            cv2.putText(heatmap_overlay, f"{location.upper()}", (10, 30), 
                       cv2.FONT_HERSHEY_SIMPLEX, 1, (255, 255, 255), 2)
            
            return heatmap_overlay
            
        except Exception as e:
            print(f"Error generating heatmap for {location}: {e}")
            return frame

    def get_heatmap_image(self, location):
        """Get heatmap image for a specific location"""
        try:
            # Get the video source for this location
            video_path = self.video_sources.get(location)
            if not video_path or not os.path.exists(video_path):
                return None
            
            cap = cv2.VideoCapture(video_path)
            if not cap.isOpened():
                return None
            
            ret, frame = cap.read()
            if not ret:
                cap.release()
                return None
            
            # Resize frame for processing
            frame = cv2.resize(frame, (640, 480))
            
            # Run detection
            results = self.model(frame, verbose=False)
            detections = []
            
            for result in results:
                if result.boxes is not None:
                    for box in result.boxes:
                        if int(box.cls[0]) == 0:  # Person class
                            x1, y1, x2, y2 = box.xyxy[0].cpu().numpy()
                            detections.append([x1, y1, x2, y2])
            
            # Generate heatmap
            heatmap = self.generate_heatmap(frame, detections, location)
            
            # Convert to base64
            _, buffer = cv2.imencode('.jpg', heatmap)
            img_base64 = base64.b64encode(buffer).decode('utf-8')
            
            cap.release()
            return img_base64
            
        except Exception as e:
            print(f"Error getting heatmap for {location}: {e}")
            return None

    def get_crowd_data(self):
        """Get current crowd data"""
        # Calculate overall crowd level
        total_count = sum(data['count'] for data in self.crowd_data.values())
        overall_level = self.calculate_crowd_level(total_count)
        
        return {
            'main_gate': self.crowd_data['main_gate'],
            'rear_gate': self.crowd_data['rear_gate'],
            'hall': self.crowd_data['hall'],
            'entrance': self.crowd_data['entrance'],
            'overall': overall_level,
            'last_updated': datetime.now().isoformat()
        }

# Global detector instance
detector = CrowdDetector()

if __name__ == "__main__":
    # Test the detector
    detector.start_detection()
    
    try:
        while True:
            data = detector.get_crowd_data()
            print(f"\nCurrent crowd status: {json.dumps(data, indent=2)}")
            time.sleep(5)
    except KeyboardInterrupt:
        print("\nStopping detection...")
        detector.stop_detection()
