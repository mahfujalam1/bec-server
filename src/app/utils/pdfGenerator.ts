/* eslint-disable @typescript-eslint/no-explicit-any */
import PDFDocument from "pdfkit";
import { FormData } from "../modules/membership/membership.interface";

export const generateFormPDF = async (data: FormData): Promise<Buffer> => {
  return new Promise((resolve) => {
    // Create a new PDF document
    const doc = new PDFDocument({
      size: "A4",
      margin: 0,
    });

    const buffers: Uint8Array[] = [];

    // Buffer push manually handled inside event
    doc.on("data", (chunk) => buffers.push(chunk));
    doc.on("end", () => {
      const pdfData = Buffer.concat(buffers);
      resolve(pdfData);
    });

    // Helper function for drawing boxes
    const drawBox = (x: number, y: number, width: number, height: number) => {
      doc.rect(x, y, width, height).stroke();
    };

    // Helper function for drawing text in boxes
    const drawTextInBox = (
      text: string,
      x: number,
      y: number,
      width: number,
      options: any = {}
    ) => {
      const defaultOptions = {
        align: "left",
        fontSize: 10,
        padding: 5,
      };
      const opts = { ...defaultOptions, ...options };

      doc.fontSize(opts.fontSize);
      doc.text(text, x + opts.padding, y + opts.padding, {
        width: width - opts.padding * 2,
        align: opts.align,
      });
    };

    // Header section with YES logo
    doc.rect(0, 0, 595.28, 80).fill("#0057b7");

    // Draw the YES logo text
    doc
      .fillColor("white")
      .fontSize(48)
      .font("Helvetica-Bold")
      .text("YES", 270, 20, { align: "center" });

    // Add a yellow star
    doc.fillColor("gold").circle(240, 30, 8).fill();

    // Office use section
    doc
      .fillColor("black")
      .fontSize(10)
      .font("Helvetica")
      .text("For Office Use Only", 50, 90);

    drawBox(50, 105, 150, 80);
    drawTextInBox("SL. No.        :", 50, 105, 150);
    drawTextInBox("Receipt No   :", 50, 130, 150);
    drawTextInBox("Date            :", 50, 155, 150);

    // Organization info
    doc
      .fontSize(12)
      .font("Helvetica-Bold")
      .text("Young Engineering Society (YES)", 220, 90);

    doc.fontSize(10).font("Helvetica").text("Established in 2016", 250, 110);

    // Address and contact info
    doc.text("Address", 220, 130);
    doc.text("Phone", 220, 145);
    doc.text("E-mail", 220, 160);

    // Photo section
    drawBox(450, 105, 100, 80);
    doc
      .fontSize(10)
      .text("Photograph", 470, 115)
      .text("2 Copies", 475, 130)
      .text("(35mm X 35mm)", 460, 145);

    // Membership form title
    doc.rect(200, 195, 200, 30).fill("#0057b7");
    doc
      .fillColor("white")
      .fontSize(14)
      .font("Helvetica-Bold")
      .text("MEMBERSHIP APPLICATION FORM", 200, 202, {
        width: 200,
        align: "center",
      });

    // Membership type checkboxes
    doc
      .fillColor("black")
      .fontSize(10)
      .font("Helvetica")
      .text("Applied For", 50, 240);

    // Draw checkboxes
    const checkboxY = 240;
    const types = ["Adviser Fellow", "Fellow", "Member", "Student Member"];
    let checkboxX = 150;

    types.forEach((type) => {
      drawBox(checkboxX, checkboxY, 10, 10);
      doc.text(type, checkboxX + 15, checkboxY);
      checkboxX += 100;

      // Fill the checkbox if it matches the membership type
      if (type.toLowerCase().includes(data.membershipType.toLowerCase())) {
        doc.rect(checkboxX - 100, checkboxY, 10, 10).fill("black");
      }
    });

    // Personal information section
    const startY = 270;
    const fieldHeight = 25;
    let currentY = startY;

    // Draw personal info fields
    const personalFields = [
      { label: "Applicant's Name", value: data.fullName },
      { label: "Father Name", value: data.fatherName },
      { label: "Mother Name", value: data.motherName },
      { label: "Date of Birth", value: data.dateOfBirth, width: 150 },
      {
        label: "Nationality",
        value: data.nationality,
        x: 350,
        y: currentY + 3 * fieldHeight - startY,
      },
    ];

    personalFields.forEach((field, index) => {
      const y = currentY + index * fieldHeight;
      const x = field.x || 50;
      const width = field.width || 500;

      drawBox(x, y, width, fieldHeight);
      drawTextInBox(field.label, x, y, width, { fontSize: 9 });
      drawTextInBox(field.value, x + 120, y, width - 120, { fontSize: 10 });
    });

    currentY += 5 * fieldHeight;

    // Blood group field
    drawBox(50, currentY, 150, fieldHeight);
    drawTextInBox("Blood Group", 50, currentY, 150, { fontSize: 9 });
    drawTextInBox(data.bloodGroup, 120, currentY, 80, { fontSize: 10 });

    // Gender checkboxes
    drawBox(220, currentY, 130, fieldHeight);
    drawTextInBox("Gender", 220, currentY, 50, { fontSize: 9 });

    // Male checkbox
    drawBox(280, currentY + 7, 10, 10);
    doc.text("Male", 295, currentY + 7);

    // Female checkbox
    drawBox(340, currentY + 7, 10, 10);
    doc.text("Female", 355, currentY + 7);

    // Fill the gender checkbox
    if (data.gender === "Male") {
      doc.rect(280, currentY + 7, 10, 10).fill("black");
    } else if (data.gender === "Female") {
      doc.rect(340, currentY + 7, 10, 10).fill("black");
    }

    // Email field
    drawBox(370, currentY, 180, fieldHeight);
    drawTextInBox("E-mail", 370, currentY, 180, { fontSize: 9 });
    drawTextInBox(data.email, 420, currentY, 130, { fontSize: 10 });

    currentY += fieldHeight;

    // Address fields with blue background
    doc.rect(50, currentY, 500, fieldHeight).fill("#d9edf7");
    doc.fillColor("black");
    drawBox(50, currentY, 500, fieldHeight);
    drawTextInBox("Mailing Address (With Post Code)", 50, currentY, 500, {
      fontSize: 9,
    });
    drawTextInBox(data.address, 220, currentY, 330, { fontSize: 10 });

    currentY += fieldHeight;

    doc.rect(50, currentY, 500, fieldHeight).fill("#d9edf7");
    doc.fillColor("black");
    drawBox(50, currentY, 500, fieldHeight);
    drawTextInBox("Permanent Address (With Post Code)", 50, currentY, 500, {
      fontSize: 9,
    });
    drawTextInBox(data.address, 220, currentY, 330, { fontSize: 10 });

    currentY += fieldHeight;

    // Mobile field
    drawBox(50, currentY, 150, fieldHeight);
    drawTextInBox("Mobile", 50, currentY, 150, { fontSize: 9 });
    drawTextInBox(data.mobile.toString(), 100, currentY, 100, { fontSize: 10 });

    // NID field
    drawBox(370, currentY, 180, fieldHeight);
    drawTextInBox("NID", 370, currentY, 180, { fontSize: 9 });
    drawTextInBox(data.nidPassport.toString(), 400, currentY, 150, {
      fontSize: 10,
    });

    currentY += fieldHeight;

    // IEB Membership field
    drawBox(50, currentY, 350, fieldHeight);
    drawTextInBox("IEB Membership (If Any) F / M / AM", 50, currentY, 350, {
      fontSize: 9,
    });

    // Membership number field
    drawBox(400, currentY, 150, fieldHeight);
    drawTextInBox("Membership No:", 400, currentY, 150, { fontSize: 9 });
    drawTextInBox(data.membershipNumber || "", 480, currentY, 70, {
      fontSize: 10,
    });

    currentY += fieldHeight;

    // Educational Background
    doc
      .fontSize(11)
      .font("Helvetica-Bold")
      .text("Educational Background", 50, currentY);

    currentY += 20;

    // Education table header
    const eduColWidths = [100, 150, 100, 80, 70];
    const eduHeaders = [
      "Degree",
      "Institution",
      "Board/University",
      "Passing Year",
      "Result",
    ];

    // Draw education table header
    let eduX = 50;
    eduHeaders.forEach((header, i) => {
      drawBox(eduX, currentY, eduColWidths[i], fieldHeight);
      drawTextInBox(header, eduX, currentY, eduColWidths[i], {
        fontSize: 9,
        align: "center",
      });
      eduX += eduColWidths[i];
    });

    currentY += fieldHeight;

    // Draw education entries
    data.educationEntries.forEach((entry) => {
      eduX = 50;

      drawBox(eduX, currentY, eduColWidths[0], fieldHeight);
      drawTextInBox(entry.degree, eduX, currentY, eduColWidths[0], {
        fontSize: 9,
      });
      eduX += eduColWidths[0];

      drawBox(eduX, currentY, eduColWidths[1], fieldHeight);
      drawTextInBox(entry.university, eduX, currentY, eduColWidths[1], {
        fontSize: 9,
      });
      eduX += eduColWidths[1];

      drawBox(eduX, currentY, eduColWidths[2], fieldHeight);
      // Board/University field is empty in the data structure
      eduX += eduColWidths[2];

      drawBox(eduX, currentY, eduColWidths[3], fieldHeight);
      drawTextInBox(
        entry.passingYear.toString(),
        eduX,
        currentY,
        eduColWidths[3],
        { fontSize: 9, align: "center" }
      );
      eduX += eduColWidths[3];

      drawBox(eduX, currentY, eduColWidths[4], fieldHeight);
      drawTextInBox(entry.result, eduX, currentY, eduColWidths[4], {
        fontSize: 9,
        align: "center",
      });

      currentY += fieldHeight;
    });

    // Add empty rows if less than 3 education entries
    for (let i = data.educationEntries.length; i < 3; i++) {
      eduX = 50;
      eduColWidths.forEach((width) => {
        drawBox(eduX, currentY, width, fieldHeight);
        eduX += width;
      });
      currentY += fieldHeight;
    }

    currentY += 20;

    // Professional Background
    doc
      .fontSize(11)
      .font("Helvetica-Bold")
      .text("Professional Background (if any)", 50, currentY);

    currentY += 20;

    // Professional table header
    const profColWidths = [30, 170, 150, 100, 50, 50];
    const profHeaders = [
      "SL",
      "Employer",
      "Phone",
      "Designation",
      "From",
      "To",
    ];

    // Draw professional table header
    let profX = 50;
    profHeaders.forEach((header, i) => {
      drawBox(profX, currentY, profColWidths[i], fieldHeight);
      drawTextInBox(header, profX, currentY, profColWidths[i], {
        fontSize: 9,
        align: "center",
      });
      profX += profColWidths[i];
    });

    currentY += fieldHeight;

    // Draw professional entries
    data.professionalEntries.forEach((entry, index) => {
      profX = 50;

      // SL number
      drawBox(profX, currentY, profColWidths[0], fieldHeight);
      drawTextInBox((index + 1).toString(), profX, currentY, profColWidths[0], {
        fontSize: 9,
        align: "center",
      });
      profX += profColWidths[0];

      // Employer
      drawBox(profX, currentY, profColWidths[1], fieldHeight);
      drawTextInBox(entry.company, profX, currentY, profColWidths[1], {
        fontSize: 9,
      });
      profX += profColWidths[1];

      // Phone (not in data structure)
      drawBox(profX, currentY, profColWidths[2], fieldHeight);
      profX += profColWidths[2];

      // Designation
      drawBox(profX, currentY, profColWidths[3], fieldHeight);
      drawTextInBox(entry.position, profX, currentY, profColWidths[3], {
        fontSize: 9,
      });
      profX += profColWidths[3];

      // From and To
      const [from, to] = entry.duration.split("-");

      drawBox(profX, currentY, profColWidths[4], fieldHeight);
      drawTextInBox(from || "", profX, currentY, profColWidths[4], {
        fontSize: 9,
        align: "center",
      });
      profX += profColWidths[4];

      drawBox(profX, currentY, profColWidths[5], fieldHeight);
      drawTextInBox(to || "Present", profX, currentY, profColWidths[5], {
        fontSize: 9,
        align: "center",
      });

      currentY += fieldHeight;
    });

    // Add empty rows if less than 2 professional entries
    for (let i = data.professionalEntries.length; i < 2; i++) {
      profX = 50;
      profColWidths.forEach((width) => {
        drawBox(profX, currentY, width, fieldHeight);
        profX += width;
      });
      currentY += fieldHeight;
    }

    // Add a new page for the second part of the form
    doc.addPage();

    // Header section with YES logo on second page
    doc.rect(0, 0, 595.28, 80).fill("#0057b7");

    // Draw the YES logo text
    doc
      .fillColor("white")
      .fontSize(48)
      .font("Helvetica-Bold")
      .text("YES", 270, 20, { align: "center" });

    // Add a yellow star
    doc.fillColor("gold").circle(240, 30, 8).fill();

    // Reset Y position for second page
    currentY = 100;

    // Proposer section
    doc
      .fillColor("black")
      .fontSize(11)
      .font("Helvetica-Bold")
      .text("Proposer:", 50, currentY);

    currentY += 20;

    // Proposer fields
    doc.fontSize(10).font("Helvetica").text("Name:", 50, currentY);

    drawBox(90, currentY - 5, 200, 25);

    doc.text("IEB No. (if any):", 50, currentY + 30);
    drawBox(130, currentY + 25, 120, 25);

    doc.text("YES No:", 300, currentY + 30);
    drawBox(350, currentY + 25, 120, 25);

    currentY += 70;

    // Seconder section
    doc.fontSize(11).font("Helvetica-Bold").text("Seconder:", 50, currentY);

    currentY += 20;

    // Seconder fields
    doc.fontSize(10).font("Helvetica").text("Name:", 50, currentY);

    drawBox(90, currentY - 5, 200, 25);

    doc.text("IEB No. (if any):", 50, currentY + 30);
    drawBox(130, currentY + 25, 120, 25);

    doc.text("YES No:", 300, currentY + 30);
    drawBox(350, currentY + 25, 120, 25);

    currentY += 70;

    // Attachments section with blue background
    doc.rect(50, currentY, 150, 25).fill("#0057b7");
    doc
      .fillColor("white")
      .fontSize(12)
      .font("Helvetica-Bold")
      .text("Attachments:", 60, currentY + 7);

    currentY += 30;

    // Attachment list
    doc
      .fillColor("black")
      .fontSize(10)
      .font("Helvetica")
      .text("1. P.P Size Photo (2 Copies).", 50, currentY)
      .text(
        "2. Copy of Certificate S.S.C, H.S.C, B.Sc Engineering.",
        50,
        currentY + 20
      )
      .text("3. Copy of NID.", 50, currentY + 40);

    currentY += 80;

    // Declaration section
    drawBox(50, currentY, 500, 80);

    doc
      .fontSize(10)
      .font("Helvetica-Bold")
      .text(
        "DECLARATION: I do hereby declare that the above statements and documents are true & correct.",
        60,
        currentY + 10
      );

    doc
      .fontSize(10)
      .font("Helvetica")
      .text(
        "If enrolled, I shall conform to the constitution, bye-laws, rules and regulations of this organization",
        60,
        currentY + 30
      )
      .text("and to the Code of Ethics.", 60, currentY + 45);

    currentY += 90;

    // Date and signature fields
    drawBox(50, currentY, 200, 30);
    drawBox(350, currentY, 200, 30);

    doc
      .fontSize(10)
      .font("Helvetica")
      .text("Date:", 60, currentY + 10)
      .text("Signature:", 360, currentY + 10);

    // Add payment information
    currentY += 50;
    doc
      .fontSize(11)
      .font("Helvetica-Bold")
      .text("Payment Information:", 50, currentY);

    currentY += 20;
    doc
      .fontSize(10)
      .font("Helvetica")
      .text(`Payment Method: ${data.paymentMethod}`, 50, currentY)
      .text(`Transaction ID: ${data.transactionId}`, 50, currentY + 20);

    // Finalize the PDF
    doc.end();
  });
};
