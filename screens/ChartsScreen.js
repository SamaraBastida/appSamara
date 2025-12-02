import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { useAuth } from '../context/AuthContext';
import { fetchChartData } from '../api';
import { useFocusEffect } from '@react-navigation/native';

const { width: screenWidth } = Dimensions.get('window');

const ChartsScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [chartData, setChartData] = useState([]);

  const loadChartData = useCallback(async () => {
    if (!user?.id) return;
    try {
      const response = await fetchChartData(user.id);
      setChartData(response.data);
    } catch (error) {
      console.error('Erro ao buscar dados para o gráfico:', error);
    }
  }, [user?.id]);

  useFocusEffect(
    useCallback(() => {
      loadChartData();
    }, [loadChartData])
  );

  const chartDataStyled = chartData.map(item => ({
    ...item,
    color:
      item.color ||
      `rgb(${Math.floor(Math.random() * 180 + 50)}, ${Math.floor(
        Math.random() * 180 + 50
      )}, ${Math.floor(Math.random() * 180 + 50)})`,
    legendFontColor: '#555',
    legendFontSize: 12,
    legendFontFamily: 'System',
  }));

  const chartConfig = {
    backgroundGradientFrom: '#fff',
    backgroundGradientTo: '#fff',
    color: (opacity = 1) => `rgba(98, 0, 238, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(51, 51, 51, ${opacity})`,
    decimalPlaces: 0,
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <Text style={styles.title}>Gastos por Categoria</Text>

      {chartData.length > 0 ? (
        <PieChart
          data={chartDataStyled}
          width={screenWidth - 40}
          height={240}
          chartConfig={chartConfig}
          accessor="population"
          backgroundColor="transparent"
          paddingLeft="15"
          absolute
        />
      ) : (
        <Text style={styles.noDataText}>
          Nenhuma saída registrada para exibir no gráfico.
        </Text>
      )}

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
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#6200ee',
    textAlign: 'center',
  },
  noDataText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    marginVertical: 30,
  },
  backButton: {
    marginTop: 25,
    paddingVertical: 14,
    paddingHorizontal: 35,
    backgroundColor: '#6200ee',
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 3,
  },
  backButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
});

export default ChartsScreen;
