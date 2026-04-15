import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Share,
  Dimensions,
  Animated,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { vaultStore, SavedItem } from '../store/vaultStore';

const { width, height } = Dimensions.get('window');
const isSmall = height < 700;
const BG = '#7A130F';

type VaultTab = 'archives' | 'notes';

function ArchiveCard({
  item,
  index,
}: {
  item: SavedItem;
  index: number;
}): React.JSX.Element {
  const [expanded, setExpanded] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const btnAnim = useRef(new Animated.Value(1)).current;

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

  const handleRemove = useCallback((): void => {
    Alert.alert('Remove from Vault', 'Remove this article from saved?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => {
          Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 250,
            useNativeDriver: true,
          }).start(async () => {
            await vaultStore.remove(item.id, 'archive');
          });
        },
      },
    ]);
  }, [fadeAnim, item.id]);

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
          onPress={handleRemove}
          onPressIn={() =>
            Animated.timing(btnAnim, {
              toValue: 0.92,
              duration: 80,
              useNativeDriver: true,
            }).start()
          }
          onPressOut={() =>
            Animated.timing(btnAnim, {
              toValue: 1,
              duration: 80,
              useNativeDriver: true,
            }).start()
          }
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          activeOpacity={1}
        >
          <Animated.View style={[styles.removeBtn, { transform: [{ scale: btnAnim }] }]}>
            <Text style={styles.removeBtnText}>✕ Remove</Text>
          </Animated.View>
        </TouchableOpacity>
      </View>

      {expanded && <Text style={styles.cardBody}>{item.body}</Text>}
    </Animated.View>
  );
}

function NoteCard({
  item,
  index,
}: {
  item: SavedItem;
  index: number;
}): React.JSX.Element {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const btnAnim = useRef(new Animated.Value(1)).current;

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

  const handleRemove = useCallback((): void => {
    Alert.alert('Remove from Vault', 'Remove this note from saved?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => {
          Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 250,
            useNativeDriver: true,
          }).start(async () => {
            await vaultStore.remove(item.id, 'note');
          });
        },
      },
    ]);
  }, [fadeAnim, item.id]);

  return (
    <Animated.View style={[styles.noteCard, { opacity: fadeAnim }]}>
      <Text style={styles.noteTitle}>{item.title}</Text>
      <Text style={styles.noteBody}>{item.body}</Text>

      <View style={styles.actions}>
        <TouchableOpacity
          onPress={handleShare}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={styles.actionIcon}>⬆</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleRemove}
          onPressIn={() =>
            Animated.timing(btnAnim, {
              toValue: 0.92,
              duration: 80,
              useNativeDriver: true,
            }).start()
          }
          onPressOut={() =>
            Animated.timing(btnAnim, {
              toValue: 1,
              duration: 80,
              useNativeDriver: true,
            }).start()
          }
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          activeOpacity={1}
        >
          <Animated.View style={[styles.removeBtn, { transform: [{ scale: btnAnim }] }]}>
            <Text style={styles.removeBtnText}>✕ Remove</Text>
          </Animated.View>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}

function EmptyState({ label }: { label: string }): React.JSX.Element {
  return (
    <View style={styles.emptyWrapper}>
      <Text style={styles.emptyTitle}>Nothing saved yet.</Text>
      <Text style={styles.emptySubtitle}>{label}</Text>
    </View>
  );
}

export default function VaultScreen(): React.JSX.Element {
  const insets = useSafeAreaInsets();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [ready, setReady] = useState(vaultStore.isLoaded());
  const [tab, setTab] = useState<VaultTab | null>(null);
  const [items, setItems] = useState<SavedItem[]>([]);

  useEffect(() => {
    let mounted = true;

    const init = async (): Promise<void> => {
      await vaultStore.load();

      if (mounted) {
        setItems(vaultStore.getAll());
        setReady(true);
      }
    };

    init();

    const unsub = vaultStore.subscribe(() => {
      setItems(vaultStore.getAll());
    });

    return () => {
      mounted = false;
      unsub();
    };
  }, []);

  useEffect(() => {
    if (!ready) return;

    fadeAnim.setValue(0);

    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim, ready, tab]);

  const archives = useMemo(
    () => items.filter(item => item.type === 'archive'),
    [items]
  );

  const notes = useMemo(
    () => items.filter(item => item.type === 'note'),
    [items]
  );

  if (!ready) {
    return (
      <View style={[styles.container, styles.loader, { paddingTop: insets.top }]}>
        <ActivityIndicator size="large" color="#FFF8E1" />
      </View>
    );
  }

  if (tab === null) {
    return (
      <Animated.View
        style={[
          styles.container,
          { paddingTop: insets.top, opacity: fadeAnim },
        ]}
      >
        <Text style={styles.header}>Vault</Text>

        <View
          style={[
            styles.landingWrapper,
            { paddingBottom: insets.bottom + 80 },
          ]}
        >
          <Image
            source={require('../assets/book_vault_closed.png')}
            style={styles.vaultImage}
            resizeMode="contain"
          />

          <TouchableOpacity
            style={styles.landingBtn}
            onPress={() => setTab('archives')}
          >
            <Text style={styles.landingBtnText}>
              Open Archives{archives.length > 0 ? ` (${archives.length})` : ''}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.landingBtn}
            onPress={() => setTab('notes')}
          >
            <Text style={styles.landingBtnText}>
              Open Notes{notes.length > 0 ? ` (${notes.length})` : ''}
            </Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    );
  }

  if (tab === 'archives') {
    return (
      <Animated.View
        style={[
          styles.container,
          { paddingTop: insets.top, opacity: fadeAnim, flex: 1 },
        ]}
      >
        <View style={styles.topRow}>
          <TouchableOpacity onPress={() => setTab(null)}>
            <Text style={styles.exitText}>Exit</Text>
          </TouchableOpacity>

          <Text style={styles.header}>Vault</Text>
          <View style={{ width: 40 }} />
        </View>

        {archives.length === 0 ? (
          <EmptyState label="Save articles from Math Archives to see them here." />
        ) : (
          <FlatList
            data={archives}
            keyExtractor={item => `${item.type}_${item.id}`}
            renderItem={({ item, index }) => (
              <ArchiveCard item={item} index={index} />
            )}
            contentContainerStyle={[
              styles.list,
              { paddingBottom: insets.bottom + 80 },
            ]}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={
              <View style={styles.openBookWrapper}>
                <Image
                  source={require('../assets/book_vault_open.png')}
                  style={styles.openBook}
                  resizeMode="contain"
                />
              </View>
            }
          />
        )}
      </Animated.View>
    );
  }

  return (
    <Animated.View
      style={[
        styles.container,
        { paddingTop: insets.top, opacity: fadeAnim, flex: 1 },
      ]}
    >
      <View style={styles.topRow}>
        <TouchableOpacity onPress={() => setTab(null)}>
          <Text style={styles.exitText}>Exit</Text>
        </TouchableOpacity>

        <Text style={styles.header}>Vault</Text>
        <View style={{ width: 40 }} />
      </View>

      {notes.length === 0 ? (
        <EmptyState label="Save notes from Theorema Notes to see them here." />
      ) : (
        <FlatList
          data={notes}
          keyExtractor={item => `${item.type}_${item.id}`}
          renderItem={({ item, index }) => (
            <NoteCard item={item} index={index} />
          )}
          contentContainerStyle={[
            styles.list,
            { paddingBottom: insets.bottom + 80 },
          ]}
          showsVerticalScrollIndicator={false}
        />
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
  },
  loader: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 6,
  },
  exitText: {
    color: '#D4A96A',
    fontSize: isSmall ? 12 : 14,
    fontWeight: '600',
    width: 40,
  },
  header: {
    fontSize: isSmall ? 15 : 18,
    fontWeight: '700',
    color: '#FFF8E1',
    textAlign: 'center',
    paddingVertical: isSmall ? 8 : 10,
  },
  landingWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    padding: isSmall ? 20 : 32,
  },
  vaultImage: {
    width: isSmall ? width * 0.45 : width * 0.55,
    height: isSmall ? width * 0.45 : width * 0.55,
    marginBottom: 8,
  },
  landingBtn: {
    backgroundColor: '#C8840A',
    width: width * 0.7,
    paddingVertical: isSmall ? 12 : 14,
    borderRadius: 28,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#A0620A',
  },
  landingBtnText: {
    color: '#FFF8E1',
    fontWeight: '700',
    fontSize: isSmall ? 14 : 15,
  },
  list: {
    padding: isSmall ? 10 : 14,
    gap: 12,
  },
  openBookWrapper: {
    alignItems: 'center',
    marginBottom: 12,
  },
  openBook: {
    width: isSmall ? width * 0.42 : width * 0.5,
    height: isSmall ? width * 0.34 : width * 0.4,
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
  },
  cardBody: {
    fontSize: isSmall ? 11 : 12,
    color: '#F5DEB3',
    lineHeight: 18,
  },
  noteCard: {
    backgroundColor: '#7A3A2A',
    borderRadius: 12,
    padding: isSmall ? 12 : 14,
    gap: 8,
    borderWidth: 1,
    borderColor: '#5C2A1A',
  },
  noteTitle: {
    fontSize: isSmall ? 12 : 13,
    fontWeight: '700',
    color: '#FFF8E1',
  },
  noteBody: {
    fontSize: isSmall ? 11 : 12,
    color: '#F5DEB3',
    lineHeight: 18,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 15,
    color: '#D4A96A',
  },
  removeBtn: {
    backgroundColor: '#7A1A1A',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#B71C1C',
  },
  removeBtnText: {
    color: '#FF8A80',
    fontSize: 12,
    fontWeight: '600',
  },
  emptyWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    padding: 32,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF8E1',
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#D4A96A',
    textAlign: 'center',
    lineHeight: 20,
  },
});