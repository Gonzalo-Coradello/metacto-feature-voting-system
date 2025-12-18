import { Feature, PaginatedResponse } from '@/types';
import FeatureList from './components/FeatureList';

async function getFeatures(
  page = 1,
  limit = 5,
): Promise<PaginatedResponse<Feature>> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
  const res = await fetch(`${apiUrl}/features?page=${page}&limit=${limit}`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch features');
  }

  return res.json();
}

export default async function Home() {
  const featuresResponse = await getFeatures();
  console.log(featuresResponse);
  const features = featuresResponse.data;
  const meta = featuresResponse.meta;

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900">Feature Voting</h1>
      </div>
      <FeatureList initialFeatures={features} initialMeta={meta} />
    </div>
  );
}
