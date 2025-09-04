import { useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Heart, MessageCircle, Play, Bookmark, Share2 } from 'lucide-react-native';

const posts = [
  {
    id: '1',
    author: {
      name: 'Emily Chen',
      role: 'Product Designer at Google',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&h=96&fit=crop&crop=faces',
    },
    content: 'Excited to share that our team just launched a major redesign of Google Maps! 🎉 The new interface focuses on improving accessibility and introducing AI-powered features for better navigation. What do you think about the changes? #UXDesign #ProductDesign #Innovation',
    image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800&h=500&fit=crop',
    timestamp: '2h ago',
    likes: 1482,
    comments: 73,
    shares: 28,
    isLiked: false,
  },
  {
    id: '2',
    author: {
      name: 'Marcus Johnson',
      role: 'Senior Software Engineer at Microsoft',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=96&h=96&fit=crop&crop=faces',
    },
    content: 'Just published my comprehensive guide on building scalable microservices architecture! 📚 Check out how we handle millions of requests while maintaining high availability and fault tolerance.\n\nRead more: architecture.dev/scalable-microservices',
    timestamp: '4h ago',
    likes: 892,
    comments: 156,
    shares: 234,
    isLiked: true,
  },
  {
    id: '3',
    author: {
      name: 'Sarah Williams',
      role: 'Tech Lead at Netflix',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=96&h=96&fit=crop&crop=faces',
    },
    content: `🎯 Key takeaways from our recent tech talk on performance optimization:

1. Always measure before optimizing
2. Cache strategically, not blindly
3. Network calls are often the bottleneck
4. Progressive enhancement matters

What are your go-to performance optimization techniques? Let's share knowledge! 💡`,
    timestamp: '6h ago',
    likes: 2341,
    comments: 182,
    shares: 95,
    isLiked: false,
  },
];

function PostCard({ post }: { post: any }) {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [likesCount, setLikesCount] = useState(post.likes);
  const [isSaved, setIsSaved] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount(isLiked ? likesCount - 1 : likesCount + 1);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  return (
    <View style={styles.postCard}>
      <View style={styles.postHeader}>
        <Image source={{ uri: post.author.avatar }} style={styles.avatar} />
        <View style={styles.authorInfo}>
          <Text style={styles.authorName}>{post.author.name}</Text>
          <Text style={styles.authorRole}>{post.author.role}</Text>
          <Text style={styles.timestamp}>{post.timestamp}</Text>
        </View>
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Bookmark
            size={24}
            color={isSaved ? '#2563eb' : '#64748b'}
            fill={isSaved ? '#2563eb' : 'none'}
          />
        </TouchableOpacity>
      </View>

      <Text style={styles.postContent}>{post.content}</Text>

      {post.image && (
        <Image source={{ uri: post.image }} style={styles.postImage} />
      )}

      <View style={styles.postStats}>
        <Text style={styles.statsText}>
          {likesCount.toLocaleString()} likes • {post.comments.toLocaleString()} comments • {post.shares.toLocaleString()} shares
        </Text>
      </View>

      <View style={styles.postActions}>
        <TouchableOpacity style={styles.actionButton} onPress={handleLike}>
          <Heart
            size={20}
            color={isLiked ? '#ef4444' : '#64748b'}
            fill={isLiked ? '#ef4444' : 'none'}
          />
          <Text style={[styles.actionText, isLiked && styles.actionTextActive]}>Like</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <MessageCircle size={20} color="#64748b" />
          <Text style={styles.actionText}>Comment</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Play size={20} color="#64748b" />
          <Text style={styles.actionText}>Play</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Share2 size={20} color="#64748b" />
          <Text style={styles.actionText}>Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function NewsFeed() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {posts.map(post => (
        <PostCard key={post.id} post={post} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  postCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    margin: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  postHeader: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  authorInfo: {
    flex: 1,
  },
  authorName: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: '#1e293b',
    marginBottom: 2,
  },
  authorRole: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#64748b',
    marginBottom: 2,
  },
  timestamp: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#94a3b8',
  },
  saveButton: {
    padding: 4,
    ...Platform.select({
      web: {
        cursor: 'pointer',
      },
    }),
  },
  postContent: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#1e293b',
    lineHeight: 24,
    marginBottom: 12,
  },
  postImage: {
    width: '100%',
    height: 300,
    borderRadius: 12,
    marginBottom: 12,
  },
  postStats: {
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 12,
  },
  statsText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#64748b',
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 8,
    ...Platform.select({
      web: {
        cursor: 'pointer',
      },
    }),
  },
  actionText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: '#64748b',
  },
  actionTextActive: {
    color: '#ef4444',
  },
});
