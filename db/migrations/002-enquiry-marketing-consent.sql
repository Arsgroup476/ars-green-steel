-- Apply once before deploying the new form handlers. Old rows stay NULL.
-- created_at and form_type identify when and where the choice was recorded.
ALTER TABLE enquiry_submissions
    ADD COLUMN marketing_consent BOOLEAN NULL,
    ADD COLUMN consent_notice VARCHAR(255) NULL,
    ADD COLUMN source_page VARCHAR(255) NULL;
