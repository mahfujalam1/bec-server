import { Schema, model } from "mongoose";
import { FormData } from "./membership.interface";

const educationSchema = new Schema({
  degree: String,
  university: String,
  passingYear: Number,
  result: String,
  certificate: String,
});

const professionalSchema = new Schema({
  company: String,
  position: String,
  duration: String,
});

const formSchema = new Schema<FormData>(
  {
    fullName: String,
    profile: String,
    fatherName: String,
    motherName: String,
    dateOfBirth: String,
    nationality: String,
    address: String,
    mobile: Number,
    email: String,
    bloodGroup: String,
    gender: String,
    nidPassport: Number,
    emergencyContact: Number,
    educationEntries: [educationSchema],
    professionalEntries: [professionalSchema],
    membershipType: String,
    membershipNumber: String,
    signatureUrl: String,
    paymentMethod: String,
    transactionId: String,
  },
  { timestamps: true }
);

export const Form = model<FormData>("Form", formSchema);
