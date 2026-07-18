import { StyleSheet, useColorScheme, Text, View } from 'react-native'
import React from 'react'
import { Colors } from '../constants/Color'

const ThemedCard = ({ style, ...props }) => {
  const colorScheme = useColorScheme()
  const theme = Colors[colorScheme] ?? Colors.light
  return (
    <View style = {[styles.card,{ backgroundColor: theme.uiBackground },style]}
    {...props} />

  )
}

export default ThemedCard

const styles = StyleSheet.create({
        card: {
        borderRadius: 5,
        padding: 20,
    }
})