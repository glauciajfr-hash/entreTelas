import { View, Text, TouchableOpacity } from 'react-native';

export default function TelaInicial({ navigation }) {
  return (
    <View>
      <TouchableOpacity
        onPress={() =>
          navigation.navigate('Detalhe', { nome: 'Glaucia', idade: '51', curso: 'Desenvolvimento de Sistemas'

           })
        }
      >
        <Text>Ir para Detalhe</Text>
      </TouchableOpacity>
    </View>
  );
}
