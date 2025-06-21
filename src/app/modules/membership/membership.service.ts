/* eslint-disable @typescript-eslint/no-explicit-any */

import { Form } from "./membership.model";

const createFormData = async (payload: FormData) => {
  const result = await Form.create(payload);
  console.log(result);
  return result;
};

const getAllForms = async (search?: string) => {
  const query: any = {};

  if (search) {
    query.$or = [
      { email: { $regex: search, $options: "i" } },
      { mobile: Number(search) || -1 },
    ];
  }

  return await Form.find(query);
};

export const formServices = {
  createFormData,
  getAllForms,
};
