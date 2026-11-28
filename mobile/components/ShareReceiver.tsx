import React, { useEffect, useRef, useState } from 'react';
import { Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { getShareExtensionKey, ShareIntentModule, useShareIntentContext } from 'expo-share-intent';
import { randomUUID } from 'expo-crypto';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AccountScreen from './AccountScreen';
import { sharedLink, type ShareCapture } from '@/lib/shared-link';

export default function ShareReceiver() {
  const { hasShareIntent, shareIntent, resetShareIntent, error } = useShareIntentContext();
  const [capture, setCapture] = useState<ShareCapture | null>(null);
  const [problem, setProblem] = useState('');
  const activePayload = useRef('');
  const router = useRouter();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (!hasShareIntent) { activePayload.current = ''; setCapture(null); setProblem(''); return; }
    const key = JSON.stringify(shareIntent);
    // Returning from WhatsApp may emit the same native payload again. Keep the
    // original flow/idempotency key, rather than starting a second save.
    if (activePayload.current === key) return;
    activePayload.current = key;
    setCapture(null);
    setProblem('');
    try {
      void Promise.resolve(ShareIntentModule?.clearShareIntent(getShareExtensionKey({ scheme: 'sor7ed' }))).catch(() => {});
    } catch { /* Closing the sheet retries native cleanup. */ }
    try {
      setCapture({ ...sharedLink(shareIntent), flowId: randomUUID(), expiresAt: Date.now() + 30 * 60_000 });
    } catch (reason) { setProblem((reason as Error).message); }
  }, [hasShareIntent, shareIntent]);

  function close() {
    resetShareIntent();
    setCapture(null);
    router.replace('/');
  }

  if (Platform.OS === 'web') return null;
  return <Modal visible={hasShareIntent || Boolean(error)} animationType="slide" onRequestClose={close}>
    <View style={[styles.root, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <View style={styles.bar}>
        <Text style={styles.title}>KEEP IN WHATSAPP</Text>
        <Pressable accessibilityRole="button" accessibilityLabel="Close shared link" onPress={close} style={styles.close}><Text style={styles.closeText}>CLOSE</Text></Pressable>
      </View>
      {capture ? <AccountScreen key={capture.flowId} shareCapture={capture} /> : <View style={styles.message}>
        <Text accessibilityRole="alert" style={styles.body}>{problem || (error ? 'This link could not be received. Return to the original app and share it again.' : 'Preparing your link…')}</Text>
      </View>}
    </View>
  </Modal>;
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#000' },
  bar: { backgroundColor: '#141414', paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  title: { fontFamily: 'Anton', color: '#FFBA2E', fontSize: 22 },
  close: { minHeight: 48, minWidth: 48, justifyContent: 'center' },
  closeText: { color: '#FFBA2E', fontWeight: '700' },
  message: { flex: 1, padding: 24, justifyContent: 'center' },
  body: { color: '#fff', fontSize: 17, lineHeight: 26 },
});
