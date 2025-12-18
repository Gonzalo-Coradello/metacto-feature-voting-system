import { useState } from 'react';
import {
  View,
  TextInput,
  FlatList,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getFeatures, createFeature, upvoteFeature } from '@/services/features';
import { Feature } from '@/types';

export default function HomeScreen() {
  const [title, setTitle] = useState('');
  const [page, setPage] = useState(1);
  const queryClient = useQueryClient();

  const { data: featuresResponse, isLoading } = useQuery({
    queryKey: ['features', page],
    queryFn: () => getFeatures(page, 5),
  });

  const features = featuresResponse?.data ?? [];
  const meta = featuresResponse?.meta;

  const createMutation = useMutation({
    mutationFn: createFeature,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['features'] });
      setTitle('');
      setPage(1);
    },
  });

  const upvoteMutation = useMutation({
    mutationFn: upvoteFeature,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['features'] });
    },
  });

  const handleCreate = () => {
    if (title.trim()) {
      createMutation.mutate({ title: title.trim() });
    }
  };

  const handleUpvote = (id: string) => {
    upvoteMutation.mutate(id);
  };

  const renderFeature = ({ item }: { item: Feature }) => (
    <View style={styles.featureItem}>
      <View style={styles.featureContent}>
        <Text style={styles.featureTitle}>{item.title}</Text>
        {item.description && (
          <Text style={styles.featureDescription}>{item.description}</Text>
        )}
        <Text style={styles.featureVotes}>{item.votes} votes</Text>
      </View>
      <TouchableOpacity
        style={styles.upvoteButton}
        onPress={() => handleUpvote(item.id)}
        disabled={upvoteMutation.isPending}>
        <Text style={styles.upvoteButtonText}>↑</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Feature Voting</Text>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter feature title..."
          value={title}
          onChangeText={setTitle}
          onSubmitEditing={handleCreate}
        />
        <TouchableOpacity
          style={styles.createButton}
          onPress={handleCreate}
          disabled={createMutation.isPending || !title.trim()}>
          {createMutation.isPending ? (
            <ActivityIndicator size="small" />
          ) : (
            <Text style={styles.createButtonText}>Create</Text>
          )}
        </TouchableOpacity>
      </View>

      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" />
        </View>
      ) : (
        <>
          <FlatList
            data={features}
            renderItem={renderFeature}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContainer}
          />
          {meta && (
            <View style={styles.paginationContainer}>
              <TouchableOpacity
                style={[
                  styles.paginationButton,
                  page === 1 && styles.paginationButtonDisabled,
                ]}
                onPress={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}>
                <Text style={styles.paginationButtonText}>Previous</Text>
              </TouchableOpacity>
              <Text style={styles.paginationInfo}>
                Page {meta.page} of {meta.totalPages}
              </Text>
              <TouchableOpacity
                style={[
                  styles.paginationButton,
                  page >= meta.totalPages && styles.paginationButtonDisabled,
                ]}
                onPress={() =>
                  setPage((p) => Math.min(meta.totalPages, p + 1))
                }
                disabled={page >= meta.totalPages}>
                <Text style={styles.paginationButtonText}>Next</Text>
              </TouchableOpacity>
            </View>
          )}
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  createButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  createButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    gap: 12,
  },
  featureItem: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#f9f9f9',
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  featureVotes: {
    fontSize: 14,
    color: '#888',
  },
  upvoteButton: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: '#34C759',
    borderRadius: 8,
  },
  upvoteButtonText: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 8,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    marginTop: 8,
  },
  paginationButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: '#007AFF',
    borderRadius: 8,
  },
  paginationButtonDisabled: {
    backgroundColor: '#ccc',
  },
  paginationButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  paginationInfo: {
    fontSize: 14,
    color: '#666',
  },
});
