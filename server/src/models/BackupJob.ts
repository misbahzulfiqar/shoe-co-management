import { Schema, model, Types } from "mongoose";

export interface IBackupJob {
  type: "backup" | "restore";
  status: "pending" | "completed" | "failed";
  filePath?: string;
  createdBy: Types.ObjectId;
  note?: string;
}

const backupJobSchema = new Schema<IBackupJob>(
  {
    type: { type: String, enum: ["backup", "restore"], required: true },
    status: {
      type: String,
      enum: ["pending", "completed", "failed"],
      default: "pending",
    },
    filePath: String,
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    note: String,
  },
  { timestamps: true }
);

export const BackupJob = model<IBackupJob>("BackupJob", backupJobSchema);
