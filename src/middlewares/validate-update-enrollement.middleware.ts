import { NextFunction, Request, Response } from "express";

export function validateUpdateEnrollement(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const { studentId, courseId } = req.body;

    // Al menos un campo debe venir para actualizar
    if (!studentId && !courseId) {
        return res.status(400).json({
            message: "Debes enviar al menos un campo para actualizar",
        });
    }

    next();
}
