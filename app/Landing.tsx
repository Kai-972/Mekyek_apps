import { View, Image, StyleSheet, Animated, TouchableOpacity, Text } from 'react-native';
import React, { useEffect, useRef } from 'react';
import { Marquee } from '@animatereactnative/marquee';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Svg, { Defs, RadialGradient, Stop, Text as SvgText, TSpan } from 'react-native-svg';
import { router } from 'expo-router';
import { ArrowRight } from 'lucide-react-native';

// Replace with the actual path to your sparkle image file.
const SPARKLE_IMAGE = require('../assets/images/sparkle.png');

export default function Landing() {
  const imageList = [
    require('../assets/images/c1.jpg'),
    require('../assets/images/1.jpg'),
    require('../assets/images/2.jpg'),
    require('../assets/images/c3.jpg'),
    require('../assets/images/4.jpg'),
    require('../assets/images/c4.jpg'),
    require('../assets/images/5.jpg'),
    require('../assets/images/6.jpg'),
    require('../assets/images/c2.jpg'),
  ];

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        {/* Image Marquee Sections */}
        <Marquee spacing={10} speed={0.7} style={{ transform: [{ rotate: '-4deg' }] }}>
          <View style={styles.imageContainer}>
            {imageList.map((image, index) => (
              <Image key={index} source={image} style={styles.image} />
            ))}
          </View>
        </Marquee>

        <Marquee spacing={10} speed={0.4} style={{ transform: [{ rotate: '-4deg' }], marginTop: 10 }}>
          <View style={styles.imageContainer}>
            {imageList.map((image, index) => (
              <Image key={index} source={image} style={styles.image} />
            ))}
          </View>
        </Marquee>

        <Marquee spacing={10} speed={0.5} style={{ transform: [{ rotate: '-4deg' }], marginTop: 10 }}>
          <View style={styles.imageContainer}>
            {imageList.map((image, index) => (
              <Image key={index} source={image} style={styles.image} />
            ))}
          </View>
        </Marquee>

        {/* Content Section */}
        <View style={styles.contentContainer}>
          <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
            <Svg height="70" width="350" viewBox="0 0 350 70">
              <Defs>
                <RadialGradient
                  id="titleGradient"
                  cx="18.2"
                  cy="5.0"
                  r="710"
                  gradientUnits="userSpaceOnUse"
                >
                  <Stop offset="0%" stopColor="rgba(37,89,222,1)" />
                  <Stop offset="7.5%" stopColor="rgba(37,89,222,1)" />
                  <Stop offset="44.7%" stopColor="rgba(4,4,29,1)" />
                </RadialGradient>
              </Defs>
              <SvgText
                fill="url(#titleGradient)"
                fontSize="30"
                fontWeight="bold"
                x="50%"
                y="35"
                textAnchor="middle"
                fontFamily="outfit-bold"
              >
                <TSpan x="50%" dy="0">
                  Empower Your Future,
                </TSpan>
                <TSpan x="50%" dy="30">
                  One Step at a Time
                </TSpan>
              </SvgText>
            </Svg>
          </Animated.View>

          {/* "Powered by AI" + Sparkle Logo Container */}
          <View style={styles.poweredByContainer}>
            <View style={styles.poweredByRow}>
              <Svg height="20" width="150" viewBox="0 0 150 20">
                <Defs>
                  <RadialGradient
                    id="aiGradient"
                    cx="75" cy="10" r="75"
                    gradientUnits="userSpaceOnUse"
                  >
                    <Stop offset="0%" stopColor="#C31FE0" />
                    <Stop offset="100%" stopColor="#1E51E1" />
                  </RadialGradient>
                </Defs>
                <SvgText
                  fill="url(#aiGradient)"
                  fontSize="14"
                  fontWeight="bold"
                  x="0"
                  y="15"
                  fontFamily="outfit-bold"
                >
                  Powered by AI
                </SvgText>
              </Svg>
              <Image source={SPARKLE_IMAGE} style={styles.sparkleImage} />
            </View>
          </View>

          {/* Description Text */}
          <Animated.Text style={[styles.description, { transform: [{ scale: pulseAnim }] }]}>
            Welcome to a platform where opportunities fuel growth! Here, you can learn new skills,
            earn through real opportunities, and connect with like-minded individuals.
          </Animated.Text>

          {/* Get Started Button */}
          <TouchableOpacity 
            style={styles.getStartedButton} 
            onPress={() => router.push('/(auth)/signup')}
          >
            <Text style={styles.getStartedButtonText}>Get Started</Text>
            <ArrowRight size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.backgroundContainer} />
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  image: {
    width: 160,
    height: 160,
    borderRadius: 25,
  },
  imageContainer: {
    flexDirection: 'row',
    gap: 10,
    paddingVertical: 8,
  },
  contentContainer: {
    marginTop: 30,
    paddingHorizontal: 20,
    gap: 10,
  },
  poweredByContainer: {
    alignSelf: 'flex-end',
    marginVertical: 0,
  },
  poweredByRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 0,
  },
  sparkleImage: {
    width: 20,
    height: 20,
    marginLeft: -55,
  },
  description: {
    fontFamily: 'outfit-bold',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
    color: '#4a5568',
    marginHorizontal: 16,
    marginTop: 2,
  },
  getStartedButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF725E',
    paddingVertical: 15,
    paddingHorizontal: 28,
    borderRadius: 10,
    alignSelf: 'center',
    marginTop: 20,
    gap: 8,
  },
  getStartedButtonText: {
    color: '#fff',
    fontSize: 20,
    fontFamily: 'outfit-bold',
  },
  backgroundContainer: {
    backgroundColor: '#fff',
    ...StyleSheet.absoluteFillObject,
    zIndex: -1,
  },
});