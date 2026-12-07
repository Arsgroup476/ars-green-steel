# Tracking verification for Vercel review

## What changed on 7 December 2026

The published GTM container configures Google Ads. When it loaded first, the direct GA4 lead, phone and WhatsApp events could miss their destination. The site now uses [Google's explicit event routing](https://developers.google.com/tag-platform/gtagjs/routing) to send them to the configured GA4 measurement ID.

GTM reads both the shared Google event and the variables in the data layer. Sending a second named event for the same action triggered two Ads phone conversions in a controlled browser. The dispatcher now pushes the variables first, including the existing `form_id`, then sends one named event. With direct GA4 disabled, GTM receives its own named event.

Meta's automatic detection produced a currency-format warning before any enquiry. The root layout [turns off automatic detection](https://developers.facebook.com/documentation/meta-pixel/advanced) for the configured Pixel before initialization. This also stops inferred button events and page metadata collection. Explicit PageView and Lead events remain enabled. Enquiries carry no invented value or currency. Check any reporting that relies on inferred events before approving a live release.

## Repeatable checks

Run `node --test scripts/check-analytics.mjs` for the independent switches, routing, single event and Meta event ID checks. The offline suite simulates the tag helpers. Also test the currently published container in a browser because the container rules can change independently of the repository.

1. Intercept outbound measurements and use isolated enquiry delivery. Load the public libraries with GTM first, then GA4 first in a fresh session. Verify one GA4 page view on arrival, one matching `generate_lead` after a new success and one page view on the thank-you route. Check the extra GTM events below separately.
2. Click phone and WhatsApp links without leaving the test browser. Expect one GA4 event for each click and one Ads phone conversion. Verify that customer names, phone numbers, email and free text stay out of the application events.
3. Block external scripts. Check validation, confirmation and the Pixel queue. The first PageView follows initialization. A new successful enquiry queues one Lead with the server's event ID. A route change queues the next PageView. A replay or failed submission must never send another lead.

| Form | GTM form ID | Additional GA4 event from GTM | Active Ads lead trigger | Sheets tab |
| --- | --- | --- | --- | --- |
| Price | `price_enquiry` | — | No | Quote Requests |
| Product | `product_lead_capture` | — | No | Product Enquiries |
| Quote | `quote_request` | `project_enquiry` | Yes | Quote Requests |
| Contact | `contact_enquiry` | `form_submission` | No | Contact Enquiries |
| Distributor | `distributor_enquiry` | `distributor_enquiry` | Yes | Distributor Enquiries |
| Steel testing | `steel_testing_enquiry` | — | Yes | Quote Requests |

## Local results

Both loading orders passed for all six forms using the public Google scripts and intercepted requests. Disabling automatic detection cleared the Meta warning on an isolated copy of the price page using the ARS hostname. The site queued the same event ID for the browser and simulated server Lead.

The six unmodified API handlers ran with the existing schema on disposable MariaDB and simulated Salesforce, Sheets and Meta endpoints. The checks covered one delivery per submission, concurrent retries, recovery after restart, the original automatic timestamp and ambiguous provider failures. The price page matched the approved copy, links, tables, metadata and structured data at review. Layout and keyboard checks covered 320, 390, 820 and 1440 px.

These tests establish browser dispatch and the application's handling of provider responses. Confirmation in the live provider dashboards requires a separately approved end-to-end test with a normal browser. No production data or provider account settings were changed.
