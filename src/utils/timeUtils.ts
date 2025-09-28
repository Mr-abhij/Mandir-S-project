/**
 * Time formatting utilities for MandirSarthi
 * Provides consistent 24-hour + AM/PM formatting across the app
 */

/**
 * Format time to 24-hour format with AM/PM display
 * Example: "14:30 (2:30 PM)"
 */
export const formatTime24WithAMPM = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  if (isNaN(dateObj.getTime())) {
    return 'Invalid time';
  }
  
  const hours24 = dateObj.getHours().toString().padStart(2, '0');
  const minutes = dateObj.getMinutes().toString().padStart(2, '0');
  const hours12 = dateObj.getHours() % 12 || 12;
  const ampm = dateObj.getHours() >= 12 ? 'PM' : 'AM';
  
  return `${hours24}:${minutes} (${hours12}:${minutes} ${ampm})`;
};

/**
 * Format date and time with 24-hour + AM/PM
 * Example: "Sep 28, 2024 at 14:30 (2:30 PM)"
 */
export const formatDateTime24WithAMPM = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  if (isNaN(dateObj.getTime())) {
    return 'Invalid date/time';
  }
  
  const dateStr = dateObj.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
  
  const timeStr = formatTime24WithAMPM(dateObj);
  
  return `${dateStr} at ${timeStr}`;
};

/**
 * Format time for slot selection (24-hour format)
 * Example: "14:30"
 */
export const formatTimeForSlot = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  if (isNaN(dateObj.getTime())) {
    return '';
  }
  
  const hours = dateObj.getHours().toString().padStart(2, '0');
  const minutes = dateObj.getMinutes().toString().padStart(2, '0');
  
  return `${hours}:${minutes}`;
};

/**
 * Format time for display with AM/PM only
 * Example: "2:30 PM"
 */
export const formatTimeAMPM = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  if (isNaN(dateObj.getTime())) {
    return 'Invalid time';
  }
  
  return dateObj.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
};

/**
 * Format duration in minutes to readable format
 * Example: "2 hours 30 minutes" or "45 minutes"
 */
export const formatDuration = (minutes: number): string => {
  if (minutes < 60) {
    return `${minutes} minute${minutes !== 1 ? 's' : ''}`;
  }
  
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  
  if (remainingMinutes === 0) {
    return `${hours} hour${hours !== 1 ? 's' : ''}`;
  }
  
  return `${hours} hour${hours !== 1 ? 's' : ''} ${remainingMinutes} minute${remainingMinutes !== 1 ? 's' : ''}`;
};

/**
 * Get current time in 24-hour format with AM/PM
 */
export const getCurrentTime24WithAMPM = (): string => {
  return formatTime24WithAMPM(new Date());
};

/**
 * Parse time string and return formatted version
 * Handles various input formats
 */
export const parseAndFormatTime = (timeStr: string): string => {
  try {
    // Try parsing as ISO string first
    let date = new Date(timeStr);
    
    // If that fails, try parsing as time only
    if (isNaN(date.getTime())) {
      const today = new Date();
      const [hours, minutes] = timeStr.split(':').map(Number);
      date = new Date(today.getFullYear(), today.getMonth(), today.getDate(), hours, minutes);
    }
    
    return formatTime24WithAMPM(date);
  } catch (error) {
    return timeStr; // Return original if parsing fails
  }
};

/**
 * Generate time slots for booking (24-hour format)
 */
export const generateTimeSlots = (startHour: number = 6, endHour: number = 22, intervalMinutes: number = 30): string[] => {
  const slots: string[] = [];
  
  for (let hour = startHour; hour < endHour; hour++) {
    for (let minute = 0; minute < 60; minute += intervalMinutes) {
      const timeStr = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      slots.push(timeStr);
    }
  }
  
  return slots;
};

/**
 * Check if a time is in the past
 */
export const isTimeInPast = (timeStr: string): boolean => {
  try {
    const time = new Date(timeStr);
    return time < new Date();
  } catch {
    return false;
  }
};
