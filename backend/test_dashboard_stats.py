from app import app
from models import db, Token
from datetime import datetime, timedelta

with app.app_context():
    try:
        # Get the start of today (midnight) in UTC
        today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
        
        # Test the NEW daily dashboard stats logic
        tokens_booked_today = Token.query.filter(
            Token.created_at >= today_start
        ).count()
        
        # Get total for reference
        total_tokens_all_time = Token.query.count()
        
        # Get yesterday's count for comparison
        yesterday_start = today_start - timedelta(days=1)
        yesterday_tokens = Token.query.filter(
            Token.created_at >= yesterday_start,
            Token.created_at < today_start
        ).count()
        
        print(f"Daily Dashboard Stats Test")
        print(f"=" * 50)
        print(f"Today's Date: {today_start.date().isoformat()}")
        print(f"\n📊 Token Counts:")
        print(f"  - Tokens Booked TODAY: {tokens_booked_today} (resets at midnight)")
        print(f"  - Tokens Booked Yesterday: {yesterday_tokens}")
        print(f"  - Total Tokens All-Time: {total_tokens_all_time} (historical)")
        print(f"\n✅ The value {tokens_booked_today} will be returned by /api/dashboard-stats")
        print(f"   and displayed in the Authority Dashboard 'Tokens Booked' card.")
        print(f"\n📅 This count will automatically reset to 0 at midnight each day.")
        print(f"   Previous days' data remains in the database for records.")
        print(f"\n🔄 The frontend polls this endpoint every 4 seconds for real-time updates.")
        
        # Show last few tokens to verify dates
        recent_tokens = Token.query.order_by(Token.created_at.desc()).limit(3).all()
        if recent_tokens:
            print(f"\n📝 Recent Token Details:")
            for token in recent_tokens:
                print(f"  - ID: {token.id}, Created: {token.created_at}, Status: {token.status}")
    except Exception as e:
        print(f"Error: {e}")
