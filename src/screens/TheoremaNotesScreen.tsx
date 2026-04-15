import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Share,
  Dimensions,
  Animated,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NOTES, Note } from '../data/notes';
import { vaultStore } from '../store/vaultStore';

const { height } = Dimensions.get('window');
const isSmall = height < 700;
const BG = '#7A130F';

interface NoteCardProps {
  item: Note;
  index: number;
}

function NoteCard({ item, index }: NoteCardProps): React.JSX.Element {
  const [bookmarked, setBookmarked] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const bookmarkAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    setBookmarked(vaultStore.isSaved(item.id, 'note'));

    const unsub = vaultStore.subscribe(() => {
      setBookmarked(vaultStore.isSaved(item.id, 'note'));
    });

    return unsub;
  }, [item.id]);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      delay: index * 70,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim, index]);

  const handleShare = useCallback(async (): Promise<void> => {
    await Share.share({
      message: `${item.title}\n\n${item.body}`,
    });
  }, [item]);

  const handleBookmark = useCallback(async (): Promise<void> => {
    Animated.sequence([
      Animated.timing(bookmarkAnim, {
        toValue: 1.4,
        duration: 120,
        useNativeDriver: true,
      }),
      Animated.timing(bookmarkAnim, {
        toValue: 1,
        duration: 120,
        useNativeDriver: true,
      }),
    ]).start();

    if (vaultStore.isSaved(item.id, 'note')) {
      await vaultStore.remove(item.id, 'note');
    } else {
      await vaultStore.add({
        id: item.id,
        title: item.title,
        body: item.body,
        type: 'note',
      });
    }
  }, [bookmarkAnim, item]);

  return (
    <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardBody}>{item.body}</Text>

      <View style={styles.actions}>
        <TouchableOpacity
          onPress={handleShare}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={styles.actionIcon}>⬆</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleBookmark}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          activeOpacity={0.7}
        >
          <Animated.View style={{ transform: [{ scale: bookmarkAnim }] }}>
            <View
              style={[
                styles.bookmarkBtn,
                bookmarked && styles.bookmarkBtnActive,
              ]}
            >
              <Text
                style={[
                  styles.bookmarkText,
                  bookmarked && styles.bookmarkTextActive,
                ]}
              >
                {bookmarked ? '✔ Saved' : 'Save'}
              </Text>
            </View>
          </Animated.View>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}

export default function TheoremaNotesScreen(): React.JSX.Element {
  const insets = useSafeAreaInsets();
  const headerAnim = useRef(new Animated.Value(0)).current;
  const [ready, setReady] = useState(vaultStore.isLoaded());

  useEffect(() => {
    let mounted = true;

    const init = async (): Promise<void> => {
      await vaultStore.load();
      if (mounted) {
        setReady(true);
      }
    };

    init();

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;

    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, [headerAnim, ready]);

  if (!ready) {
    return (
      <View style={[styles.container, styles.loader, { paddingTop: insets.top }]}>
        <ActivityIndicator size="large" color="#FFF8E1" />
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Animated.Text style={[styles.header, { opacity: headerAnim }]}>
        Theorema Notes
      </Animated.Text>

      <FlatList
        data={NOTES}
        keyExtractor={item => item.id}
        renderItem={({ item, index }) => <NoteCard item={item} index={index} />}
        contentContainerStyle={[
          styles.list,
          { paddingBottom: insets.bottom + 80 },
        ]}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG },
  loader: { justifyContent: 'center', alignItems: 'center' },
  header: {
    fontSize: isSmall ? 15 : 18,
    fontWeight: '700',
    color: '#FFF8E1',
    textAlign: 'center',
    paddingVertical: isSmall ? 10 : 14,
    borderBottomWidth: 1,
    borderBottomColor: '#5C0A06',
  },
  list: {
    padding: isSmall ? 10 : 14,
    gap: 12,
  },
  card: {
    backgroundColor: '#7A3A2A',
    borderRadius: 14,
    padding: isSmall ? 12 : 16,
    gap: 10,
    borderWidth: 1,
    borderColor: '#5C2A1A',
  },
  cardTitle: {
    fontSize: isSmall ? 13 : 14,
    fontWeight: '700',
    color: '#FFF8E1',
  },
  cardBody: {
    fontSize: isSmall ? 11 : 12,
    color: '#F5DEB3',
    lineHeight: 18,
  },
  actions: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 16,
    color: '#D4A96A',
  },
  bookmarkBtn: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    backgroundColor: '#5C2A1A',
    borderColor: '#8B4513',
  },
  bookmarkBtnActive: {
    backgroundColor: '#2E7D32',
    borderColor: '#1B5E20',
  },
  bookmarkText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#D4A96A',
  },
  bookmarkTextActive: {
    color: '#FFFFFF',
  },
});