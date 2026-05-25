import React from 'react';
import {
    ActivityIndicator,
    FlatList,
    Image,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import styles from '../styles';

const CountryListScreen = ({ countries, loading, error, onFetch, onDelete }) => {

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#0066cc" />
        <Text style={styles.loadingText}>Loading countries...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>⚠️ {error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={onFetch}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🌍 Country Browser</Text>
      <FlatList
        data={countries}
        keyExtractor={(item) => item.cca3}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.flags.png }} style={styles.flag} />
            <View style={styles.info}>
              <Text style={styles.countryName}>{item.name.common}</Text>
              <Text style={styles.region}>{item.region}</Text>
            </View>
            <TouchableOpacity style={styles.deleteButton} onPress={() => onDelete(item.cca3)}>
              <Text style={styles.deleteText}>✕</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

export default CountryListScreen;