import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { fetchBalance } from '../api';
import { useFocusEffect } from '@react-navigation/native';

const HomeScreen = ({ navigation }) => {
  const { user, signOut } = useAuth();
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadBalance = useCallback(async () => {
    if (!user?.id) return;
    setLoading(true);
    try {
      const response = await fetchBalance(user.id);
      setBalance(response.data.balance);
    } catch (error) {
      console.error('Erro ao buscar saldo:', error);
      setBalance(0);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useFocusEffect(
    useCallback(() => {
      loadBalance();
    }, [loadBalance])
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Olá, {user.username}!</Text>
        <TouchableOpacity onPress={signOut}>
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Saldo Atual</Text>
        {loading ? (
          <ActivityIndicator size="small" color="#fff" />
        ) : (
          <Text style={styles.balanceValue}>R$ {balance.toFixed(2)}</Text>
        )}
      </View>

      <View style={styles.buttonsRow}>
        <TouchableOpacity
          style={[styles.actionButton, styles.incomeButton]}
          onPress={() =>
            navigation.navigate('AddTransaction', { type: 'entrada' })
          }
        >
          <Text style={styles.buttonText}>Nova Entrada</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.expenseButton]}
          onPress={() =>
            navigation.navigate('AddTransaction', { type: 'saida' })
          }
        >
          <Text style={styles.buttonText}>Nova Saída</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.listButton}
        onPress={() => navigation.navigate('List')}
      >
        <Text style={styles.listButtonText}>Ver Lançamentos</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9', padding: 20 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  welcomeText: { fontSize: 22, fontWeight: 'bold', color: '#333' },
  logoutText: { color: '#FF5252', fontWeight: 'bold' },
  balanceCard: {
    backgroundColor: '#6200ee',
    padding: 20,
    borderRadius: 8,
    marginBottom: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  balanceLabel: { color: '#fff', fontSize: 18, marginBottom: 8 },
  balanceValue: { color: '#fff', fontSize: 32, fontWeight: 'bold' },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  actionButton: {
    flex: 1,
    padding: 18,
    borderRadius: 6,
    alignItems: 'center',
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  incomeButton: { backgroundColor: '#4CAF50' },
  expenseButton: { backgroundColor: '#F44336' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  listButton: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#e0e0e0',
    borderRadius: 6,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
  },
  listButtonText: { fontSize: 16, fontWeight: 'bold', color: '#333' },
});

export default HomeScreen;
