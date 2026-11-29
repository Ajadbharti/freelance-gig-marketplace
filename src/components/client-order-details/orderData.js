"use client";

export const DETAILED_ORDERS = {};

export function getOrderById(id) {
  return DETAILED_ORDERS[id] || null;
}
