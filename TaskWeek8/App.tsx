import { StatusBar } from 'expo-status-bar'
import { useEffect, useState } from 'react'
import { StyleSheet, Text, TextInput, View, TouchableOpacity, ScrollView } from 'react-native'
import { SafeAreaProvider,SafeAreaView } from 'react-native-safe-area-context'
import { firestore, collection, addDoc, ToDo, serverTimestamp, query, orderBy, onSnapshot, doc, updateDoc, deleteDoc  } from './firebase/Config'
import { TodoItem } from './types/Todo'


export default function App() {
  const [todos, setTodos] = useState<TodoItem[]>([])
  const [input, setInput] = useState<string>("")
  const [isSending, setIsSending] = useState(false)

  useEffect(() => {
    const colRef = collection(firestore, ToDo)
    const q = query(colRef, orderBy('created', 'desc'))
    const unsubscribe = onSnapshot(q, (snap) => {
      const rows: TodoItem[] = snap.docs.map(d => {
        const data = d.data() as { 
          text?: string
          completed?: boolean
          created?: {toDate?: () => Date} | null
        }
        return {
          id: d.id,
          text: data.text ?? '',
          completed: data.completed ?? false,
          created: formatTime(data.created)
        }
      })
      setTodos(rows)
    }, (err) => {
      console.error('onSnapshot error', err)
    })
    return () => { unsubscribe() }
  }, [])

  const handleSend = async (): Promise<void> => {
    if (!input.trim() || isSending) return
    setIsSending(true)
    try {
      const colRef = collection(firestore, ToDo)
      await addDoc(colRef, {
        text: input.trim(),
        completed: false,
        created: serverTimestamp(),
      })
      setInput('')
    } catch (err) {
      console.error('Failed to save todo', err)
    } finally {
      setIsSending(false)
    }
  }

  const handleToggle = async (item: TodoItem): Promise<void> => {
    try {
      const todoRef = doc(firestore, ToDo, item.id)
      await updateDoc(todoRef, {
        completed: !item.completed
      })
    } catch (err) {
      console.error('Failed to toggle todo', err)
    }
  }

  const handleDelete = async (item: TodoItem): Promise<void> => {
    try {
      const todoRef = doc(firestore, ToDo, item.id)
      await deleteDoc(todoRef)
    }catch (err) {
      console.error('Failed to delete todo', err)
    }
  }

  //Time in a correct format. For todos date is enough and means we dont have to worry with timezones that much
  const formatTime = (value: { toDate?: () => Date } | null | undefined): string => {
    if (!value?.toDate) return 'unknown'
    const date = value.toDate()
    const day = String(date.getDate()).padStart(2, '0')
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const year = String(date.getFullYear()).slice(-2)
    // const hours = String(date.getHours()).padStart(2, '0')
    // const minutes = String(date.getMinutes()).padStart(2, '0')

    return `${day}/${month}/${year}` // ${hours}:${minutes}`
  }


  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Todo List</Text>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder="Add new todo"
            editable={!isSending}
            onSubmitEditing={handleSend}
          />
          <TouchableOpacity style={styles.saveButton} onPress={handleSend} disabled={isSending}>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>
        </View>
        <ScrollView
          style={styles.list}
          contentContainerStyle={styles.listContent}
        >
          {todos.map((item) => (
            <View key = {item.id} style={styles.todoRow}>
              <TouchableOpacity
              style={styles.todoItem}
              onPress={() => handleToggle(item)}
              >
                <Text style={item.completed ? styles.completed : undefined}>
                  {item.created} : {item.text}
                </Text>
              </TouchableOpacity>
              {item.completed && <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => handleDelete(item)}
                >
                <Text style={styles.deleteText}>Delete</Text>
                </TouchableOpacity>}
            </View>
          ))}
        </ScrollView>
        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  )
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
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
  },
  input: {
    flex: 1
  },
  saveButton: {
    padding: 4,
    marginRight: 4,
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: '#ccc'
  },
  saveText: {
    color: 'blue',
    fontSize: 18
  },
  list: {
    width: '100%',
    marginTop: 8
  },
  listContent: {
    paddingBottom: 16
  },
  todoRow: {
    flexDirection: 'row',
    padding: 4,
    margin: 4,
    borderColor: '#c1c0c0',
    borderWidth: 1,
    borderRadius: 8,
    alignItems: 'center'
  },
  todoItem: {
    flex: 1,
    minWidth: 0
  },
  completed: {
    textDecorationLine: 'line-through',
    color: '#888'
  },
  deleteButton: {
    paddingLeft: 4,
    paddingRight: 4,
    borderWidth: 1,
    borderRadius: 6,
    backgroundColor: '#ccc'
  },
  deleteText: {
    color: 'red'
  },
})
