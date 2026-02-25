import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Colors } from '../styles/colors';

// Mendefinisikan tipe data untuk props
interface CustomButtonProps {
  title: string;
  onPress: () => void;
  color?: string; 
  style?: object; 
}

const CustomButton = ({ title, onPress, color, style }: CustomButtonProps) => {
  return (
    <TouchableOpacity 
      activeOpacity={0.7} 
      style={[
        styles.button, 
        color ? { backgroundColor: color } : null, 
        style
      ]} 
      onPress={onPress}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
    width: '100%',
    // Shadow untuk iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Elevation untuk Android
    elevation: 3,
  },
  text: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});

export default CustomButton;