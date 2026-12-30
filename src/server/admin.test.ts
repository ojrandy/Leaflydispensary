import { describe, expect, it, vi } from "vitest";
import {
  deleteProductImage,
  importProducts,
  saveCategory,
  saveProduct,
  updateOrderStatus,
  uploadProductImage,
} from "./admin";

const { db } = vi.hoisted(() => ({ db: { $transaction: vi.fn() } }));
vi.mock("@/lib/db", () => ({ db }));
vi.mock("next-auth", () => ({ getServerSession: vi.fn().mockResolvedValue(null) }));
vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new Error(`redirect:${url}`);
  },
}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/auth", () => ({ authOptions: {} }));

describe("admin actions when signed out", () => {
  it.each([
    updateOrderStatus,
    saveProduct,
    deleteProductImage,
    saveCategory,
    importProducts,
    uploadProductImage,
  ])(
    "%o is rejected",
    async (action) => {
      await expect(action(new FormData())).rejects.toThrow("redirect:/admin/login");
      expect(db.$transaction).not.toHaveBeenCalled();
    },
  );
});
