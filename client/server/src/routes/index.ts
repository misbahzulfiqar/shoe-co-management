import { Router } from "express";
import { healthCheck } from "../controllers/healthController";
import { getTopSelling } from "../controllers/dashboardController";
import { checkout } from "../controllers/posController";
import { requireAuth } from "../middleware/auth";
import { asyncHandler } from "../utils/asyncHandler";
import authRoutes from "./authRoutes";
import { createCrudRouter } from "./createCrudRouter";
import { createModuleController } from "../controllers/createModuleController";

const router = Router();

router.get("/health", healthCheck);
router.use("/auth", authRoutes);
router.get("/dashboard/top-selling", asyncHandler(getTopSelling));
router.post("/pos/checkout", asyncHandler(checkout));

router.use(requireAuth);

router.use("/dashboard", createCrudRouter("dashboard"));
router.use("/users", createCrudRouter("users"));
router.use("/branches", createCrudRouter("branches"));
router.use("/terminals", createCrudRouter("terminals"));
router.use("/categories", createCrudRouter("categories"));
router.use("/products", createCrudRouter("products"));
router.use("/product-kits", createCrudRouter("productKits"));
router.use("/inventory", createCrudRouter("inventory"));
router.use("/batches", createCrudRouter("batches"));
router.use("/serials", createCrudRouter("serials"));
router.use("/damaged-stock", createCrudRouter("damagedStock"));
router.use("/stock-alerts", createCrudRouter("stockAlerts"));
router.use("/customers", createCrudRouter("customers"));
router.use("/suppliers", createCrudRouter("suppliers"));
router.use("/ledgers", createCrudRouter("ledgers"));
router.use("/sales", createCrudRouter("sales"));
router.use("/held-sales", createCrudRouter("heldSales"));
router.use("/installments", createCrudRouter("installments"));
router.use("/invoice-templates", createCrudRouter("invoiceTemplates"));
router.use("/cash-registers", createCrudRouter("cashRegisters"));
router.use("/cash-transactions", createCrudRouter("cashTransactions"));
router.use("/purchase-orders", createCrudRouter("purchaseOrders"));
router.use("/purchase-returns", createCrudRouter("purchaseReturns"));
router.use("/stock-transfers", createCrudRouter("stockTransfers"));
router.use("/discount-policies", createCrudRouter("discountPolicies"));
router.use("/sms-templates", createCrudRouter("smsTemplates"));
router.use("/sms-logs", createCrudRouter("smsLogs"));
router.use("/settings", createCrudRouter("settings"));
router.use("/backups", createCrudRouter("backups"));
router.use("/audit-logs", createCrudRouter("auditLogs"));

const reports = createModuleController("reports");
router.get("/reports/sales", reports.list);
router.get("/reports/inventory", reports.list);
router.get("/reports/purchases", reports.list);
router.get("/reports/orders", reports.list);
router.get("/reports/cash", reports.list);
router.get("/reports/receivables", reports.list);
router.get("/reports/payables", reports.list);

const pos = createModuleController("pos");
router.post("/pos/hold", pos.create);
router.post("/pos/barcode-lookup", pos.create);

const barcodes = createModuleController("barcodes");
router.post("/barcodes/generate", barcodes.create);

export default router;
