import { Request, Response } from "express";
import httpStatus from "http-status";
import { formServices } from "./membership.service";
import sendResponse from "../../utils/sendResponse";
import { generateMembershipId } from "../../utils/generateMembershipId";
import { generateFormPDF } from "../../utils/pdfGenerator";

const createForm = async (req: Request, res: Response) => {
  try {
    // Step 1: Generate dynamic unique membership ID
    const membershipNumber = await generateMembershipId();

    // Step 2: Attach membershipNumber to request payload
    const fullData = {
      ...req.body,
      membershipNumber,
    };

    // Step 3: Save to DB
    const data = await formServices.createFormData(fullData);

    // Step 4: Generate PDF
    const pdfBuffer = await generateFormPDF(data);

    // Step 5: Send PDF response
    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename=form-${membershipNumber}.pdf`,
    });

    res.status(httpStatus.CREATED).send(pdfBuffer);
  } catch (error) {
    res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Failed to create membership form",
      error: error instanceof Error ? error.message : String(error),
    });
  }
};

const getAllForms = async (req: Request, res: Response) => {
  const search = req.query.search as string;
  const data = await formServices.getAllForms(search);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Forms retrieved successfully",
    data,
  });
};

export const formControllers = {
  createForm,
  getAllForms,
};
