import React from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getUsers } from '../api/usersApi';
import ContactRow from '../components/ContactRow';
import RequestStatus from '../components/RequestStatus';
import useRequest from '../hooks/useRequest';

export default function ContactListScreen({ navigation }) {
  const state = useRequest(getUsers);
  return (
    <SafeAreaView style={styles.screen} edges={['bottom', 'left', 'right']}>
      {state.loading || state.error ? (
        <RequestStatus {...state} message="Loading contacts..." />
      ) : (
        <FlatList data={state.data} keyExtractor={item => String(item.id)}
          ListEmptyComponent={<Text style={styles.empty}>No contacts found.</Text>}
          renderItem={({ item }) => (
            <ContactRow user={item} onPress={() => navigation.navigate('Details', { userId: item.id })} />
          )} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F3F7FA' },
  empty: { padding: 20, color: '#334155' },
});
