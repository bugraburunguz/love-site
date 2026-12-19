-- When a user agreed to the privacy policy, and to which version of it (PrivacyPolicy.VERSION). Accounts created
-- before this migration (and the seeded users) have no record: both stay NULL rather than a made-up date.
ALTER TABLE app_user
    ADD COLUMN privacy_accepted_at timestamptz,
    ADD COLUMN privacy_version text;
