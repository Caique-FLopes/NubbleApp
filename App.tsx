import { Text } from './src/components/Text/Text';
import { SafeAreaView } from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaView>
      <Text preset="headingLarge">Eae</Text>
      <Text preset="headingLarge" style={{ fontFamily: 'Satoshi-Black' }}>
        Eae
      </Text>
    </SafeAreaView>
  );
}

export default App;
