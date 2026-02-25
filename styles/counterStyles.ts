import { StyleSheet } from 'react-native';
import { Colors } from './colors';

export const counterStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  backBtn: {
    position: 'absolute',
    top: 60,
    left: 20,
  },
  backText: {
    fontSize: 18,
    color: Colors.primary,
    fontWeight: '600',
  },
  label: {
    fontSize: 20,
    color: Colors.gray,
    marginBottom: 10,
  },
  counterValue: {
    fontSize: 100,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 40,
  },
});