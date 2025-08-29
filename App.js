/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useMemo, useState } from 'react';
import { Pressable, StatusBar, StyleSheet, Text, TextInput, useColorScheme, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const CustomTextInput = () => {
  const [text, setText] = useState('');
  const [focus, setFocus] = useState(false);

  const handleChange = (value) => {
    setText(value);
  }

  const clean = () => setText('');

  const showLabel = useMemo(() => focus || text.length > 0, [focus, text]);
  return (
    <View>
      {showLabel && <Text style={styles.inputLabel}>Correo electrónico</Text>}
      <TextInput
        style={styles.input}
        placeholderTextColor="#7876B1"
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        placeholder={focus ? '' : 'Escribe tu correo electrónico'}
        value={text}
        onChangeText={handleChange}
        autoCorrect={false}
        autoCapitalize="none"
      />
      {focus && 
      <Pressable style={styles.closeBtn} onPress={clean}>
        <Text style={styles.closeIcon}>X</Text>
      </Pressable>}
    </View>
  );
}

function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <CustomTextInput />
      </View>
    </View>
  );
}

const Stack = createNativeStackNavigator();

function RootStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
    </Stack.Navigator>
  );
}

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <NavigationContainer>
        <RootStack />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  inputContainer: {
    marginTop: 20,
    marginHorizontal: 20,
    height: '100%',
  },
  input: {
    height: 60,
    borderRadius: 15,
    backgroundColor: '#141534',
    width: '100%',
    borderWidth: 1.5,
    borderColor: '#1D1C47',
    paddingLeft: 20,
    color: 'white',
    fontWeight: 'bold',
  },
  inputText: {
    color: '#7876B1',
    fontSize: 18,
    fontWeight: '500',
  },
  inputLabel: {
    color: '#7D77FF',
    fontSize: 10,
    position: 'absolute',
    left: 20,
    top: 10,
    zIndex: 99999,
  },
  closeBtn: {
    width: 25,
    height: 25,
    borderRadius: 25,
    backgroundColor: '#30305E',
    padding: 5,
    position: 'absolute',
    right: 20,
    top: 18,
  },
  closeIcon: {
    color: 'white',
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
  }
});

export default App;
