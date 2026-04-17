import { View, Text } from 'react-native';

export default function TelaDetalhe({ route }) {
  const { nome, idade, curso } = route.params;

  return (
    <View>
      <Text>Nome: {nome}</Text>
      <Text>Idade: {idade}</Text>
      <Text>Curso: {curso}</Text>
      
    </View>
  );
}
