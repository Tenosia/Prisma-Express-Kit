import { Request, Response, NextFunction } from "express";
import asyncHandler from "express-async-handler";
import { unlink } from "node:fs/promises";
import path from "path";
import { query, validationResult } from "express-validator";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

import { getAdminById } from "../services/adminService";
import { updateAdmin } from "../services/authService";
import { checkUploadFile } from "../utils/file";
import { offset } from "../utils/paginate";

// Extend the Request interface to include the adminId property
interface CustomRequest extends Request {
  adminId?: number;
  file?: any;
  admin?: any;
}

export const uploadProfile = asyncHandler(
  async (req: CustomRequest, res: Response, next: NextFunction) => {
    const id = req.adminId;
    const image = req.file;

    const admin = req.admin;

    checkUploadFile(image);
    const imageUrl = image.path.replace("\\", "/");

    if (admin!.profile) {
      try {
        await unlink(path.join(__dirname, "../..", admin!.profile));
      } catch (error) {
        const adminData = {
          profile: imageUrl,
        };
        await updateAdmin(id!, adminData);
      }
    }

    const adminData = {
      profile: imageUrl,
    };
    await updateAdmin(id!, adminData);

    res
      .status(200)
      .json({ message: "Successfully uploaded the image.", profile: imageUrl });
  }
);

export const index = [
  query("page", "Page number must be integer.").isInt({ gt: 0 }).toInt(),
  query("limit", "Limit number must be integer.").isInt({ gt: 0 }).toInt(),

  asyncHandler(async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const err: any = new Error("Validation failed!");
      err.status = 400;
      return next(err);
    }

    const { page, limit } = req.query;

    const filters = { status: "active" };
    const order = { createdAt: "desc" };
    const fields = {
      id: true,
      name: true,
      phone: true,
      role: true,
      status: true,
      lastLogin: true,
      profile: true,
      createdAt: true,
    };

    const admins = await offset(
      prisma.admin,
      page,
      limit,
      filters,
      order,
      fields,
    );
    res.status(200).json(admins);
  }),
];

export const store = asyncHandler(async (req, res, next) => {
  res.json({ success: true });
});

export const show = asyncHandler(async (req, res, next) => {
  res.json({ success: true });
});

export const update = asyncHandler(async (req, res, next) => {
  res.json({ success: true });
});

export const destroy = asyncHandler(async (req, res, next) => {
  res.json({ success: true });
});
