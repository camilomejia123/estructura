import { Router } from "express";
import {
    getAllEnrollements,
    getEnrollementById,
    getEnrollementsByStudentId,
    getEnrollementsByCourseId,
    createEnrollement,
    updateEnrollement,
    deleteEnrollement,
} from "../controllers/enrollements.controller";

import { validateCourseCapacity } from "../middlewares/validate-course-capacity.middleware";
import { validateEnrollementData } from "../middlewares/validate-enrollement-data.middleware";
import { validateUpdateEnrollement } from "../middlewares/validate-update-enrollement.middleware";

const router = Router();

router.get("/", getAllEnrollements);
router.get("/:id", getEnrollementById);
router.get("/students/:id", getEnrollementsByStudentId);
router.get("/courses/:id", getEnrollementsByCourseId);

// POST con validaciones
router.post(
    "/",
    validateEnrollementData,
    validateCourseCapacity,
    createEnrollement
);

// PUT con validación
router.put(
    "/:id",
    validateUpdateEnrollement,
    updateEnrollement
);

router.delete("/:id", deleteEnrollement);

export default router;
