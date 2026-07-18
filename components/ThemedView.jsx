import {  StyleSheet, useColorScheme,  View } from 'react-native'
import React from 'react'

import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Colors } from '../constants/Color'


const ThemedView = ({ style, safe = false, ...props }) => {
  const colorScheme = useColorScheme()
  const theme = Colors[colorScheme] ?? Colors.light

  if(!safe) 
  return (
    <View style = {[style,{ backgroundColor: theme.background }]}
    {...props} />

  )
  const insets = useSafeAreaInsets()
  return (
    <View style = {[style,{ backgroundColor: theme.background,
      paddingTop: insets.top,
      paddingBottom: insets.bottom,
      paddingLeft: insets.left,
      paddingRight: insets.right
     },style]}
    {...props} />
  )
}

export default ThemedView

const styles = StyleSheet.create({

})