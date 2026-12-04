import { createEnquiryHandler } from "@/lib/enquiry-handler";
import { appendProductEnquiryToGoogleSheets, validateProductEnquiry } from "@/lib/product-enquiries";

export const runtime = "nodejs";

export const POST = createEnquiryHandler({
  formType: "product_enquiry",
  validate: validateProductEnquiry,
  salesforceFields: (enquiry) => ({
    Full_Name__c: enquiry.fullName,
    Phone__c: enquiry.phone,
    Email__c: enquiry.email,
    State__c: enquiry.state,
    City__c: enquiry.city,
    Requirement__c: enquiry.requirement,
    Product_Type__c: enquiry.product,
    Type__c: "Product Enquiry",
  }),
  appendToSheets: appendProductEnquiryToGoogleSheets,
  messages: { success: "Thank you. Your enquiry has been sent to the ARS sales team." },
});
