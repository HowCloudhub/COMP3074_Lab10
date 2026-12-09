import React, { useCallback } from 'react';
import { Alert, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getUser } from '../api/usersApi';
import DetailRow from '../components/DetailRow';
import RequestStatus from '../components/RequestStatus';
import useRequest from '../hooks/useRequest';

async function openDialer(phone) {

  const mainNumber = phone.split(/\s*(?:ext\.?|x)\s*\d/i, 1)[0].trim();
  const number = (mainNumber.startsWith('+') ? '+' : '') + mainNumber.replace(/\D/g, '');
  if (!/\d/.test(number)) {
    Alert.alert('Invalid phone number', 'This contact has no dialable number.');
    return;
  }
  try {
    await Linking.openURL(`tel:${number}`);
  } catch {
    Alert.alert('Dialer unavailable', 'This device could not open the phone dialer.');
  }
}

export default function ContactDetailsScreen({ route }) {
  const userId = route.params?.userId;
  const load = useCallback(signal => getUser(userId, signal), [userId]);
  const state = useRequest(load);
  const user = state.data;
  const address = user?.address;
  const company = user?.company;

  return (
    <SafeAreaView style={styles.screen} edges={['bottom', 'left', 'right']}>
      {state.loading || state.error ? (
        <RequestStatus {...state} message="Loading contact..." />
      ) : user && (
        <ScrollView contentContainerStyle={styles.content}>
          <Text accessibilityRole="header" style={styles.title}>{user.name}</Text>
          <View style={styles.card}>
            <DetailRow label="ID" value={user.id} />
            <DetailRow label="Username" value={user.username} />
            <DetailRow label="Email" value={user.email} />
            {user.phone ? (
              <>
                <Text style={styles.label}>Phone</Text>
                <Pressable accessibilityRole="link" accessibilityHint="Opens the phone dialer"
                  onPress={() => openDialer(user.phone)}>
                  <Text style={styles.phone}>{user.phone}</Text>
                </Pressable>
              </>
            ) : <DetailRow label="Phone" value={null} />}
            <DetailRow label="Website" value={user.website} />
          </View>
          <View style={styles.card}>
            <Text accessibilityRole="header" style={styles.section}>Address</Text>
            <DetailRow label="Street" value={address?.street} />
            <DetailRow label="Suite" value={address?.suite} />
            <DetailRow label="City" value={address?.city} />
            <DetailRow label="ZIP code" value={address?.zipcode} />
            <DetailRow label="Latitude" value={address?.geo?.lat} />
            <DetailRow label="Longitude" value={address?.geo?.lng} />
          </View>
          <View style={styles.card}>
            <Text accessibilityRole="header" style={styles.section}>Company</Text>
            <DetailRow label="Name" value={company?.name} />
            <DetailRow label="Catch phrase" value={company?.catchPhrase} />
            <DetailRow label="Business" value={company?.bs} />
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F3F7FA' },
  content: { padding: 18, paddingBottom: 32 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, marginBottom: 12 },
  title: { fontSize: 27, fontWeight: '700', color: '#102A43', marginBottom: 16 },
  section: { fontSize: 20, fontWeight: '700', color: '#102A43', marginBottom: 12 },
  label: { fontSize: 13, fontWeight: '700', color: '#334155' },
  phone: { fontSize: 16, color: '#174B73', textDecorationLine: 'underline', paddingVertical: 9, marginBottom: 6 },
});
