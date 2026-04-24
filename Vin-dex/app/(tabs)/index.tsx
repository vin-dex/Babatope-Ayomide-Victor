import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>Babatope Ayomide Victor</Text>
      <Text style={styles.matric}>RUN/CMP/22/12871</Text>
      <Text style={styles.course}>CSC 452 - Git Assignment</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontSize: 24,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  matric: {
    fontSize: 18,
    color: '#e0e0e0',
    marginTop: 10,
  },
  course: {
    fontSize: 16,
    color: '#aaaaaa',
    marginTop: 20,
  },
});