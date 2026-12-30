import { View, StyleSheet, Platform, StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';

const amount = 15000;

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <Header
        heading='Mafube Precasts'
        subHeading='Business Dashboard'
      />
      <Dashboard/>
      <Footer companyName='Duetone Tech Solutions' />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container : {
    flex: 1,
    alignItems : 'stretch',
    justifyContent: 'flex-start',
    paddingHorizontal: 0,
    backgroundColor: '#E5E4E2',
    width: '100%',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight: 0
  }
})

