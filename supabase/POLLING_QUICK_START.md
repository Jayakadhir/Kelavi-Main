# Polling Feature - Quick Start Guide

## 📋 What's New
A complete polling system has been added to your Kealvi Q&A platform. Users can now create and vote on polls with real-time vote tracking and percentages.

## 📁 Files Created

### Database
- **`supabase/polling_feature.sql`** - Complete schema with tables, indexes, and functions

### Backend API
- **`app/api/polls/route.ts`** - GET all polls, POST create poll
- **`app/api/polls/vote/route.ts`** - POST vote on poll

### Frontend
- **`app/polls-list.tsx`** - React component for displaying polls
- **`lib/polls.ts`** - Helper functions for poll operations

### Documentation
- **`supabase/POLLING_FEATURE.md`** - Complete technical documentation

## 🚀 Setup in 3 Steps

### Step 1: Create Database Schema
1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Select your project
3. Go to SQL Editor
4. Click "New Query"
5. Copy the entire content from `supabase/polling_feature.sql`
6. Paste and run

### Step 2: Add Component to Page
In your page component, import and use the PollsList:
```tsx
import PollsList from '@/app/polls-list';

export default function Page() {
  return (
    <main>
      <PollsList />
    </main>
  );
}
```

### Step 3: Test
1. Refresh your app
2. You should see a "Polls" section
3. Click on a poll to expand it
4. Vote on options to test

## 📊 Features

✅ **Create Polls** - Add new polls with multiple options
✅ **Vote** - Users can vote on poll options (one vote per user per poll)
✅ **Real-time Results** - Vote counts and percentages update instantly
✅ **Duplicate Vote Prevention** - Built-in database constraint prevents multiple votes
✅ **Error Handling** - Friendly error messages for all failures
✅ **Responsive Design** - Works on all screen sizes
✅ **Progress Bars** - Visual representation of vote distribution

## 💻 API Usage

### Get All Polls
```bash
curl http://localhost:3000/api/polls
```

### Get Single Poll with Results
```bash
curl http://localhost:3000/api/polls?id=<poll-id>
```

### Create Poll
```bash
curl -X POST http://localhost:3000/api/polls \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Your question?",
    "options": ["Option 1", "Option 2"],
    "description": "Optional",
    "createdBy": "Your Name"
  }'
```

### Vote on Poll
```bash
curl -X POST http://localhost:3000/api/polls/vote \
  -H "Content-Type: application/json" \
  -d '{
    "pollId": "<poll-uuid>",
    "optionId": "<option-uuid>",
    "voterId": "<voter-id>"
  }'
```

## 📝 Database Schema Overview

**polls** - Stores poll metadata (title, description, creator)
**poll_options** - Stores individual choices for each poll
**poll_votes** - Stores votes (one row per vote, with unique constraint)

See `supabase/POLLING_FEATURE.md` for complete schema details.

## 🐛 Troubleshooting

**Polls not loading?**
- Check that `supabase/polling_feature.sql` was run successfully
- Verify your Supabase URL and service role key in `.env.local`

**Vote not working?**
- Ensure localStorage is enabled in your browser
- Check browser console for specific error messages
- Try voting again - the database has duplicate vote prevention

**Performance issues with many polls?**
- Consider adding pagination (API supports it)
- Add caching to the polls endpoint
- Consider using Redis for vote counts

## 🎨 Customization

To customize colors/styling, edit the Tailwind CSS classes in:
- `app/polls-list.tsx` - UI component styling

To change poll limit or add features, edit:
- `lib/polls.ts` - Core polling functions
- `supabase/polling_feature.sql` - Database logic

## 📚 For More Details
See `supabase/POLLING_FEATURE.md` for complete technical documentation including:
- Complete schema documentation
- All database functions
- Sample SQL queries
- Performance considerations
- Security notes
