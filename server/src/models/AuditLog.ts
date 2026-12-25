import { Schema, model, Types } from "mongoose";

export interface IAuditLog {
  userId?: Types.ObjectId;
  branchId?: Types.ObjectId;
  action: string;
  entity: string;
  entityId?: Types.ObjectId;
  meta?: Record<string, unknown>;
}

const auditLogSchema = new Schema<IAuditLog>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User" },
    branchId: { type: Schema.Types.ObjectId, ref: "Branch" },
    action: { type: String, required: true },
    entity: { type: String, required: true },
    entityId: { type: Schema.Types.ObjectId },
    meta: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

export const AuditLog = model<IAuditLog>("AuditLog", auditLogSchema);
