import React from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, View } from 'react-native';

export default function RequestStatus({ loading, message, error, retry }) {
  return (
    <View style={styles.center}>
      {loading && <ActivityIndicator size="large" color="#174B73" />}
      <Text accessibilityLiveRegion="polite" style={error ? styles.error : styles.text}>
        {loading ? message : `Error: ${error}`}
      </Text>
      {!loading && <Button title="Retry" onPress={retry} />}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  error: { color: '#A61B29', textAlign: 'center' },
  text: { color: '#334155', textAlign: 'center' },
});
