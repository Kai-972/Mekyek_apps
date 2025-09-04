import { useState } from 'react';
import { View, Text, TextInput, Modal, TouchableOpacity, Image, ScrollView, StyleSheet } from 'react-native';
import { Image as ImageIcon, Link, Smile, X, Star, MessageSquare, Share2 } from 'lucide-react-native';
import { Redirect } from 'expo-router';

const posts = [
  {
    id: '1',
    author: {
      name: 'Emily Chen',
      role: 'Product Designer at Google',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&h=96&fit=crop&crop=faces',
    },
    content:
      'Excited to share that our team just launched a major redesign of Google Maps! 🎉 The new interface focuses on improving accessibility and introducing AI-powered features for better navigation. What do you think about the changes? #UXDesign #ProductDesign #Innovation',
    image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800&h=500&fit=crop',
    timestamp: '2h ago',
    likes: 1482,
    comments: [],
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
    content:
      'Just published my comprehensive guide on building scalable microservices architecture! 📚 Check out how we handle millions of requests while maintaining high availability and fault tolerance.\n\nRead more: architecture.dev/scalable-microservices',
    timestamp: '4h ago',
    likes: 892,
    comments: [],
    shares: 234,
    isLiked: true,
  }
];

function CreatePostCard() {
  const [modalVisible, setModalVisible] = useState(false);
  const [postText, setPostText] = useState('');
  const [imageUri, setImageUri] = useState(null);

  return (
    <View>
      <TouchableOpacity style={styles.createPostCard} onPress={() => setModalVisible(true)}>
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&h=96&fit=crop&crop=faces',
          }}
          style={styles.createPostAvatar}
        />
        <Text style={styles.createPostPlaceholder}>Share your thoughts...</Text>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Create Post</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <X size={24} color="#64748b" />
              </TouchableOpacity>
            </View>

            <TextInput
              style={styles.input}
              placeholder="What's on your mind?"
              multiline
              value={postText}
              onChangeText={setPostText}
            />

            {imageUri && <Image source={{ uri: imageUri }} style={styles.uploadedImage} />}

            <View style={styles.createPostActions}>
              <TouchableOpacity style={styles.createPostAction}>
                <ImageIcon size={24} color="#2563eb" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.createPostAction}>
                <Link size={24} color="#2563eb" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.createPostAction}>
                <Smile size={24} color="#2563eb" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.postButton}
              onPress={() => {
                // Post submission logic goes here
                setModalVisible(false);
              }}
            >
              <Text style={styles.postButtonText}>Post me</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      {/*<Redirect href={'/Landing'}/>*/}
    </View>
  );
}

function PostCard({ post }) {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [likes, setLikes] = useState(post.likes);
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [commentText, setCommentText] = useState('');

  const addComment = () => {
    if (commentText.trim()) {
      post.comments.push(commentText); // Add the new comment to the post
      setCommentText('');
      setShowCommentModal(false); // Close the comment modal
    }
  };

  const toggleLike = () => {
    if (isLiked) {
      setLikes(likes - 1);
      setIsLiked(false);
    } else {
      setLikes(likes + 1);
      setIsLiked(true);
    }
  };

  return (
    <View style={styles.postCard}>
      <View style={styles.postHeader}>
        <Image source={{ uri: post.author.avatar }} style={styles.avatar} />
        <View>
          <Text style={styles.authorName}>{post.author.name}</Text>
          <Text style={styles.authorRole}>{post.author.role}</Text>
          <Text style={styles.timestamp}>{post.timestamp}</Text>
        </View>
      </View>
      <Text style={styles.postContent}>{post.content}</Text>

      {post.image && (
        <Image source={{ uri: post.image }} style={styles.postImage} />
      )}

      <View style={styles.postActions}>
        <TouchableOpacity onPress={toggleLike} style={styles.actionButton}>
          <Star size={20} color={isLiked ? '#FFD700' : '#64748b'} />
          <Text style={styles.actionText}>{likes}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setShowCommentModal(true)}
          style={styles.actionButton}
        >
          <MessageSquare size={20} color="#64748b" />
          <Text style={styles.actionText}>{post.comments.length}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => console.log('Share pressed')}
          style={styles.actionButton}
        >
          <Share2 size={20} color="#64748b" />
          <Text style={styles.actionText}>{post.shares}</Text>
        </TouchableOpacity>
      </View>

      {/* Comment Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showCommentModal}
        onRequestClose={() => setShowCommentModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Comments</Text>
              <TouchableOpacity onPress={() => setShowCommentModal(false)}>
                <X size={24} color="#64748b" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.commentsList}>
              {post.comments.map((comment, index) => (
                <Text key={index} style={styles.commentText}>{comment}</Text>
              ))}
            </ScrollView>

            <TextInput
              style={styles.commentInput}
              placeholder="Write a comment..."
              value={commentText}
              onChangeText={setCommentText}
            />
            <TouchableOpacity
              style={styles.commentButton}
              onPress={addComment}
            >
              <Text style={styles.commentButtonText}>Submit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

export default function NewsFeed() {
  return (
    <ScrollView>
      <CreatePostCard />
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  createPostCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    margin: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  createPostAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  createPostPlaceholder: {
    fontSize: 16,
    color: '#64748b',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    width: '90%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    padding: 10,
    minHeight: 100,
    textAlignVertical: 'top',
    marginBottom: 10,
  },
  uploadedImage: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 10,
  },
  createPostActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  createPostAction: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#eff6ff',
  },
  postCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
  },
  postHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  authorName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  authorRole: {
    fontSize: 14,
    color: '#64748b',
  },
  timestamp: {
    fontSize: 12,
    color: '#94a3b8',
  },
  postContent: {
    fontSize: 16,
    color: '#1e293b',
    marginBottom: 10,
  },
  postImage: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 10,
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingTop: 10,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  actionText: {
    fontSize: 14,
    color: '#64748b',
  },
  postButton: {
    backgroundColor: '#139bee',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 30,
    alignSelf: 'center',
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  postButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  commentsList: {
    maxHeight: 200,
    marginBottom: 10,
  },
  commentText: {
    fontSize: 14,
    color: '#1e293b',
    marginBottom: 5,
  },
  commentInput: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    padding: 8,
    fontSize: 14,
    backgroundColor: '#fff',
    marginBottom: 8,
  },
  commentButton: {
    backgroundColor: '#139bee',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignSelf: 'flex-end',
  },
  commentButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});