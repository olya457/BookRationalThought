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
import { ARTICLES, Article } from '../data/articles';
import { vaultStore } from '../store/vaultStore';

const { height } = Dimensions.get('window');
const isSmall = height < 700;
const BG = '#7A130F';

interface ArticleRowProps {
  item: Article;
  index: number;
}

function ArticleRow({ item, index }: ArticleRowProps): React.JSX.Element {
  const [expanded, setExpanded] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const bookmarkAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    setBookmarked(vaultStore.isSaved(item.id, 'archive'));

    const unsub = vaultStore.subscribe(() => {
      setBookmarked(vaultStore.isSaved(item.id, 'archive'));
    });

    return unsub;
  }, [item.id]);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      delay: index * 60,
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

    if (vaultStore.isSaved(item.id, 'archive')) {
      await vaultStore.remove(item.id, 'archive');
    } else {
      await vaultStore.add({
        id: item.id,
        title: item.title,
        body: item.body,
        type: 'archive',
      });
    }
  }, [bookmarkAnim, item]);

  return (
    <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
      <TouchableOpacity
        style={styles.cardHeader}
        onPress={() => setExpanded(prev => !prev)}
        activeOpacity={0.8}
      >
        <Text style={styles.cardTitle} numberOfLines={expanded ? undefined : 2}>
          {item.title}
        </Text>
        <Text style={styles.chevron}>{expanded ? '∧' : '∨'}</Text>
      </TouchableOpacity>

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

      {expanded && <Text style={styles.cardBody}>{item.body}</Text>}
    </Animated.View>
  );
}

export default function MathArchivesScreen(): React.JSX.Element {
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
        Math Archives
      </Animated.Text>

      <FlatList
        data={ARTICLES}
        keyExtractor={item => item.id}
        renderItem={({ item, index }) => <ArticleRow item={item} index={index} />}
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
    padding: isSmall ? 10 : 12,
    gap: 10,
  },
  card: {
    backgroundColor: '#9B1A14',
    borderRadius: 12,
    padding: isSmall ? 12 : 14,
    gap: 8,
    borderWidth: 1,
    borderColor: '#6D1410',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  cardTitle: {
    flex: 1,
    fontSize: isSmall ? 12 : 13,
    fontWeight: '600',
    color: '#FFF8E1',
    lineHeight: 18,
  },
  chevron: {
    fontSize: 14,
    color: '#D4A96A',
    paddingTop: 1,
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
  cardBody: {
    fontSize: isSmall ? 11 : 12,
    color: '#F5DEB3',
    lineHeight: 18,
  },
  bookmarkBtn: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    backgroundColor: '#6D3B2A',
    borderColor: '#A0622A',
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