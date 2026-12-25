import { Metadata } from 'next';
import { pageMetadata } from '@/app/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Projects by Dinesh Pawar',
  description:
    'Projects by Dinesh Pawar: Grohubz, an Instagram DM automation SaaS; MH Bharti, an AWS job posting website; a custom Shopify size-recommendation app; and the MERN Engineers agency site.',
  path: '/projects',
});

export default function ProjectsPage() {
  return null;
}