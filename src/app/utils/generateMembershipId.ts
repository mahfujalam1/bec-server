import { Form } from "../modules/membership/membership.model";

export const generateMembershipId = async (): Promise<string> => {
  const now = new Date();
  const yearMonth =
    now.getFullYear().toString() + String(now.getMonth() + 1).padStart(2, "0");

  const latest = await Form.findOne({
    membershipNumber: { $regex: `^${yearMonth}` },
  }).sort({ membershipNumber: -1 });

  const nextSerial = latest
    ? parseInt(latest.membershipNumber!.slice(6)) + 1
    : 1;

  return yearMonth + String(nextSerial).padStart(4, "0");
};
