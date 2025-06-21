export type EducationEntry = {
  degree: string;
  university: string;
  passingYear: number;
  result: string;
  certificate: string;
};

export type ProfessionalEntry = {
  company: string;
  position: string;
  duration: string;
};

export type FormData = {
  fullName: string;
  profile: string;
  fatherName: string;
  motherName: string;
  dateOfBirth: string;
  nationality: string;
  address: string;
  mobile: number;
  email: string;
  bloodGroup: string;
  gender: string;
  nidPassport: number;
  emergencyContact: number;
  educationEntries: EducationEntry[];
  professionalEntries: ProfessionalEntry[];
  membershipType: string;
  membershipNumber?: string;
  signatureUrl?: string;
  paymentMethod: string;
  transactionId: string;
};
