import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { fetchTransactions } from '../api';

const ListScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const loadTransactions = async () => {
      try {
        const response = await fetchTransactions(user.id);
        setTransactions(response.data || []);
      } catch (error) {
        console.error('Erro ao buscar transações:', error);
        setTransactions([]);
      }
    };
    loadTransactions();
  }, [user.id]);

  const renderItem = ({ item }) => (
    <View style={styles.itemCard}>
      <View style={styles.itemInfo}>
        <Text style={styles.itemReason}>{item.reason}</Text>
        <Text style={styles.itemDescription}>
          {item.description || 'Sem descrição'}
        </Text>
      </View>
      <Text
        style={[
          styles.itemValue,
          { color: item.type === 'entrada' ? '#4CAF50' : '#F44336' },
        ]}
      >
        {item.type === 'entrada' ? '+' : '-'} R$ {item.value.toFixed(2)}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {transactions.length === 0 ? (
        <Text style={styles.noDataText}>Nenhuma transação encontrada.</Text>
      ) : (
        <FlatList
          data={transactions}
          renderItem={renderItem}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}

      <TouchableOpacity
        style={styles.chartButton}
        onPress={() => navigation.navigate('Charts')}
      >
        <Text style={styles.chartButtonText}>Ver Gráficos</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.backButtonText}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#f9f9f9' },
  itemCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 6,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08, // sombra suave
    shadowRadius: 2,
    elevation: 2,
  },
  itemInfo: { flex: 1 },
  itemReason: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  itemDescription: { fontSize: 13, color: '#666', marginTop: 2 },
  itemValue: { fontSize: 16, fontWeight: 'bold' },
  chartButton: {
    backgroundColor: '#6200ee',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 1,
    elevation: 1,
  },
  chartButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  backButton: {
    backgroundColor: '#e0e0e0',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
  },
  backButtonText: { color: '#333', fontWeight: 'bold', fontSize: 16 },
  noDataText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#999',
  },
});

export default ListScreen;
