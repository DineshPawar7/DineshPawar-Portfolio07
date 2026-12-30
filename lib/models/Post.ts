import mongoose, { type InferSchemaType, type Model } from 'mongoose';
import { POST_CATEGORIES, type PostCategory, type PostStatus } from '@/lib/blog-constants';

export { POST_CATEGORIES };
export type { PostCategory, PostStatus };

const PostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 180 },
    slug: { type: String, required: true, trim: true, lowercase: true, maxlength: 200 },
    excerpt: { type: String, trim: true, maxlength: 320, default: '' },
    content: { type: String, required: true, default: '' },
    category: { type: String, required: true, trim: true, default: 'Development' },
    featuredImage: { type: String, trim: true, default: '' },
    seoTitle: { type: String, trim: true, maxlength: 180, default: '' },
    seoDescription: { type: String, trim: true, maxlength: 320, default: '' },
    status: { type: String, required: true, enum: ['draft', 'published'], default: 'draft' },
    publishedAt: { type: Date, default: null },
  },
  {
    timestamps: true,
  },
);

PostSchema.index({ slug: 1 }, { unique: true });
PostSchema.index({ status: 1, publishedAt: -1, createdAt: -1 });
PostSchema.index({ category: 1, status: 1, publishedAt: -1 });
PostSchema.index({ title: 'text', excerpt: 'text' });

export type PostDocument = InferSchemaType<typeof PostSchema> & {
  _id: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
  publishedAt: Date | null;
};

export const Post: Model<PostDocument> =
  (mongoose.models.Post as Model<PostDocument>) || mongoose.model<PostDocument>('Post', PostSchema);
