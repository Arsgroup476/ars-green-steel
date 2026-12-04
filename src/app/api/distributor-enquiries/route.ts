import { createEnquiryHandler } from "@/lib/enquiry-handler";
import { appendDistributorEnquiryToGoogleSheets, validateDistributorEnquiry } from "@/lib/distributor-enquiries";

export const runtime = "nodejs";

export const POST = createEnquiryHandler({
  formType: "distributor_enquiry",
  validate: validateDistributorEnquiry,
  salesforceFields: (enquiry) => ({
    Full_Name__c: enquiry.fullName,
    Phone__c: enquiry.phone,
    Email__c: enquiry.email,
    State__c: enquiry.state,
    District__c: enquiry.district,
    Pincode__c: enquiry.pincode,
    Type_of_User__c: enquiry.userType,
    Enquiry_Type__c: enquiry.enquiryType,
    Enquiry_Details__c: enquiry.enquiryDetails,
    Type__c: "Steel Distributor Enquiry",
  }),
  appendToSheets: appendDistributorEnquiryToGoogleSheets,
  messages: {
    success: "Thank you. Your distributor enquiry has been sent to the ARS team.",
    tooLarge: "The distributor enquiry is too large.",
    honeypot: "Your distributor enquiry has been received.",
    processing: "This distributor enquiry is already being processed.",
    configuration: "Distributor enquiry service is being configured. Please call ARS sales or try again later.",
    failure: "We could not send your distributor enquiry. Please try again or call ARS sales.",
  },
});
