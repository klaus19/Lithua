import { SafeAreaProvider } from 'react-native-safe-area-context';
import CenteredHeader from './src/ui/createStatusheader';

function App() {
  return (
    <SafeAreaProvider>
      <CenteredHeader />
    </SafeAreaProvider>
  );
}

export default App;
