import React from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Image } from 'react-native';
import { Search, MapPin, Clock, Bookmark } from 'lucide-react-native';

const FilterChip = ({ label, isActive, onPress }: { label: string; isActive?: boolean; onPress?: () => void }) => (
  <TouchableOpacity 
    style={[
      styles.filterChip,
      isActive && styles.filterChipActive
    ]}
    onPress={onPress}
  >
    <Text style={[
      styles.filterChipText,
      isActive && styles.filterChipTextActive
    ]}>
      {label}
    </Text>
  </TouchableOpacity>
);

const JobCard = ({
  companyLogo,
  title,
  company,
  location,
  type,
  workType,
  salary,
  postedTime,
  featured
}: {
  companyLogo: string;
  title: string;
  company: string;
  location: string;
  type: string;
  workType: string;
  salary: string;
  postedTime: string;
  featured?: boolean;
}) => (
  <TouchableOpacity style={[styles.jobCard, featured ? styles.featuredJobCard : styles.recentJobCard]}>
    <View style={styles.jobHeader}>
      <View style={styles.companyInfo}>
        <Image source={{ uri: companyLogo }} style={styles.companyLogo} />
        <View style={styles.companyDetails}>
          <Text style={styles.jobTitle}>{title}</Text>
          <Text style={styles.companyName}>{company}</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.bookmarkButton}>
        <Bookmark size={20} color="#8E8E93" />
      </TouchableOpacity>
    </View>

    <View style={styles.jobDetails}>
      <View style={styles.locationContainer}>
        <MapPin size={16} color="#8E8E93" />
        <Text style={styles.locationText}>{location}</Text>
      </View>
      <View style={styles.jobTypeContainer}>
        <View style={styles.jobTypeBadge}>
          <Text style={styles.jobTypeText}>{type}</Text>
        </View>
        <View style={styles.jobTypeBadge}>
          <Text style={styles.jobTypeText}>{workType}</Text>
        </View>
      </View>
    </View>

    <View style={styles.jobFooter}>
      <Text style={styles.salary}>{salary}</Text>
      <View style={styles.timeContainer}>
        <Clock size={16} color="#8E8E93" />
        <Text style={styles.timeText}>{postedTime}</Text>
      </View>
    </View>
  </TouchableOpacity>
);

export default function WorkScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Removed header container */}
      
      {/* Adjusted Search Container with additional top margin */}
      <View style={[styles.searchContainer, { marginTop: 40 }]}>
        <Search size={20} color="#8E8E93" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search roles, companies..."
          placeholderTextColor="#8E8E93"
        />
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
      >
        <FilterChip 
          label="Full-time" 
          isActive 
          onPress={() => console.log('Full-time pressed')}
        />
        <FilterChip 
          label="Part-time" 
          onPress={() => console.log('Part-time pressed')}
        />
        <FilterChip 
          label="Internship" 
          onPress={() => console.log('Internship pressed')}
        />
        <FilterChip 
          label="Remote" 
          onPress={() => console.log('Remote pressed')}
        />
      </ScrollView>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Opportunities</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.featuredContainer}
        >
          <JobCard
            companyLogo="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7"
            title="Senior Developer"
            company="TechCorp"
            location="Remote"
            type="Full-time"
            workType="Remote"
            salary="$120k - $150k"
            postedTime="2h ago"
            featured
          />
          <JobCard
            companyLogo="https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0"
            title="UX Designer"
            company="DesignHub"
            location="San Francisco"
            type="Full-time"
            workType="Hybrid"
            salary="$90k - $120k"
            postedTime="3h ago"
            featured
          />
        </ScrollView>
      </View>

      <View style={[styles.section, styles.recentJobsSection]}>
        <Text style={styles.sectionTitle}>Recent Jobs</Text>
        <JobCard
          companyLogo="https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0"
          title="Product Manager"
          company="StartupX"
          location="New York"
          type="Full-time"
          workType="Remote"
          salary="$90k - $120k"
          postedTime="2h ago"
        />
        <JobCard
          companyLogo="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7"
          title="Marketing Lead"
          company="GrowthCo"
          location="London"
          type="Full-time"
          workType="Hybrid"
          salary="$80k - $100k"
          postedTime="5h ago"
        />
        <JobCard
          companyLogo="https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0"
          title="Software Engineer"
          company="TechStart"
          location="Berlin"
          type="Full-time"
          workType="On-site"
          salary="$100k - $130k"
          postedTime="1d ago"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  // Removed header style as it's no longer used.
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#000',
  },
  subtitle: {
    fontSize: 17,
    color: '#8E8E93',
    marginTop: 4,
  },
  searchContainer: {
    marginHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 17,
    color: '#000',
  },
  filterContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginTop: 8, // Added top margin for spacing
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    marginRight: 8,
  },
  filterChipActive: {
    backgroundColor: '#007AFF',
  },
  filterChipText: {
    fontSize: 15,
    color: '#8E8E93',
  },
  filterChipTextActive: {
    color: '#FFFFFF',
  },
  section: {
    padding: 16,
  },
  recentJobsSection: {
    paddingHorizontal: 0,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    paddingHorizontal: 16,
    color: '#000',
  },
  featuredContainer: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  jobCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 12,
  },
  featuredJobCard: {
    borderRadius: 16,
    width: 300,
    marginRight: 16,
  },
  recentJobCard: {
    borderRadius: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F7',
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  companyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  companyLogo: {
    width: 44,
    height: 44,
    borderRadius: 8,
  },
  companyDetails: {
    marginLeft: 12,
    flex: 1,
  },
  bookmarkButton: {
    padding: 4,
  },
  jobTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  companyName: {
    fontSize: 15,
    color: '#8E8E93',
  },
  jobDetails: {
    marginBottom: 12,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  locationText: {
    marginLeft: 4,
    color: '#8E8E93',
    fontSize: 15,
  },
  jobTypeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  jobTypeBadge: {
    backgroundColor: '#F2F2F7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginRight: 8,
  },
  jobTypeText: {
    fontSize: 13,
    color: '#8E8E93',
  },
  jobFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  salary: {
    fontSize: 17,
    fontWeight: '600',
    color: '#007AFF',
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeText: {
    marginLeft: 4,
    color: '#8E8E93',
    fontSize: 13,
  }
});
