import { NextFunction, Request, Response } from "express";

export function validateEnrollementData(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const { studentId, courseId } = req.body;

    if (!studentId) {
        return res.status(400).json({
            message: "El campo studentId es obligatorio",
        });
    }

    if (!courseId) {
        return res.status(400).json({
            message: "El campo courseId es obligatorio",
        });
    }

    next();
}
