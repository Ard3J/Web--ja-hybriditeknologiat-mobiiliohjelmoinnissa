import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TodoItem } from './types/Todo';
import Row from './components/Row';

const STORAGE_KEY = 'TODO_LIST'

export default function App() {
  const [input, setInput] = useState<string>("")
  const [todos, setTodos] = useState<TodoItem[]>([])
  const [isLoaded, setIsLoaded] = useState<boolean>(false)

  useEffect(() => {
    (async () => {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY)
        if (json) setTodos(JSON.parse(json))
      } catch (error) {
        console.error(error)
      } finally {
        setIsLoaded(true)
      }
    })()
  },[])

  useEffect(() => {
    if(!isLoaded) return
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos)).catch((error) => {
      console.error(error)
    })
  },[todos, isLoaded])

  const addTodo = () => {
    const inputTrimmed = input.trim()
    if (!inputTrimmed) return
    setTodos((prev) => [
      ...prev,
      {id: Date.now(), text: inputTrimmed, completed: false},
    ])
    setInput('')
  }

  const toggleTodo = (id: number) => {
    setTodos((prev) => 
      prev.map((todos) => 
        todos.id === id ? {...todos, completed: !todos.completed} : todos
      )
    )
  }

  //Lisätty delete, käy järkeen ja harjoituksen vuoksi 
  const removeTodo = (id: number) => {
    setTodos((prev) =>
      prev.filter((todo) => todo.id !== id)
    )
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
          onSubmitEditing={addTodo}
        />
        <TouchableOpacity style={styles.saveButton} onPress={addTodo}>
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
            onDelete={removeTodo}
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
