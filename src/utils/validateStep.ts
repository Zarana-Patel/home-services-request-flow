import type { Errors, FormData } from "../types/form";

export function validateStep(step: number, data: FormData): Errors {
  const errors: Errors = {};

  if (step === 1) {
    if (!data.serviceCategory) errors.serviceCategory = "Select a service category.";
    if (!data.contactPreference) errors.contactPreference = "Select a contact preference.";
  }

  if (step === 2) {
    if (!data.firstName.trim()) errors.firstName = "First name is required.";
    if (!data.lastName.trim()) errors.lastName = "Last name is required.";

    if (!data.email.trim()) {
      errors.email = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(data.email)) {
      errors.email = "Enter a valid email address.";
    }

    const digitsOnly = data.phoneNumber.replace(/\D/g, "");
    if (!digitsOnly) {
      errors.phoneNumber = "Phone number is required.";
    } else if (digitsOnly.length !== 10) {
      errors.phoneNumber = "Enter a 10-digit phone number.";
    }

    if (!/^\d{5}$/.test(data.zipCode)) {
      errors.zipCode = "Enter a valid 5-digit ZIP code.";
    }
  }

  if (step === 3) {
    if (!data.workType) errors.workType = "Select a work type.";
    if (!data.systemAge) errors.systemAge = "Select a system age range.";
    if (!data.isSystemWorking) errors.isSystemWorking = "Choose an option.";

    if (!data.issueDescription.trim()) {
      errors.issueDescription = "Describe the issue.";
    } else if (data.issueDescription.trim().length < 10) {
      errors.issueDescription = "Please enter at least 10 characters.";
    }
  }

  return errors;
}