import React, { useState } from 'react';
import { Text, ScrollView, StyleSheet, Button, TextInput, View } from 'react-native';
import { Card } from 'react-native-paper';

export default function App() {
  const [n1, setN1] = useState('');
  const [n2, setN2] = useState('');
  const [resultado, setResultado] = useState(null);

  const calcular = (operacao) => {
    const num1 = parseFloat(n1);
    const num2 = parseFloat(n2);

    if (isNaN(num1) || isNaN(num2)) {
      setResultado('Digite um valor válido.');
      return;
    }

    let result;
    switch (operacao) {
      case '+':
        result = num1 + num2;
        break;
      case '-':
        result = num1 - num2;
        break;
      case '*':
        result = num1 * num2;
        break;
      case '/':
        if (num2 === 0) {
          setResultado('Não pode dividir por zero!');
          return;
        }
        result = num1 / num2;
        break;
      default:
        return;
    }

    setResultado(result);
  };

  const limpar = () => {
    setN1('');
    setN2('');
    setResultado(null);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.paragraph}>BORA CALCULAR PAE</Text>

      <Card style={styles.card}>
        <TextInput
          placeholder="Digite um número"
          keyboardType="numeric"
          value={n1}
          onChangeText={setN1}
          style={styles.input}
        />

        <TextInput
          placeholder="Digite outro número"
          keyboardType="numeric"
          value={n2}
          onChangeText={setN2}
          style={styles.input}
        />

        <View style={styles.buttons}>
          <Button title="+" onPress={() => calcular('+')} />
          <Button title="-" onPress={() => calcular('-')} />
          <Button title="×" onPress={() => calcular('*')} />
          <Button title="÷" onPress={() => calcular('/')} />
        </View>

        <View style={styles.clearButton}>
          <Button title="Limpar" onPress={limpar} color="#d9534f" />
        </View>

        <Text style={styles.result}>
          Resultado: {resultado !== null ? resultado : 'Nenhum cálculo ainda'}
        </Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  card: {
    padding: 15,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 6,
    padding: 10,
    marginVertical: 8,
    fontSize: 18,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 20,
  },
  clearButton: {
    marginVertical: 10,
  },
  result: {
    fontSize: 22,
    textAlign: 'center',
  },
});
