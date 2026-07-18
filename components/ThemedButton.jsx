import { Pressable, StyleSheet } from 'react-native'
import { Colors } from '../constants/Color'

function ThemedButton({ children, style, ...props }) {
  return (
    <Pressable
      {...props}
      style={({ pressed }) => [
        styles.btn,
        pressed && styles.pressed,
        style
      ]}
    >
      {children}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 5,
  },
  pressed: {
    opacity: 0.8
  }
})

export default ThemedButton