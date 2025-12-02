import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useAuth } from '../context/AuthContext';
import { addTransaction } from '../api';

const REASONS = [
  'ALUGUEL',
  'ALIMENTAÇÃO',
  'GASOLINA',
  'CONTAS DE CONSUMO',
  'TRANSPORTE',
  'FATURA',
  'FINANCIAMENTO',
  'SALARIO',
  'VENDAS',
  'OUTROS',
];
const PAYMENT_METHODS = ['DINHEIRO', 'PIX', 'DEBITO', 'CREDITO'];

const AddTransactionScreen = ({ route, navigation }) => {
  const { user } = useAuth();
  const { type } = route.params;

  const [value, setValue] = useState('');
  const [description, setDescription] = useState('');
  const [reason, setReason] = useState(REASONS[0]);
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0]);

  const handleSave = async () => {
    if (!value) {
      Alert.alert('Erro', 'O valor é obrigatório.');
      return;
    }

    if (!user || !user.id) {
      Alert.alert('Erro', 'Usuário não identificado. Faça login novamente.');
      return;
    }

    const transactionData = {
      value: parseFloat(value),
      description,
      reason,
      payment_method: paymentMethod,
      type,
    };

    try {
      await addTransaction(user.id, transactionData);
      Alert.alert('Sucesso', 'Lançamento adicionado!');
      navigation.goBack();
    } catch (error) {
      Alert.alert(
        'Erro',
        error.response?.data?.message || 'Não foi possível salvar o lançamento.'
      );
      console.error(error);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 20 }}
    >
      <Text style={styles.title}>
        Adicionar {type === 'entrada' ? 'Entrada' : 'Saída'}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Valor"
        placeholderTextColor="#999"
        value={value}
        onChangeText={setValue}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Descrição (Opcional)"
        placeholderTextColor="#999"
        value={description}
        onChangeText={setDescription}
      />

      <Text style={styles.label}>Motivo:</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={reason}
          onValueChange={setReason}
          style={styles.picker}
        >
          {REASONS.map(r => (
            <Picker.Item key={r} label={r} value={r} />
          ))}
        </Picker>
      </View>

      <Text style={styles.label}>Forma de Pagamento:</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={paymentMethod}
          onValueChange={setPaymentMethod}
          style={styles.picker}
        >
          {PAYMENT_METHODS.map(pm => (
            <Picker.Item key={pm} label={pm} value={pm} />
          ))}
        </Picker>
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Salvar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>Voltar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#6200ee',
    textAlign: 'center',
    marginBottom: 25,
  },
  input: {
    height: 48,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#555',
  },
  pickerContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  picker: {
    height: 50,
    color: '#333',
    width: '100%',
  },

  saveButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  backButton: {
    marginTop: 15,
    paddingVertical: 12,
    backgroundColor: '#ccc',
    borderRadius: 10,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#333',
    fontWeight: 'bold',
  },
});

export default AddTransactionScreen;
