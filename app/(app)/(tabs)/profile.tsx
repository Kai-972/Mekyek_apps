import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Platform } from 'react-native';
import { Settings, Share2, MapPin, Clock, ChevronRight } from 'lucide-react-native';

const TabButton = ({ label, isActive }: { label: string; isActive?: boolean }) => (
  <TouchableOpacity style={[styles.tabButton, isActive && styles.tabButtonActive]}>
    <Text style={[styles.tabButtonText, isActive && styles.tabButtonTextActive]}>{label}</Text>
    {isActive && <View style={styles.tabButtonIndicator} />}
  </TouchableOpacity>
);

const ExperienceCard = ({
  company,
  role,
  period,
  logo,
}: {
  company: string;
  role: string;
  period: string;
  logo: string;
}) => (
  <View style={styles.experienceCard}>
    <View style={styles.experienceLogoContainer}>
      <Image source={{ uri: logo }} style={styles.companyLogo} />
    </View>
    <View style={styles.experienceDetails}>
      <Text style={styles.companyName}>{company}</Text>
      <Text style={styles.role}>{role}</Text>
      <View style={styles.periodContainer}>
        <Clock size={14} color="#8E8E93" />
        <Text style={styles.period}>{period}</Text>
      </View>
    </View>
    <ChevronRight size={20} color="#C7C7CC" />
  </View>
);

const SkillChip = ({ label }: { label: string }) => (
  <View style={styles.skillChip}>
    <Text style={styles.skillChipText}>{label}</Text>
  </View>
);

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Image 
          source={{ uri: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800" }} 
          style={styles.coverImage} 
        />
        <View style={styles.headerContent}>
          <Image 
            source={{ uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400" }}
            style={styles.profileImage}
          />
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.iconButton}>
              <Share2 size={20} color="#000" />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.iconButton, styles.settingsButton]}>
              <Settings size={20} color="#000" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.profileInfo}>
        <Text style={styles.name}>Sarah Anderson</Text>
        <Text style={styles.title}>Product Manager at Tech Solutions</Text>
        <View style={styles.locationContainer}>
          <MapPin size={16} color="#8E8E93" />
          <Text style={styles.location}>San Francisco, CA</Text>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.shareButton}>
            <Text style={styles.shareButtonText}>Share</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.stats}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>1,234</Text>
            <Text style={styles.statLabel}>Connections</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>892</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
        </View>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        style={styles.tabsContainer}
        contentContainerStyle={styles.tabsContent}
      >
        <TabButton label="About" isActive />
        <TabButton label="Experience" />
        <TabButton label="Education" />
        <TabButton label="Skills" />
        <TabButton label="Posts" />
      </ScrollView>

      <View style={styles.section}>
        <Text style={styles.aboutText}>
          Passionate product manager with 5+ years of experience in tech. Focused on creating user-centric solutions that drive business growth and customer satisfaction.
        </Text>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Experience</Text>
          <TouchableOpacity>
            <Text style={styles.sectionAction}>See all</Text>
          </TouchableOpacity>
        </View>
        <ExperienceCard
          company="Tech Solutions"
          role="Senior Product Manager"
          period="2021 - Present"
          logo="https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=200"
        />
        <ExperienceCard
          company="Innovation Labs"
          role="Product Manager"
          period="2019 - 2021"
          logo="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=200"
        />
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Education</Text>
        </View>
        <View style={styles.educationCard}>
          <View style={styles.educationLogoContainer}>
            <Text style={styles.educationEmoji}>🎓</Text>
          </View>
          <View style={styles.educationDetails}>
            <Text style={styles.schoolName}>Stanford University</Text>
            <Text style={styles.degree}>Master of Business Administration</Text>
            <Text style={styles.educationPeriod}>2017 - 2019</Text>
          </View>
          <ChevronRight size={20} color="#C7C7CC" />
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Skills</Text>
          <TouchableOpacity>
            <Text style={styles.sectionAction}>Add new</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.skillsContainer}>
          <SkillChip label="Product Management" />
          <SkillChip label="Product Strategy" />
          <SkillChip label="User Research" />
          <SkillChip label="Data Analysis" />
          <SkillChip label="Agile" />
          <SkillChip label="Team Leadership" />
          <SkillChip label="UX Design" />
          <SkillChip label="Strategic Planning" />
        </View>
      </View>

      <View style={[styles.section, styles.lastSection]}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <TouchableOpacity>
            <Text style={styles.sectionAction}>View all</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.activityCard}>
          <Image 
            source={{ uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" }}
            style={styles.activityAvatar}
          />
          <View style={styles.activityContent}>
            <Text style={styles.activityText}>
              Excited to share my thoughts on the future of product management in our latest blog post! Check it out and let me know what you think.
            </Text>
            <View style={styles.activityMeta}>
              <Text style={styles.activityTime}>2 hours ago</Text>
              <View style={styles.activityStats}>
                <Text style={styles.activityStat}>❤️ 124</Text>
                <Text style={styles.activityStat}>💬 28</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    position: 'relative',
    paddingTop: 0,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    marginTop: -60,
  },
  coverImage: {
    width: '100%',
    height: 200,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#FFFFFF',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
      web: {
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      },
    }),
  },
  settingsButton: {
    backgroundColor: '#FFFFFF',
  },
  profileInfo: {
    padding: 16,
    paddingTop: 8,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 16,
  },
  title: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  location: {
    fontSize: 14,
    color: '#8E8E93',
    marginLeft: 4,
  },
  actionButtons: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 12,
  },
  editButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    borderRadius: 20,
    paddingVertical: 8,
    alignItems: 'center',
  },
  editButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  shareButton: {
    flex: 1,
    backgroundColor: '#F2F2F7',
    borderRadius: 20,
    paddingVertical: 8,
    alignItems: 'center',
  },
  shareButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
  stats: {
    flexDirection: 'row',
    marginTop: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  statLabel: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    backgroundColor: '#E5E5EA',
    marginHorizontal: 16,
  },
  tabsContainer: {
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  tabsContent: {
    paddingHorizontal: 16,
  },
  tabButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    position: 'relative',
  },
  tabButtonActive: {
    backgroundColor: 'transparent',
  },
  tabButtonText: {
    fontSize: 15,
    color: '#8E8E93',
    fontWeight: '500',
  },
  tabButtonTextActive: {
    color: '#007AFF',
    fontWeight: '600',
  },
  tabButtonIndicator: {
    position: 'absolute',
    bottom: -1,
    left: 16,
    right: 16,
    height: 2,
    backgroundColor: '#007AFF',
    borderRadius: 1,
  },
  section: {
    padding: 16,
    backgroundColor: '#FFFFFF',
    marginTop: 8,
  },
  lastSection: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  sectionAction: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
  aboutText: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  experienceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
      web: {
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      },
    }),
  },
  experienceLogoContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#F2F2F7',
  },
  companyLogo: {
    width: '100%',
    height: '100%',
  },
  experienceDetails: {
    flex: 1,
    marginLeft: 12,
  },
  companyName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  role: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  periodContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  period: {
    fontSize: 14,
    color: '#8E8E93',
    marginLeft: 4,
  },
  educationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
      web: {
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      },
    }),
  },
  educationLogoContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  educationEmoji: {
    fontSize: 24,
  },
  educationDetails: {
    flex: 1,
    marginLeft: 12,
  },
  schoolName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  degree: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  educationPeriod: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 4,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
  },
  skillChip: {
    backgroundColor: '#F2F2F7',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    margin: 4,
  },
  skillChipText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  activityCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
      web: {
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      },
    }),
  },
  activityAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  activityContent: {
    flex: 1,
    marginLeft: 12,
  },
  activityText: {
    fontSize: 15,
    color: '#000',
    lineHeight: 20,
  },
  activityMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  activityTime: {
    fontSize: 13,
    color: '#8E8E93',
  },
  activityStats: {
    flexDirection: 'row',
    gap: 12,
  },
  activityStat: {
    fontSize: 13,
    color: '#8E8E93',
  },
});