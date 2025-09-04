import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, Platform, ScrollView } from 'react-native';
import Animated, { useAnimatedStyle, withSpring, useSharedValue } from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { Image as ImageIcon, Smile, Paperclip, Send, X, Maximize2, Minimize2 } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import EmojiPicker from './EmojiPicker';

const MIN_HEIGHT = 400;
const MIN_WIDTH = 300;

export default function ChatBox({ onClose }: { onClose: () => void }) {
  const [message, setMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  const width = useSharedValue(350);
  const height = useSharedValue(500);
  const position = useSharedValue({ x: Platform.OS === 'web' ? window.innerWidth - 380 : 0, y: 0 });

  const panGesture = Gesture.Pan()
    .onUpdate((e) => {
      position.value = {
        x: e.absoluteX - width.value / 2,
        y: e.absoluteY - 20,
      };
    });

  const resizeGesture = Gesture.Pan()
    .onUpdate((e) => {
      width.value = Math.max(MIN_WIDTH, e.absoluteX - position.value.x);
      height.value = Math.max(MIN_HEIGHT, e.absoluteY - position.value.y);
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: position.value.x },
      { translateY: position.value.y },
    ],
    width: isMaximized ? withSpring(Platform.OS === 'web' ? window.innerWidth - 40 : 350) : withSpring(width.value),
    height: isMaximized ? withSpring(Platform.OS === 'web' ? window.innerHeight - 100 : 500) : withSpring(height.value),
  }));

  const handleImagePick = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      // Handle image upload
      console.log('Selected image:', result.assets[0].uri);
    }
  };

  const handleDocumentPick = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: '*/*',
    });

    if (result.assets) {
      // Handle document upload
      console.log('Selected document:', result.assets[0].uri);
    }
  };

  const handleSend = () => {
    if (message.trim()) {
      // Handle message sending
      console.log('Sending message:', message);
      setMessage('');
    }
  };

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={[styles.container, animatedStyle]}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop' }}
              style={styles.avatar}
            />
            <View>
              <Text style={styles.name}>John Doe</Text>
              <Text style={styles.status}>Online</Text>
            </View>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity
              onPress={() => setIsMaximized(!isMaximized)}
              style={styles.headerButton}
            >
              {isMaximized ? (
                <Minimize2 size={18} color="#64748b" />
              ) : (
                <Maximize2 size={18} color="#64748b" />
              )}
            </TouchableOpacity>
            <TouchableOpacity onPress={onClose} style={styles.headerButton}>
              <X size={18} color="#64748b" />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          ref={scrollViewRef}
          style={styles.messages}
          contentContainerStyle={styles.messagesContent}
        >
          {/* Example messages */}
          <View style={styles.messageReceived}>
            <Text style={styles.messageText}>Hey! How are you?</Text>
          </View>
          <View style={styles.messageSent}>
            <Text style={styles.messageText}>I'm doing great! Thanks for asking 😊</Text>
          </View>
        </ScrollView>

        {showEmojiPicker && (
          <EmojiPicker
            onEmojiSelect={(emoji) => {
              setMessage(prev => prev + emoji);
              setShowEmojiPicker(false);
            }}
          />
        )}

        <GestureDetector gesture={resizeGesture}>
          <View style={styles.inputContainer}>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                value={message}
                onChangeText={setMessage}
                placeholder="Type a message..."
                multiline
              />
              <View style={styles.inputActions}>
                <TouchableOpacity onPress={() => setShowEmojiPicker(!showEmojiPicker)} style={styles.actionButton}>
                  <Smile size={20} color="#64748b" />
                </TouchableOpacity>
                <TouchableOpacity onPress={handleImagePick} style={styles.actionButton}>
                  <ImageIcon size={20} color="#64748b" />
                </TouchableOpacity>
                <TouchableOpacity onPress={handleDocumentPick} style={styles.actionButton}>
                  <Paperclip size={20} color="#64748b" />
                </TouchableOpacity>
              </View>
            </View>
            <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
              <Send size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </GestureDetector>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    ...Platform.select({
      web: {
        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
      },
    }),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 8,
  },
  headerButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#f1f5f9',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  name: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: '#1e293b',
  },
  status: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#22c55e',
  },
  messages: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  messagesContent: {
    padding: 16,
    gap: 8,
  },
  messageReceived: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 16,
    borderTopLeftRadius: 4,
    maxWidth: '80%',
    alignSelf: 'flex-start',
    ...Platform.select({
      web: {
        boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 1,
        elevation: 1,
      },
    }),
  },
  messageSent: {
    backgroundColor: '#2563eb',
    padding: 12,
    borderRadius: 16,
    borderTopRightRadius: 4,
    maxWidth: '80%',
    alignSelf: 'flex-end',
    ...Platform.select({
      web: {
        boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 1,
        elevation: 1,
      },
    }),
  },
  messageText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#1e293b',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    backgroundColor: '#fff',
  },
  inputWrapper: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    borderRadius: 24,
    padding: 8,
  },
  input: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#1e293b',
    maxHeight: 100,
    padding: 8,
  },
  inputActions: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  actionButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#fff',
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center',
  },
});