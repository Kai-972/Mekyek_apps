import { View, Text, StyleSheet, TextInput, ScrollView, Image, TouchableOpacity } from 'react-native';
import { Search } from 'lucide-react-native';
import { Link } from 'expo-router';

const trendingEvents = [
  {
    id: 1,
    title: 'AI & Machine Learning Summit 2024',
    date: 'Jan 25',
    location: 'Convention Center',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1000',
    category: 'Tech',
  },
  {
    id: 2,
    title: 'Global Marketing Conference',
    date: 'Jan 28',
    location: 'Business Hub',
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=1000',
    category: 'Business',
  },
];

const recommendedEvents = [
  {
    id: 1,
    title: 'Data Science Bootcamp',
    date: 'Feb 5',
    location: 'Tech Hub',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1000',
    category: 'Tech',
  },
  {
    id: 2,
    title: 'Digital Marketing Workshop',
    date: 'Feb 8',
    location: 'Business Center',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=1000',
    category: 'Marketing',
  },
  {
    id: 3,
    title: 'Startup Networking Event',
    date: 'Feb 10',
    location: 'Innovation Hub',
    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=1000',
    category: 'Networking',
  },
];

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        {/* Removed the location container */}
        <View style={styles.searchContainer}>
          <Search size={20} color="#64748b" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search Events..."
            placeholderTextColor="#94a3b8"
          />
        </View>
        <View style={styles.filterContainer}>
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterButtonText}>Date</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterButtonText}>Category</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterButtonText}>Location</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Trending in January</Text>
          <Link href="/events" style={styles.seeAllLink}>
            <Text style={styles.seeAllText}>See all</Text>
          </Link>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.eventsList}>
          {trendingEvents.map((event) => (
            <TouchableOpacity key={event.id} style={styles.eventCard}>
              <Image source={{ uri: event.image }} style={styles.eventImage} />
              <View style={styles.eventContent}>
                <Text style={styles.eventCategory}>{event.category}</Text>
                <Text style={styles.eventTitle}>{event.title}</Text>
                <View style={styles.eventDetails}>
                  <Text style={styles.eventDate}>{event.date}</Text>
                  <Text style={styles.eventLocation}>{event.location}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recommended for You</Text>
          <Link href="/events" style={styles.seeAllLink}>
            <Text style={styles.seeAllText}>See all</Text>
          </Link>
        </View>
        {recommendedEvents.map((event) => (
          <TouchableOpacity key={event.id} style={styles.recommendedCard}>
            <Image source={{ uri: event.image }} style={styles.recommendedImage} />
            <View style={styles.recommendedContent}>
              <Text style={styles.recommendedTitle}>{event.title}</Text>
              <View style={styles.recommendedDetails}>
                <Text style={styles.recommendedDate}>{event.date}</Text>
                <Text style={styles.recommendedLocation}>{event.location}</Text>
              </View>
              <Text style={styles.recommendedCategory}>{event.category}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.ctaButton}>
        <Text style={styles.ctaText}>One Click, Endless Possibilities</Text>
        <Text style={styles.ctaSubtext}>Discover amazing events happening around you</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 16,
    paddingTop: 38,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1e293b',
  },
  filterContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#f1f5f9',
    borderRadius: 20,
  },
  filterButtonText: {
    color: '#64748b',
    fontSize: 14,
  },
  section: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1e293b',
  },
  seeAllLink: {
    padding: 4,
  },
  seeAllText: {
    color: '#6366f1',
    fontSize: 14,
    fontWeight: '500',
  },
  eventsList: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  eventCard: {
    width: 280,
    marginRight: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
  },
  eventImage: {
    width: '100%',
    height: 160,
  },
  eventContent: {
    padding: 12,
  },
  eventCategory: {
    color: '#6366f1',
    fontSize: 14,
    marginBottom: 4,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 8,
  },
  eventDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  eventDate: {
    color: '#64748b',
    fontSize: 14,
  },
  eventLocation: {
    color: '#64748b',
    fontSize: 14,
  },
  recommendedCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
  },
  recommendedImage: {
    width: 80,
    height: 80,
  },
  recommendedContent: {
    flex: 1,
    padding: 12,
  },
  recommendedTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 4,
  },
  recommendedDetails: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 4,
  },
  recommendedDate: {
    color: '#64748b',
    fontSize: 14,
  },
  recommendedLocation: {
    color: '#64748b',
    fontSize: 14,
  },
  recommendedCategory: {
    color: '#6366f1',
    fontSize: 14,
  },
  ctaButton: {
    margin: 16,
    padding: 24,
    backgroundColor: '#818cf8',
    borderRadius: 16,
    alignItems: 'center',
  },
  ctaText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  ctaSubtext: {
    color: '#e0e7ff',
    fontSize: 14,
  },
});
