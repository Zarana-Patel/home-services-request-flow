export type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  zipCode: string;
  serviceCategory: string;
  workType: string;
  systemAge: string;
  issueDescription: string;
  contactPreference: string;
  isSystemWorking: string;
};

export type Errors = Partial<Record<keyof FormData, string>>;

export const initialForm: FormData = {
  firstName: "",
  lastName: "",
  email: "",
  phoneNumber: "",
  zipCode: "",
  serviceCategory: "",
  workType: "",
  systemAge: "",
  issueDescription: "",
  contactPreference: "",
  isSystemWorking: "",
};

export const serviceOptions = [
  "HVAC Repair",
  "HVAC Install",
  "Appliance Repair",
  "Plumbing Help",
  "Electrical Help",
];

export const ageOptions = ["0-5 years", "6-10 years", "11-15 years", "15+ years"];
export const contactOptions = ["Phone", "Email", "Text"];
export const workTypeOptions = ["Repair", "Install", "Consultation"];