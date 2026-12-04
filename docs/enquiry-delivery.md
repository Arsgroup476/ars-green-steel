# Sales enquiry delivery

Product, quote, contact, distributor, price and steel testing enquiries share one MySQL submission ledger. The handlers preserve the existing Salesforce field mapping, Google Sheets tabs and columns, and the automatic Asia/Kolkata submission date and time. Careers has its own Sheets and Drive delivery flow.

The database claims each submission ID before the provider calls. A matching retry resumes at the first unfinished step. A completed repetition returns the existing thank-you flow without another provider write or browser conversion. A new submission with a new ID starts its own delivery. Salesforce and Sheets must complete before the endpoint confirms success. Meta CAPI runs once after both writes and a Meta failure still allows confirmation.

## Database setup

1. Apply [the schema](../db/migrations/001-enquiry-submissions.sql) to an isolated staging database to test. The dedicated `u752728399_ars_enquiries` database on Hostinger is reserved for the production rollout after approval.
2. Set the server-only `ENQUIRY_MYSQL_URL` to `mysql://USER:PASSWORD@127.0.0.1:3306/DATABASE` on Hostinger. URL-encode the username and password. Keep credentials in the hosting environment. Use `?ssl=true` for an isolated remote staging database with a trusted TLS certificate.
3. Run the migration as the database owner. The runtime user needs select, insert and update access to `enquiry_submissions`.

Configure the same database URL on each replica of the release. If the configured database is unavailable, the handler returns an error before attempting a new delivery. An environment with an empty URL continues using the original in-process duplicate check during rollout.

## Failed or unconfirmed writes

Provider authentication and explicit request rejections allow a retry with the same submission ID. A timeout or other uncertain outcome holds the affected step for review, since the remote write may have completed. A server interrupted while a provider write is in progress leaves the step claimed. The retained payload and submission ID let ARS investigate those cases without creating another record. Confirmed Salesforce IDs remain saved while a Google Sheets retry is pending.

Use this read-only query to find submissions that need review. Open the payload for the specific reference only when it is needed to reconcile the write.

```sql
SELECT submission_id, form_type, phase, salesforce_record_id, error_code, updated_at
FROM enquiry_submissions
WHERE phase IN ('salesforce_review', 'sheets_review')
   OR (
       phase IN ('salesforce_sending', 'sheets_sending')
       AND updated_at < CURRENT_TIMESTAMP - INTERVAL 90 SECOND
   )
ORDER BY updated_at;
```

The ledger clears the contact payload when Salesforce and Sheets are confirmed. Submission IDs, hashes and delivery outcomes remain available for duplicate detection. Meta delivery status `attempting` means the tracking attempt was recorded and its final outcome is unknown.

## Staging verification, 4 December 2026

- Tested the production build against isolated MariaDB 10.11 with simulated Salesforce, Sheets and Meta responses. All six routes produced one write to each configured destination for a new enquiry, and completed replays skipped the downstream calls.
- Ten concurrent requests shared one delivery. Reusing an ID with different details or another form returned a conflict. Invalid and honeypot requests did not create a submission. A fresh ID with the same details started a new enquiry.
- Confirmed that an explicit Sheets rejection resumes at Sheets with the original submission time, a definite Salesforce rejection can be retried, and the SM+ picklist fallback keeps the product detail. Uncertain Salesforce and Sheets writes stayed on hold. An application restart preserved completed and in-flight submissions.
- Replayed a product enquiry in the browser after losing its original response. The retry reached Thank You with one Salesforce record, one Sheets row and one Meta event. The form fit at 1440, 820 and 390 px.
- A database outage returned HTTP 503 before contacting any provider. A Meta error still allowed a confirmed enquiry. TypeScript, targeted lint, the route and asset check, and the production build passed.
- The Vercel preview uses `npm ci` with `package-lock.json`, which includes the MySQL driver.
