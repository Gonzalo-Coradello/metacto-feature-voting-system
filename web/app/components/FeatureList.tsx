'use client';

import { useState, useEffect } from 'react';
import { Feature, PaginatedResponse } from '@/types';
import { getFeatures, createFeature, upvoteFeature } from '@/services/features';

interface FeatureListProps {
  initialFeatures: Feature[];
  initialMeta?: PaginatedResponse<Feature>['meta'];
}

export default function FeatureList({
  initialFeatures,
  initialMeta,
}: FeatureListProps) {
  const [features, setFeatures] = useState<Feature[]>(initialFeatures);
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState(initialMeta);
  const [isLoading, setIsLoading] = useState(false);
  const [title, setTitle] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [upvotingId, setUpvotingId] = useState<string | null>(null);
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    if (page === 1 && initialLoading) {
      return;
    }
    setInitialLoading(false);
    const fetchFeatures = async () => {
      setIsLoading(true);
      try {
        const response = await getFeatures(page, 5);
        setFeatures(response.data);
        setMeta(response.meta);
      } catch (error) {
        console.error('Failed to fetch features:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchFeatures();
  }, [page]);

  const handleCreate = async () => {
    if (!title.trim()) return;

    setIsCreating(true);
    try {
      const newFeature = await createFeature({ title: title.trim() });
      setFeatures((prev) => [newFeature, ...prev]);
      setTitle('');
      setPage(1);
      const response = await getFeatures(1, 5);
      setFeatures(response.data);
      setMeta(response.meta);
    } catch (error) {
      console.error('Failed to create feature:', error);
    } finally {
      setIsCreating(false);
    }
  };

  const handleUpvote = async (id: string) => {
    setUpvotingId(id);
    try {
      const updatedFeature = await upvoteFeature(id);
      setFeatures((prev) =>
        prev.map((f) => (f.id === id ? updatedFeature : f))
      );
    } catch (error) {
      console.error('Failed to upvote feature:', error);
    } finally {
      setUpvotingId(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-6 flex gap-2">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
          placeholder="Enter feature title..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 placeholder:text-gray-600"
        />
        <button
          onClick={handleCreate}
          disabled={isCreating || !title.trim()}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isCreating ? 'Creating...' : 'Create'}
        </button>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-8">
          <p className="text-gray-600">Loading...</p>
        </div>
      ) : (
        <div className="space-y-4">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="flex items-start justify-between p-4 border border-gray-200 rounded-lg bg-gray-50"
            >
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-1 text-black">
                  {feature.title}
                </h3>
                {feature.description && (
                  <p className="text-gray-600 mb-2">{feature.description}</p>
                )}
                <p className="text-sm text-gray-500">{feature.votes} votes</p>
              </div>
              <button
                onClick={() => handleUpvote(feature.id)}
                disabled={upvotingId === feature.id}
                className="ml-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {upvotingId === feature.id ? '...' : '↑'}
              </button>
            </div>
          ))}
        </div>
      )}

      {meta && (
        <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-200">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <span className="text-sm text-gray-600">
            Page {meta.page} of {meta.totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(meta.totalPages, p + 1))}
            disabled={page >= meta.totalPages}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

