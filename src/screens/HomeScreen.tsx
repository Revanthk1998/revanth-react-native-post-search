import React, { useEffect, useState } from 'react';
import {
  View,
  TextInput,
  FlatList,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getPosts } from '../services/api';
import PostCard from '../components/PostCard';

type Post = {
  id: number;
  title: string;
  body: string;
};

const HomeScreen: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [filtered, setFiltered] = useState<Post[]>([]);
  const [search, setSearch] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    loadSavedSearch();
    fetchPosts();
  }, []);

  const loadSavedSearch = async () => {
    const saved = await AsyncStorage.getItem('searchText');
    if (saved) setSearch(saved);
  };

  const fetchPosts = async () => {
    try {
      const res = await getPosts();
      setPosts(res.data.posts);
      setFiltered(res.data.posts);
    } catch (e) {
      setError('Unable to fetch posts. Check your network connection.');
    } finally {
      setLoading(false);
    }
  };

  const onSearch = async (text: string) => {
    setSearch(text);
    await AsyncStorage.setItem('searchText', text);

    const result = posts.filter(p =>
      p.title.toLowerCase().includes(text.toLowerCase())
    );
    setFiltered(result);
  };

  if (loading) return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;
  if (error) return <Text style={styles.error}>{error}</Text>;

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search by title..."
        value={search}
        onChangeText={onSearch}
        style={styles.input}
      />

      {filtered.length === 0 ? (
        <Text style={styles.empty}>No posts found.</Text>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <PostCard title={item.title} body={item.body} />
          )}
        />
      )}
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  input: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  empty: { textAlign: 'center', marginTop: 20 },
  error: { textAlign: 'center', marginTop: 50, color: 'red' },
});
