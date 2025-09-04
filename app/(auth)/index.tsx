import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { router } from 'expo-router';
import { ArrowRight } from 'lucide-react-native';

export default function Welcome() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Empower Your Future,{'\n'}One Step at a Time</Text>
        <Text style={styles.subtitle}>
          Welcome to a platform where opportunities fuel growth! Here, you can learn new skills, earn through real opportunities, and connect with like-minded individuals.
        </Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.button, styles.primaryButton]}
            onPress={() => router.push('/(auth)/signup')}
          >
            <Text style={styles.buttonText}>Get Started</Text>
            <ArrowRight size={20} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.secondaryButton]}
            onPress={() => router.push('/(auth)/login')}
          >
            <Text style={[styles.buttonText, styles.secondaryButtonText]}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'ios' ? 50 : 30,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    maxWidth: Platform.OS === 'web' ? 480 : '100%',
    alignSelf: 'center',
    width: '100%',
  },
  title: {
    fontFamily: 'Poppins-Bold',
    fontSize: Platform.OS === 'web' ? 40 : 32,
    color: '#1e293b',
    marginBottom: 16,
    textAlign: 'center',
    lineHeight: Platform.OS === 'web' ? 48 : 40,
  },
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: Platform.OS === 'web' ? 18 : 16,
    color: '#475569',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: Platform.OS === 'web' ? 28 : 24,
    paddingHorizontal: 10,
  },
  buttonContainer: {
    gap: 16,
    paddingHorizontal: 10,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    padding: Platform.OS === 'web' ? 16 : 14,
    gap: 8,
  },
  primaryButton: {
    backgroundColor: '#2563eb',
  },
  secondaryButton: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  buttonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: Platform.OS === 'web' ? 18 : 16,
    color: '#fff',
  },
  secondaryButtonText: {
    color: '#1e293b',
  },
});