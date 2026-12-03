# Mood Deck backend readiness

The current build remains a local-first frontend. Supabase is **not connected yet**: there are no project URL/anon key, authentication flow, storage buckets, Edge Functions, or deployed RLS policies in this ZIP. Do not enter service-role keys in browser code.

## Included groundwork

- `backend/supabase-schema.sql` is an initial schema for profiles, private mood entries, journal entries, wellbeing logs, saved words, user preferences, optional reminders, community posts and comments.
- Row Level Security is enabled. Mood, journal, wellbeing, saved-word, preference and reminder rows are owner-only in the initial policy set.
- Community post visibility is separated from private wellbeing data. No wellbeing or journal data is exposed to Community.
- The browser prototype currently stores data in localStorage / IndexedDB. It does not automatically migrate or sync those records to Supabase.

## Before connecting a live project

1. Create a Supabase project and keep the project URL and anon/public key in environment-specific configuration.
2. Review and run `backend/supabase-schema.sql` in the Supabase SQL editor on a test project first.
3. Configure email authentication, password reset, and account deletion flows.
4. Add Storage buckets and policies for profile images and Gallery media; do not make private Gallery objects public by default.
5. Implement and test an explicit local-data migration/backup flow before enabling cloud sync.
6. Add friendship-aware Community policies, moderation/reporting, rate limits and abuse controls before public launch. The included initial schema intentionally does not pretend to solve friend relationships or moderation.
7. Build Elo as a server-side Edge Function with provider secrets stored only in Supabase secrets. Do not put AI API keys in HTML or JavaScript delivered to browsers.
8. Test RLS with two separate user accounts, including attempts to read or modify each other's private mood, journal and wellbeing data.

## Current limitations to resolve before production

- Local profile and Community data are still device/browser scoped.
- Reading preferences and the new wellbeing logs are local only.
- The new daily verse list is a small KJV rotation, not the complete 66-book Bible integration. The existing Bible reader remains separate.
- Reminders are not scheduled yet; reliable background reminders require permission handling and a service-worker/push or native notification strategy.
- Elo remains the existing scripted offline prototype. The AI backend is not enabled.
- The current UI is a foundation update, not a completed redesign of every screen.

This file is a technical starting point, not a claim that backend security has been deployed or independently audited.
