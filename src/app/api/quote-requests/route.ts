import { createEnquiryHandler } from "@/lib/enquiry-handler";
import { appendQuoteRequestToGoogleSheets, validateQuoteRequest } from "@/lib/quote-requests";

export const runtime = "nodejs";

export const POST = createEnquiryHandler({
  formType: "quote_request",
  validate(body) {
    const result = validateQuoteRequest(body);
    return result.ok ? { ...result, enquiry: result.quoteRequest } : result;
  },
  salesforceFields: (enquiry) => ({
    Full_Name__c: enquiry.fullName,
    Phone__c: enquiry.phone,
    Email__c: enquiry.email,
    State__c: enquiry.state,
    City__c: enquiry.city,
    Project_Type__c: enquiry.projectType,
    Product_Type__c: enquiry.productType,
    Requirement__c: enquiry.requirement,
    Type__c: "Request a Quote",
  }),
  appendToSheets: appendQuoteRequestToGoogleSheets,
  messages: {
    success: "Thank you. Your quote request has been sent to the ARS sales team.",
    tooLarge: "The quote request is too large.",
    honeypot: "Your quote request has been received.",
    processing: "This quote request is already being processed.",
    configuration: "Quote request service is being configured. Please call ARS sales or try again later.",
    failure: "We could not send your quote request. Please try again or call ARS sales.",
  },
});
