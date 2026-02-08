import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, Button, ActivityIndicator } from 'react-native-paper';
import { usePosts, useCreatePost } from '@/api/queries';

/**
 * Query Example Component
 * Demonstrates TanStack Query with loading, error, and success states
 */
export const QueryExample: React.FC = () => {
  const { data: posts, isLoading, isError, error, refetch } = usePosts();
  const createPostMutation = useCreatePost();

  const handleCreatePost = () => {
    createPostMutation.mutate({
      title: 'New Post',
      body: 'This is a new post created at ' + new Date().toLocaleTimeString(),
      userId: 1,
    });
  };

  if (isLoading) {
    return (
      <Card style={styles.card}>
        <Card.Content style={styles.centerContent}>
          <ActivityIndicator size="large" />
          <Text variant="bodyLarge" style={styles.loadingText}>
            Loading posts...
          </Text>
        </Card.Content>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleLarge" style={styles.errorTitle}>
            Error Loading Posts
          </Text>
          <Text variant="bodyMedium" style={styles.errorText}>
            {error instanceof Error ? error.message : 'Unknown error'}
          </Text>
        </Card.Content>
        <Card.Actions>
          <Button mode="contained" onPress={() => refetch()}>
            Retry
          </Button>
        </Card.Actions>
      </Card>
    );
  }

  return (
    <View>
      <Card style={styles.card}>
        <Card.Title title="TanStack Query Example" subtitle={`${posts?.length || 0} posts loaded`} />
        <Card.Content>
          {posts?.map((post) => (
            <View key={post.id} style={styles.postItem}>
              <Text variant="titleMedium">{post.title}</Text>
              <Text variant="bodySmall" style={styles.postBody}>
                {post.body}
              </Text>
            </View>
          ))}
        </Card.Content>
        <Card.Actions>
          <Button
            mode="contained"
            onPress={handleCreatePost}
            loading={createPostMutation.isPending}
            disabled={createPostMutation.isPending}
          >
            Create Post
          </Button>
          <Button mode="outlined" onPress={() => refetch()}>
            Refresh
          </Button>
        </Card.Actions>
      </Card>

      {createPostMutation.isSuccess && (
        <Card style={[styles.card, styles.successCard]}>
          <Card.Content>
            <Text variant="titleMedium">✅ Post created successfully!</Text>
          </Card.Content>
        </Card>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
  },
  centerContent: {
    alignItems: 'center',
    padding: 24,
  },
  loadingText: {
    marginTop: 16,
  },
  errorTitle: {
    color: '#BA1A1A',
    marginBottom: 8,
  },
  errorText: {
    marginBottom: 16,
  },
  postItem: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E7E0EC',
  },
  postBody: {
    marginTop: 4,
    opacity: 0.7,
  },
  successCard: {
    backgroundColor: '#C8E6C9',
  },
});
