import { createEnquiryHandler } from "@/lib/enquiry-handler";
import { appendPriceEnquiryToGoogleSheets, priceEnquiryRequirement, validatePriceEnquiry } from "@/lib/price-enquiries";

export const runtime = "nodejs";

export const POST = createEnquiryHandler({
  formType: "price_enquiry",
  validate: validatePriceEnquiry,
  salesforceFields: (enquiry) => ({
    Full_Name__c: enquiry.fullName,
    Phone__c: enquiry.phone,
    State__c: enquiry.region,
    City__c: enquiry.city,
    Product_Type__c: enquiry.product,
    Requirement__c: priceEnquiryRequirement(enquiry),
    Type__c: "Request a Quote",
  }),
  appendToSheets: appendPriceEnquiryToGoogleSheets,
  messages: {
    success: "Thank you. ARS will contact you to confirm the price.",
    tooLarge: "The price enquiry is too large.",
  },
});
