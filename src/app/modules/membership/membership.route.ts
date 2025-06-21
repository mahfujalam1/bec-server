import { Router } from "express";
import { formControllers } from "./membership.controller";

const router = Router();

router.post("/", formControllers.createForm);
router.get("/", formControllers.getAllForms);

export const formRoutes = router;
