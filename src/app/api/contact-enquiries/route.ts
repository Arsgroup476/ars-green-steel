import { createEnquiryHandler } from "@/lib/enquiry-handler";
import { appendContactEnquiryToGoogleSheets, validateContactEnquiry } from "@/lib/contact-enquiries";

export const runtime = "nodejs";

export const POST = createEnquiryHandler({
  formType: "contact_enquiry",
  validate: validateContactEnquiry,
  salesforceFields: (enquiry) => ({
    Full_Name__c: enquiry.fullName,
    Phone__c: enquiry.phone,
    Email__c: enquiry.email,
    Enquiry_Type__c: enquiry.enquiryType,
    City__c: enquiry.city,
    Requirement__c: enquiry.requirement,
    Type__c: "Contact ARS Enquiry",
  }),
  appendToSheets: appendContactEnquiryToGoogleSheets,
  messages: {
    success: "Thank you. Your enquiry has been sent to the ARS team.",
    configuration: "Enquiry service is being configured. Please call the ARS sales team or try again later.",
    failure: "We could not send your enquiry. Please try again or call the ARS sales team.",
  },
});
