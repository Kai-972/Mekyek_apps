import { Tabs } from 'expo-router';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Chrome as Home, Newspaper, BookOpen, Calendar, Briefcase, User, Bell, MessageSquare, MapPin } from 'lucide-react-native';

function HeaderLeft({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View style={styles.headerLeft}>
      {subtitle ? (
        <View>
          <Text style={styles.headerTitle}>{title}</Text>
          <Text style={styles.headerSubtitle}>{subtitle}</Text>
        </View>
      ) : title === 'events' ? (
        <View style={styles.locationContainer}>
          <MapPin size={20} color="#475569" strokeWidth={1.5} />
          <Text style={styles.headerTitle}>Kolkata</Text>
        </View>
      ) : (
        <Text style={styles.headerTitle}>{title}</Text>
      )}
    </View>
  );
}

function HeaderRight() {
  return (
    <View style={styles.headerRight}>
      <TouchableOpacity style={styles.iconButton}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>3</Text>
        </View>
        <Bell size={20} color="#475569" strokeWidth={1.5} />
      </TouchableOpacity>
      <TouchableOpacity style={styles.iconButton}>
        <MessageSquare size={20} color="#475569" strokeWidth={1.5} />
      </TouchableOpacity>
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerTitle: () => null,
        headerStyle: {
          backgroundColor: '#fff',
          height: 90,
          ...Platform.select({
            ios: {
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 3,
            },
            android: {
              elevation: 3,
            },
            default: {
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 3,
            }
          }),
        },
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopColor: '#e2e8f0',
          height: 64,
          paddingBottom: 8,
          paddingTop: 8,
          ...Platform.select({
            ios: {
              shadowColor: '#000',
              shadowOffset: { width: 0, height: -2 },
              shadowOpacity: 0.05,
              shadowRadius: 3,
            },
            android: {
              elevation: 3,
            },
            default: {
              shadowColor: '#000',
              shadowOffset: { width: 0, height: -2 },
              shadowOpacity: 0.05,
              shadowRadius: 3,
            }
          }),
        },
        tabBarActiveTintColor: '#2563eb',
        tabBarInactiveTintColor: '#64748b',
        tabBarLabelStyle: {
          fontSize: 12,
          marginTop: 4,
        },
      }}>
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Home size={size} color={color} strokeWidth={1.5} />,
          headerLeft: () => <HeaderLeft title="Home" />,
          headerRight: () => <HeaderRight />,
        }}
      />
      <Tabs.Screen
        name="news"
        options={{
          title: 'News Feed',
          tabBarIcon: ({ color, size }) => <Newspaper size={size} color={color} strokeWidth={1.5} />,
          headerLeft: () => <HeaderLeft title="News" />,
          headerRight: () => <HeaderRight />,
        }}
      />
      <Tabs.Screen
        name="learning"
        options={{
          title: 'Learning',
          tabBarIcon: ({ color, size }) => <BookOpen size={size} color={color} strokeWidth={1.5} />,
          headerLeft: () => <HeaderLeft title="Good morning..." />,
          headerRight: () => <HeaderRight />,
        }}
      />
      <Tabs.Screen
        name="events"
        options={{
          title: 'Events',
          tabBarIcon: ({ color, size }) => <Calendar size={size} color={color} strokeWidth={1.5} />,
          headerLeft: () => <HeaderLeft title="events" />,
          headerRight: () => <HeaderRight />,
        }}
      />
      <Tabs.Screen
        name="work"
        options={{
          title: 'Work',
          tabBarIcon: ({ color, size }) => <Briefcase size={size} color={color} strokeWidth={1.5} />,
          headerLeft: () => <HeaderLeft title="Work" subtitle="Find your Next Opportunity" />,
          headerRight: () => <HeaderRight />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => <User size={size} color={color} strokeWidth={1.5} />,
          headerLeft: () => <HeaderLeft title="Profile" />,
          headerRight: () => <HeaderRight />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginLeft: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1e293b',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 2,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 16,
    marginRight: 16,
  },
  iconButton: {
    position: 'relative',
    padding: 4,
    backgroundColor: '#f1f5f9',
    borderRadius: 20,
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#ef4444',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
});