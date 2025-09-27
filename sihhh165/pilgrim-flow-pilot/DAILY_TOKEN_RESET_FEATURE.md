# Daily Token Reset Feature Documentation

## Overview
The "Tokens Booked" count in the Authority Dashboard now resets to 0 at the start of each new day (midnight) while preserving all historical data in the database.

## Changes Implemented

### 1. Backend Changes

#### `backend/routes/dashboard_routes.py`
- **Modified endpoint:** `/api/dashboard-stats`
- **Previous behavior:** Returned cumulative count of all tokens ever booked
- **New behavior:** Returns only today's token count (tokens created from midnight today)
- **Additional data:** Also returns `total_all_time` for historical reference and `date` for clarity

**Key changes:**
```python
# Get the start of today (midnight) in UTC
today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)

# Get today's token count only
tokens_booked_today = Token.query.filter(
    Token.created_at >= today_start
).count()
```

#### `backend/models.py`
- **Added database index** to `Token.created_at` column for efficient date-based filtering
- This ensures queries filtering by date remain fast even with large amounts of data

### 2. Frontend Changes
- **No changes required!** The frontend already uses the `tokens_booked` field from the API
- The Dashboard component (`src/components/authority/Dashboard.tsx`) automatically displays the correct daily count
- The frontend polls the endpoint every 4 seconds for real-time updates

## How It Works

1. **Daily Reset:** At midnight (00:00 UTC), the count automatically resets to 0
2. **Data Preservation:** All previous tokens remain in the database with their original timestamps
3. **Real-time Updates:** The dashboard shows live count that increments as new tokens are booked today
4. **Historical Access:** The API also provides `total_all_time` for tracking historical totals

## API Response Example

```json
{
  "tokens_booked": 5,           // Today's count (displayed in dashboard)
  "total_all_time": 51,          // Historical total (for reference)
  "date": "2025-09-21",          // Current date
  "timestamp": "2025-09-21T14:50:47.631421"
}
```

## Testing

Run the test script to verify the daily counting logic:
```bash
cd backend
python test_dashboard_stats.py
```

This will show:
- Today's token count
- Yesterday's token count
- Total all-time count
- Recent token details with timestamps

## Benefits

1. **Clear Daily Metrics:** Temple authorities can see exactly how many tokens were booked today
2. **Historical Data Intact:** All previous booking data is preserved for reporting and analysis
3. **Automatic Reset:** No manual intervention needed - the count resets automatically at midnight
4. **Performance Optimized:** Database index on `created_at` ensures fast queries
5. **Real-time Updates:** Dashboard updates every 4 seconds to show live bookings

## Migration Note

If you have an existing database, run the migration to add the index:
```bash
cd backend/migrations
python add_created_at_index.py
```

## Future Enhancements (Optional)

- Add a "Previous Days" view to see historical daily counts
- Add timezone configuration (currently uses UTC)
- Add weekly/monthly summary statistics
- Export daily reports for record keeping