import mongoose, { type InferSchemaType, type Model } from 'mongoose';

const MediaSchema = new mongoose.Schema(
  {
    filename: { type: String, required: true, trim: true, maxlength: 200 },
    contentType: { type: String, required: true, trim: true, maxlength: 100 },
    size: { type: Number, required: true },
    data: { type: Buffer, required: true },
  },
  { timestamps: true },
);

export type MediaDocument = InferSchemaType<typeof MediaSchema> & {
  _id: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
};

export const Media: Model<MediaDocument> =
  (mongoose.models.Media as Model<MediaDocument>) || mongoose.model<MediaDocument>('Media', MediaSchema);
