import React from 'react';
import { StyleSheet, View, Text, SafeAreaView, ScrollView } from 'react-native';


import ContactList from './src/components/ContactList';

export default function App() {


  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.title}>Mis Panas</Text>
          <Text style={styles.subtitle}>Mis Contactos</Text>
        </View>

        <ContactList />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1724',
  },
  scroll: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#ff8a45',
    marginBottom: 16,
    textAlign: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 12,
  },
  subtitle: {
    color: '#94a3b8',
    marginTop: 6,
    fontSize: 14,
  },
  // estilos limpios para la nueva paleta (fondo oscuro + acento naranja)
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffb085',
    marginBottom: 12,
  },
  tips: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#0b1220',
    borderLeftWidth: 4,
    borderLeftColor: '#ff8a45',
  },
  tipsTitle: {
    fontWeight: '600',
    color: '#ff8a45',
    marginBottom: 8,
    fontSize: 16,
  },
  tipsText: {
    color: '#9aa4b2',
    marginBottom: 4,
    fontSize: 14,
    lineHeight: 20,
  },
});