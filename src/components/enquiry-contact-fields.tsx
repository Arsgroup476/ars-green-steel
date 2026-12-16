import type { ComponentProps } from "react";
import { marketingConsentText, normalizeIndianMobile } from "@/lib/enquiry-contact";

type PhoneProps = Pick<ComponentProps<"input">, "id" | "className" | "aria-invalid" | "aria-describedby" | "onChange">;

export function EnquiryPhoneInput(props: PhoneProps) {
  return (
    <input
      {...props}
      name="phone"
      type="tel"
      inputMode="tel"
      autoComplete="tel"
      required
      placeholder="9876543210"
      onBlur={({ currentTarget }) => {
        const localNumber = normalizeIndianMobile(currentTarget.value);
        if (localNumber) currentTarget.value = localNumber;
      }}
    />
  );
}

export function MarketingConsent() {
  return (
    <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm font-normal leading-6">
      <input
        type="checkbox"
        name="marketingConsent"
        value="yes"
        autoComplete="off"
        className="focus-ring mt-0.5 size-5 shrink-0 cursor-pointer rounded accent-brand-blue"
      />
      <span>{marketingConsentText} (Optional)</span>
    </label>
  );
}
