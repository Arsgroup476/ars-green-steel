import { createEnquiryHandler } from "@/lib/enquiry-handler";
import { appendSteelTestingEnquiryToGoogleSheets, validateSteelTestingEnquiry } from "@/lib/steel-testing-enquiries";

export const runtime = "nodejs";

export const POST = createEnquiryHandler({
  formType: "steel_testing_enquiry",
  validate: validateSteelTestingEnquiry,
  salesforceFields: (enquiry) => ({
    Full_Name__c: enquiry.fullName,
    Phone__c: enquiry.phone,
    Project_Type__c: enquiry.projectType,
    Area__c: enquiry.area,
    City__c: enquiry.city,
    State__c: enquiry.state,
    Description__c: enquiry.description,
    Type__c: "Steel Testing Enquiry",
  }),
  appendToSheets: appendSteelTestingEnquiryToGoogleSheets,
  messages: { success: "Thank you. Your steel testing enquiry has been sent to the ARS team." },
});
