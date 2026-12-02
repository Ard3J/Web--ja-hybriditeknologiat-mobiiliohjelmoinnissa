import { View, Text, StyleSheet, TouchableOpacity } from "react-native"
import { TodoItem } from "../hooks/useTodos";

interface TodoRowProps {
  item: TodoItem,
  toggleText: (id: number) => void,
  onDelete: (id: number) => void
}

export default function Row({item, toggleText, onDelete}: TodoRowProps) {
  return (
    <View style = {styles.todoRow}>
      <TouchableOpacity
        style={styles.textButton}
        onPress={() => toggleText(item.id)}
      >
        <Text
          style = {[styles.todoText,
          item.completed && styles.completedText
          ]}
        >
          {item.text}
        </Text>
        {item.completed && <View style={styles.lineThrough} />}
      </TouchableOpacity>
      {item.completed && <TouchableOpacity    //Delete näkyy vain jos tehtävä completed
        style={styles.deleteButton}
        onPress={() => onDelete(item.id)}
      >
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>}
    </View>
  )
}

const styles = StyleSheet.create({
  todoRow: {
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
    padding: 4,
    margin: 4,
    borderColor: '#c1c0c0',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 8,
    alignItems: 'center'
  },
  textButton: {
    flex: 1,
    minWidth: 0
  },
  todoText: {
    color: '#000'
  },
  completedText: {
    textDecorationLine: 'line-through',   //Ei toimi jostain syystä, erikseen piirretty lineThrought käytössä
    color: '#888',
  },
  lineThrough: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '50%',
    height: 1.5,
    backgroundColor: '#888',
  },
  deleteButton: {
    borderWidth: 1,
    borderRadius: 6,
    backgroundColor: '#b5b5b5'
  },
  deleteText: {
    color: 'red'
  },
});
