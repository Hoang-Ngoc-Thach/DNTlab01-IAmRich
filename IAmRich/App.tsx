import React from 'react';
import { SafeAreaView, View, Text, Image, StyleSheet } from 'react-native';

function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>I Am Rich</Text>
      </View>

      <View style={styles.content}>
        <Image
          source={require('./assets/images/kimcuong.webp')}
          style={styles.kimcuong}
          resizeMode="contain"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  header: {
    height: 60,
    backgroundColor: '#FF9800',
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  kimcuong: {
    width: 220,
    height: 220,
  },
});

export default App;
