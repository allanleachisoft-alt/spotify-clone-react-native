import { useState } from 'react';
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

type Mix = {
  title: string;
  subtitle: string;
  image: string;
  accent: string;
};

const mixes: Mix[] = [
  {
    title: 'Daily Mix 1',
    subtitle: 'The Weeknd, Dua Lipa, Miley Cyrus',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=700&fit=crop',
    accent: '#8D5A50',
  },
  {
    title: 'Discover Weekly',
    subtitle: 'Your weekly mixtape of fresh music',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=700&fit=crop',
    accent: '#2D5A63',
  },
  {
    title: 'Release Radar',
    subtitle: 'Catch all the latest music',
    image: 'https://images.unsplash.com/photo-1496293455970-f8581aae0e3b?w=700&fit=crop',
    accent: '#6A4C93',
  },
];

const recentlyPlayed = [
  ['Liked Songs', 'Playlist', 'https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?w=500&fit=crop'],
  ['Chill Hits', 'Spotify', 'https://images.unsplash.com/photo-1494232410401-ad00d5433cfa?w=500&fit=crop'],
  ['Rock Classics', 'Spotify', 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=500&fit=crop'],
  ['Peaceful Piano', 'Spotify', 'https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=500&fit=crop'],
];

function IconButton({ label, active = false, onPress }: { label: string; active?: boolean; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.iconButton, pressed && { opacity: 0.6 }]}>
      <Text style={[styles.iconText, active && styles.activeIcon]}>{label}</Text>
    </Pressable>
  );
}

export default function App() {
  const [playing, setPlaying] = useState(true);
  const [liked, setLiked] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.header}>
            <View>
              <Text style={styles.eyebrow}>GOOD EVENING</Text>
              <Text style={styles.greeting}>Your music</Text>
            </View>
            <View style={styles.headerActions}>
              <IconButton label="⌕" />
              <IconButton label="⋯" />
            </View>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
            {['All', 'Music', 'Podcasts'].map((chip) => (
              <Pressable
                key={chip}
                onPress={() => setActiveTab(chip)}
                style={[styles.chip, activeTab === chip && styles.activeChip]}
              >
                <Text style={[styles.chipText, activeTab === chip && styles.activeChipText]}>{chip}</Text>
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.featured}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=900&fit=crop' }}
              style={styles.featuredImage}
            />
            <View style={styles.featuredShade} />
            <View style={styles.featuredContent}>
              <Text style={styles.featuredLabel}>ALBUM OF THE NIGHT</Text>
              <Text style={styles.featuredTitle}>After Hours</Text>
              <Text style={styles.featuredArtist}>The Weeknd</Text>
              <Pressable style={styles.featuredPlay} onPress={() => setPlaying(true)}>
                <Text style={styles.featuredPlayIcon}>▶</Text>
              </Pressable>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Made for you</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cardRow}>
            {mixes.map((mix) => (
              <Pressable key={mix.title} style={styles.mixCard}>
                <View style={[styles.cover, { backgroundColor: mix.accent }]}>
                  <Image source={{ uri: mix.image }} style={styles.coverImage} />
                  <View style={styles.playBadge}>
                    <Text style={styles.playBadgeText}>▶</Text>
                  </View>
                </View>
                <Text style={styles.cardTitle}>{mix.title}</Text>
                <Text numberOfLines={2} style={styles.cardSubtitle}>{mix.subtitle}</Text>
              </Pressable>
            ))}
          </ScrollView>

          <Text style={styles.sectionTitle}>Jump back in</Text>
          <View style={styles.recentGrid}>
            {recentlyPlayed.map(([title, subtitle, image]) => (
              <Pressable key={title} style={styles.recentItem}>
                <Image source={{ uri: image }} style={styles.recentImage} />
                <View style={styles.recentText}>
                  <Text numberOfLines={1} style={styles.recentTitle}>{title}</Text>
                  <Text numberOfLines={1} style={styles.recentSubtitle}>{subtitle}</Text>
                </View>
              </Pressable>
            ))}
          </View>
        </ScrollView>

        <View style={styles.nowPlaying}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=300&fit=crop' }}
            style={styles.nowPlayingImage}
          />
          <View style={styles.nowPlayingText}>
            <Text numberOfLines={1} style={styles.trackTitle}>Blinding Lights</Text>
            <Text numberOfLines={1} style={styles.trackArtist}>The Weeknd</Text>
          </View>
          <IconButton label={liked ? '♥' : '♡'} active={liked} onPress={() => setLiked(!liked)} />
          <IconButton label={playing ? 'Ⅱ' : '▶'} active={playing} onPress={() => setPlaying(!playing)} />
        </View>

        <View style={styles.tabBar}>
          {[
            ['Home', '⌂'],
            ['Search', '⌕'],
            ['Library', '▰'],
          ].map(([label, glyph]) => (
            <Pressable key={label} onPress={() => setActiveTab(label)} style={styles.tabButton}>
              <Text style={[styles.tabGlyph, activeTab === label && styles.activeTabGlyph]}>{glyph}</Text>
              <Text style={[styles.tabLabel, activeTab === label && styles.activeTabLabel]}>{label}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#121212' },
  container: { flex: 1, backgroundColor: '#121212' },
  scrollContent: { paddingHorizontal: 18, paddingBottom: 20 },
  header: { height: 70, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  eyebrow: { color: '#b3b3b3', fontSize: 10, fontWeight: '800', letterSpacing: 1.4, marginBottom: 2 },
  greeting: { color: '#fff', fontSize: 24, fontWeight: '800' },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  iconButton: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center' },
  iconText: { color: '#fff', fontSize: 24, lineHeight: 28 },
  activeIcon: { color: '#1ed760' },
  chips: { gap: 8, paddingVertical: 6, marginBottom: 10 },
  chip: { borderRadius: 18, backgroundColor: '#282828', paddingHorizontal: 16, height: 34, justifyContent: 'center' },
  activeChip: { backgroundColor: '#1ed760' },
  chipText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  activeChipText: { color: '#111' },
  featured: { height: 210, borderRadius: 12, overflow: 'hidden', marginBottom: 24 },
  featuredImage: { width: '100%', height: '100%' },
  featuredShade: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0,0,0,0.38)' },
  featuredContent: { position: 'absolute', left: 18, right: 18, bottom: 16 },
  featuredLabel: { color: '#1ed760', fontSize: 10, fontWeight: '900', letterSpacing: 1.3 },
  featuredTitle: { color: '#fff', fontSize: 30, fontWeight: '900', marginTop: 4 },
  featuredArtist: { color: '#eee', fontSize: 14, fontWeight: '600' },
  featuredPlay: { position: 'absolute', right: 0, bottom: 2, width: 48, height: 48, borderRadius: 24, backgroundColor: '#1ed760', alignItems: 'center', justifyContent: 'center' },
  featuredPlayIcon: { color: '#111', fontSize: 16, marginLeft: 3 },
  sectionTitle: { color: '#fff', fontSize: 20, fontWeight: '800', marginBottom: 12 },
  cardRow: { gap: 12, paddingBottom: 24 },
  mixCard: { width: 148 },
  cover: { width: 148, height: 148, borderRadius: 8, marginBottom: 8, overflow: 'hidden' },
  coverImage: { width: '100%', height: '100%', opacity: 0.9 },
  playBadge: { position: 'absolute', right: 8, bottom: 8, width: 38, height: 38, borderRadius: 19, backgroundColor: '#1ed760', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 6 },
  playBadgeText: { color: '#111', fontSize: 12, marginLeft: 2 },
  cardTitle: { color: '#fff', fontSize: 14, fontWeight: '800', marginBottom: 3 },
  cardSubtitle: { color: '#b3b3b3', fontSize: 12, lineHeight: 17 },
  recentGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 10 },
  recentItem: { width: '48%', height: 62, borderRadius: 6, backgroundColor: '#282828', overflow: 'hidden', flexDirection: 'row', alignItems: 'center' },
  recentImage: { width: 62, height: 62 },
  recentText: { flex: 1, paddingHorizontal: 8 },
  recentTitle: { color: '#fff', fontSize: 12, fontWeight: '800', marginBottom: 3 },
  recentSubtitle: { color: '#aaa', fontSize: 10 },
  nowPlaying: { height: 64, marginHorizontal: 8, borderRadius: 8, backgroundColor: '#343434', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 7 },
  nowPlayingImage: { width: 48, height: 48, borderRadius: 5 },
  nowPlayingText: { flex: 1, marginHorizontal: 10 },
  trackTitle: { color: '#fff', fontSize: 13, fontWeight: '800' },
  trackArtist: { color: '#c9c9c9', fontSize: 11, marginTop: 3 },
  tabBar: { height: 64, flexDirection: 'row', backgroundColor: '#181818', borderTopColor: '#262626', borderTopWidth: StyleSheet.hairlineWidth },
  tabButton: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabGlyph: { color: '#b3b3b3', fontSize: 20, height: 24 },
  tabLabel: { color: '#b3b3b3', fontSize: 10, marginTop: 1 },
  activeTabGlyph: { color: '#fff' },
  activeTabLabel: { color: '#fff', fontWeight: '700' },
});
