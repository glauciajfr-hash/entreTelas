import { createNativeStackNavigator } from '@react-navigation/native-stack';

import TelaInicial from '../screens/TelaInicial';
import TelaDetalhe from '../screens/TelaDetalhe';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
      <Stack.Navigator>
        <Stack.Screen name="Inicial" component={TelaInicial} />
        <Stack.Screen name="Detalhe" component={TelaDetalhe} />
      </Stack.Navigator>
    
  )
}