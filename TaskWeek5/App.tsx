import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTodos, TodoItem } from './hooks/useTodos';
import Row from './components/Row';

export default function App() {
  const [input, setInput] = useState<string>("")
  const {todos, addTodo, toggleTodo, deleteTodo} = useTodos()

  const handleInput = () => {
    const inputTrimmed = input.trim()
    if (!inputTrimmed) return
    addTodo(inputTrimmed)
    setInput("")
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Todo List</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Add new todo"
          onSubmitEditing={handleInput}
        />
        <TouchableOpacity style={styles.saveButton} onPress={handleInput}>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity> 
      </View>
      <FlatList<TodoItem>
        data={todos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({item}) => 
          <Row
            item={item}
            toggleText={toggleTodo}
            onDelete={deleteTodo}
          />}
        />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'stretch',
    justifyContent: 'center',
    padding: 8
  },
  title: {
    fontSize: 24,
    textAlign: 'center'
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  input: {
    flex: 1
  },
  saveButton: {
    padding: 8
  },
  saveText: {
    color: 'blue',
    fontSize: 18
  }
});
