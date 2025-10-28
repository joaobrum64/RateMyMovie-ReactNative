import React, { useState, useEffect } from 'react';
import {View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert, Keyboard, ScrollView, TouchableWithoutFeedback,} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/StackNavigator';
import { addUsuario } from '../services/database';


export default function RegisterScreen() {
  
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [nome, setNome] = useState('');
  const [senha, setSenha] = useState('');
  const [foto, setFoto] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const fotoDefault = 'https://cdn-icons-png.flaticon.com/512/149/149071.png';

  useEffect(() => {
    
    const showSub = Keyboard.addListener('keyboardDidShow', (e) =>

      setKeyboardHeight(e.endCoordinates.height)
    );
    
    const hideSub = Keyboard.addListener('keyboardDidHide', () => setKeyboardHeight(0));

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);


  const pickImage = async () => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permissionResult.granted) {
        Alert.alert('Permissão negada', 'Permita o acesso à galeria.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.5,
        base64: true,
      });

      if (!result.canceled && result.assets?.[0]?.base64) {
        const base64 = `data:image/jpeg;base64,${result.assets[0].base64}`;
        setFoto(base64);
      }
    } 
    
    catch (error) {
      console.log('Erro ao selecionar imagem:', error);
    }

  };

  const takefoto = async () => {
    try {
      const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
      if (!permissionResult.granted) {
        Alert.alert('Permissão negada', 'Permita o acesso à câmera.');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.5,
        base64: true,
      });

      if (!result.canceled && result.assets?.[0]?.base64) {
        const base64 = `data:image/jpeg;base64,${result.assets[0].base64}`;
        setFoto(base64);
      }
    } 
    
    catch (error) {
      console.log('Erro ao tirar foto:', error);
    }

  };

  const handleRegister = async () => {
    if (!nome || !senha) {
      setError('Preencha usuário e senha');
      return;
    }

    try {
      
      const fotoFinal = foto || fotoDefault;
      
      await addUsuario(nome, senha, fotoFinal);
      
      setNome('');
      setSenha('');
      setFoto(null);
      setError('');

      navigation.replace('Login');
    } 
    
    catch (e: any) {
      console.log('Erro ao registrar usuário:', e);
      setError(e.message || 'Erro ao registrar usuário. Já existe?');
    }

  };

  return (

    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      
      <ScrollView
        contentContainerStyle={[styles.scrollContainer, { paddingBottom: keyboardHeight || 40 }]}
        keyboardShouldPersistTaps="handled"
      >

        <Text style={styles.titulo}>Crie sua conta</Text>

        <View style={styles.imageRow}>
          
          <TouchableOpacity onPress={takefoto} style={styles.iconButton}>

            <FontAwesome name="camera" size={24} color="#000021" />

          </TouchableOpacity>

          <Image
            source={{ uri: foto || fotoDefault }}
            style={styles.imagePreview}
          />

          <TouchableOpacity onPress={pickImage} style={styles.iconButton}>

            <FontAwesome name="folder" size={24} color="#000021" />

          </TouchableOpacity>

        </View>

        <TextInput
          placeholder="Usuário"
          placeholderTextColor="gold"
          value={nome}
          onChangeText={setNome}
          style={styles.input}
        />

        <TextInput
          placeholder="Senha"
          placeholderTextColor="gold"
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
          style={styles.input}
        />

        {error !== '' && <Text style={styles.error}>{error}</Text>}

        <TouchableOpacity style={styles.button} onPress={handleRegister}>
          
          <Text style={styles.buttonTexto}>Registrar</Text>

        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')}>

          <Text style={styles.linkLogin}>Já tem conta? Faça login</Text>

        </TouchableOpacity>

      </ScrollView>

    </TouchableWithoutFeedback>

  );
}

const styles = StyleSheet.create({
  
  scrollContainer: {flexGrow: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 16, backgroundColor: '#000021',},

  titulo: {fontSize: 32, fontWeight: 'bold', color: 'gold', marginBottom: 32, textAlign: 'center',},
  
  imageRow: {flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 24,},
  
  imagePreview: {width: 120, height: 120, borderRadius: 60, borderWidth: 2, borderColor: 'gold',},

  iconButton: {backgroundColor: 'gold', borderRadius: 50, padding: 10,},

  input: {width: '80%', borderWidth: 1, borderColor: 'gold', color: 'gold', padding: 14, borderRadius: 8, marginBottom: 16, fontSize: 16,},
  
  button: {backgroundColor: 'gold', paddingVertical: 14, paddingHorizontal: 40, borderRadius: 10, marginTop: 10, marginBottom: 10, width: '80%', alignItems: 'center',},
  
  buttonTexto: {color: '#000021', fontWeight: 'bold', fontSize: 18,},
  
  linkLogin: {color: 'gold', fontSize: 16, marginTop: 10, textAlign: 'center',},

  error: {color: 'red', marginBottom: 12, textAlign: 'center',},

});