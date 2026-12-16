# Sales enquiry delivery

## Optional marketing consent, 16 December 2026

The [Vercel preview](https://ars-green-steel-6w0469chw-baburaos-projects-1c568830.vercel.app/request-quote) is for layout and validation review. ARS approved the production release. Migration 002 ran on the dedicated Hostinger database before deployment. All 87 previous records retained NULL in the new fields. Each of the four worksheets has a verified Marketing Consent header after Lead Feedback.

The product, quote, price, contact, distributor and steel testing forms send an explicit boolean. Omitted choices from older clients cannot opt anyone in. The existing enquiry notice still applies and the new checkbox starts unchecked. A choice belongs to one enquiry. Do not treat a blank historical row as permission to market or use a new submission to override a prior withdrawal. Review the proposed Privacy Policy wording and the process for handling withdrawals with ARS before campaigns begin.

The browser and server validate ten-digit Indian mobiles, including numbers starting with 91. Salesforce `Phone__c` and the Sheets phone column receive ten digits. The Salesforce field list is unchanged. Marketing consent stays in the website database and the sales worksheets. The Meta server event hashes the country code and ten local digits together. Browser events contain neither the choice nor the number.

### Release checklist

1. Apply [migration 002](../db/migrations/002-enquiry-marketing-consent.sql) once to the existing dedicated database **before deploying the new handlers**. A fresh test database needs [001](../db/migrations/001-enquiry-submissions.sql) first. Verify the three new columns are nullable and existing records remain unchanged. A missing column will prevent new submissions.
2. Confirm the four worksheet headers still match the table below. Add `Marketing Consent` to the empty header cell after `Lead Feedback`. Keep all existing columns, rows, date and time fields in place. Do not backfill old leads.
3. Confirm Salesforce accepts ten local digits in its existing field. Only send consent to a CRM campaign after a verified field mapping and withdrawal procedure are available. Do not infer consent from the creation of a Salesforce record.
4. Follow the [deployment procedure](../DEPLOYMENT.md) on approval. Verify the real provider receipts and browser tracking with authorised QA contacts. If the form code is rolled back, leave the nullable columns and recorded choices in place.

| Worksheet | Existing Lead Feedback | New Marketing Consent |
|---|---|---|
| Product Enquiries | M | N |
| Quote Requests (quote, price, testing) | N | O |
| Contact Enquiries | L | M |
| Distributor Enquiries | O | P |

After delivery the website clears the contact payload. The receipt keeps `marketing_consent`, the exact `consent_notice`, `source_page`, the original creation time, form type and Salesforce record ID. A retry with a different preference is rejected. Previously queued submissions keep an unknown choice and an empty marketing cell.

### Staging checks on 16 December

- Run `node --test scripts/check-enquiry-contact.mjs scripts/check-analytics.mjs` for offline checks. The build, TypeScript, route checks and 13 tests passed. Lint found 14 existing warnings and no errors.
- Verified all six Vercel forms at 390, 820 and 1440 pixels, including keyboard operation and phone formatting. Confirmed four additional shared product and city placements. Tested the deployed endpoints with invalid requests and a populated honeypot so valid test inputs stopped before delivery.
- For the 12 checked and unchecked browser submissions, directed requests to a local build of the same source with isolated MariaDB 10.11 and simulated Salesforce, Sheets and Meta responses. Verified the thank-you redirects, ten-digit values, dated rows, saved preferences, matching Meta event IDs and phone hashes, and single GA4, GTM and Pixel event dispatches. Third-party browser requests were blocked. Also checked failed writes, concurrent duplicates, changed preferences and pre-release retries. No real provider delivery, dashboard attribution or live form submission was tested.

Product, quote, contact, distributor, price and steel testing enquiries share one MySQL submission ledger. The handlers preserve the existing Salesforce field mapping, Google Sheets tabs and columns, and the automatic Asia/Kolkata submission date and time. Careers has its own Sheets and Drive delivery flow.

The database claims each submission ID before the provider calls. A matching retry resumes at the first unfinished step. A completed repetition returns the existing thank-you flow without another provider write or browser conversion. A new submission with a new ID starts its own delivery. Salesforce and Sheets must complete before the endpoint confirms success. Meta CAPI runs once after both writes and a Meta failure still allows confirmation.

## Database setup

1. Apply the SQL files in [migration order](../db/migrations/) to an isolated staging database to test. The dedicated `u752728399_ars_enquiries` database on Hostinger is reserved for the production rollout after approval.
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
