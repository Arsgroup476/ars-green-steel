CREATE TABLE IF NOT EXISTS enquiry_submissions (
    submission_id VARCHAR(80) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
    form_type VARCHAR(32) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
    payload_hash CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
    payload_json JSON NULL,
    phase ENUM(
        'salesforce_pending', 'salesforce_sending', 'salesforce_review',
        'sheets_pending', 'sheets_sending', 'sheets_review', 'tracking_pending', 'completed'
    ) NOT NULL DEFAULT 'salesforce_pending',
    salesforce_record_id VARCHAR(40) CHARACTER SET ascii COLLATE ascii_bin NULL,
    meta_status ENUM('pending', 'attempting', 'sent', 'skipped', 'unconfirmed') NOT NULL DEFAULT 'pending',
    error_code VARCHAR(120) CHARACTER SET ascii COLLATE ascii_bin NULL,
    created_at TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    updated_at TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    PRIMARY KEY (submission_id),
    INDEX enquiry_phase_updated (phase, updated_at)
) ENGINE=InnoDB DEFAULT CHARACTER SET=utf8mb4;
