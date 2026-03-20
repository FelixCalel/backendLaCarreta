import { Response, NextFunction } from "express";
import { z } from "zod";
import prisma from "../lib/prisma";
import { AuthRequest } from "../types";

const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().uuid(),
        quantity: z.number().int().positive(),
      })
    )
    .min(1),
});

const updateStatusSchema = z.object({
  status: z.enum(["PENDING", "CONFIRMED", "PREPARING", "DELIVERED", "CANCELLED"]),
});

export const getOrders = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const isAdmin = req.user?.role === "ADMIN";
    const orders = await prisma.order.findMany({
      where: isAdmin ? {} : { userId: req.user?.id },
      include: {
        user: { select: { id: true, name: true, email: true } },
        orderItems: {
          include: { product: { select: { id: true, name: true } } },
        },
      },
      orderBy: { createdAt: "desc" },
    });
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

export const getOrderById = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const order = await prisma.order.findUnique({
      where: { id: String(req.params.id) },
      include: {
        user: { select: { id: true, name: true, email: true } },
        orderItems: {
          include: { product: { select: { id: true, name: true, imageUrl: true } } },
        },
      },
    });

    if (!order) {
      res.status(404).json({ message: "Order not found" });
      return;
    }

    if (req.user?.role !== "ADMIN" && order.userId !== req.user?.id) {
      res.status(403).json({ message: "Access denied" });
      return;
    }

    res.json(order);
  } catch (err) {
    next(err);
  }
};

export const createOrder = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { items } = createOrderSchema.parse(req.body);
    const userId = req.user!.id;

    const productIds = items.map((i) => i.productId);
    const products = await prisma.product.findMany({
      where: { id: { in: productIds }, available: true },
    });

    if (products.length !== productIds.length) {
      res.status(400).json({ message: "One or more products are unavailable" });
      return;
    }

    let total = 0;
    const orderItems = items.map((item) => {
      const product = products.find((p) => p.id === item.productId)!;
      const unitPrice = Number(product.price);
      total += unitPrice * item.quantity;
      return {
        productId: item.productId,
        quantity: item.quantity,
        unitPrice,
      };
    });

    const order = await prisma.order.create({
      data: {
        userId,
        total,
        orderItems: { create: orderItems },
      },
      include: {
        orderItems: {
          include: { product: { select: { id: true, name: true } } },
        },
      },
    });

    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
};

export const updateOrderStatus = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { status } = updateStatusSchema.parse(req.body);
    const order = await prisma.order.update({
      where: { id: String(req.params.id) },
      data: { status },
    });
    res.json(order);
  } catch (err) {
    next(err);
  }
};
