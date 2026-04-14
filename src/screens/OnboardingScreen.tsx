import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, Image, TouchableOpacity, StyleSheet,
  Dimensions, ImageSourcePropType, Animated,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');
const isSmall = height < 700;

interface Slide {
  image: ImageSourcePropType;
  title: string;
  subtitle: string;
  btnLabel: string;
}

const SLIDES: Slide[] = [
  { image: require('../assets/onboard_1.png'), title: 'Unlock the Logic', subtitle: 'Step into a world where every symbol shows meaning', btnLabel: 'Begin' },
  { image: require('../assets/onboard_2.png'), title: 'Unlock the Logic', subtitle: 'Step into a world where every symbol shows meaning', btnLabel: 'Continue' },
  { image: require('../assets/onboard_3.png'), title: 'Unlock the Logic', subtitle: 'Step into a world where every symbol shows meaning', btnLabel: 'Next' },
  { image: require('../assets/onboard_4.png'), title: 'Unlock the Logic', subtitle: 'Step into a world where every symbol shows meaning', btnLabel: 'Next' },
  { image: require('../assets/onboard_5.png'), title: 'Unlock the Logic', subtitle: 'Step into a world where every symbol shows meaning', btnLabel: 'Start' },
];

interface Props {
  onFinish: () => void;
}

export default function OnboardingScreen({ onFinish }: Props): React.JSX.Element {
  const [index, setIndex] = useState<number>(0);
  const insets = useSafeAreaInsets();
  const fadeAnim  = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  const slide = SLIDES[index];

  const animateIn = () => {
    fadeAnim.setValue(0);
    slideAnim.setValue(30);
    Animated.parallel([
      Animated.timing(fadeAnim,  { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 350, useNativeDriver: true }),
    ]).start();
  };

  useEffect(() => { animateIn(); }, [index]);

  const handleNext = (): void => {
    if (index < SLIDES.length - 1) setIndex(index + 1);
    else onFinish();
  };

  return (
    <View style={styles.container}>
      <Image source={require('../assets/onboard_bg.png')} style={styles.bg} resizeMode="cover" />

      <TouchableOpacity
        style={[styles.skipBtn, { top: insets.top + 12 }]}
        onPress={onFinish}
        activeOpacity={0.7}
      >
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      <Animated.View style={[styles.imageWrapper, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <Image source={slide.image} style={styles.slideImage} resizeMode="contain" />
      </Animated.View>

      <Animated.View style={[styles.bottom, { paddingBottom: insets.bottom + 24, opacity: fadeAnim }]}>
        <Text style={styles.title}>{slide.title}</Text>
        <Text style={styles.subtitle}>{slide.subtitle}</Text>
        <TouchableOpacity style={styles.btn} onPress={handleNext} activeOpacity={0.8}>
          <Text style={styles.btnText}>{slide.btnLabel}</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: '#2A0A00' },
  bg:           { position: 'absolute', width, height },
  skipBtn:      { position: 'absolute', left: 20, zIndex: 10, backgroundColor: '#C8840A', paddingHorizontal: 18, paddingVertical: 6, borderRadius: 20 },
  skipText:     { color: '#FFF8E1', fontSize: 14, fontWeight: '600' },
  imageWrapper: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 60 },
  slideImage:   { width: isSmall ? width * 0.60 : width * 0.70, height: isSmall ? width * 0.60 : width * 0.70 },
  bottom:       { alignItems: 'center', paddingHorizontal: 32, gap: isSmall ? 8 : 10 },
  title:        { fontSize: isSmall ? 22 : 26, fontWeight: '700', color: '#FFF8E1', textAlign: 'center' },
  subtitle:     { fontSize: isSmall ? 13 : 14, color: '#D4A96A', textAlign: 'center', marginBottom: 8 },
  btn:          { backgroundColor: '#2E7D32', width: width * 0.65, paddingVertical: isSmall ? 12 : 14, borderRadius: 32, alignItems: 'center', borderWidth: 1.5, borderColor: '#1B5E20', marginTop: 4 },
  btnText:      { color: '#FFFFFF', fontSize: isSmall ? 14 : 16, fontWeight: '700' },
});