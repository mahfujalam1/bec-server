import { Router } from "express";
import { formRoutes } from "../modules/membership/membership.route";

const router = Router();

const moduleRoutes = [
  {
    path: "/memberships",
    route: formRoutes,
  },
];

moduleRoutes.forEach((route) => router.use(route.path, route.route));

export default router;
