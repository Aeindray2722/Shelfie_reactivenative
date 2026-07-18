import { Image, useColorScheme , StyleSheet } from 'react-native'
import React from 'react'
import { Colors } from '../constants/Color'
import DarkLogo from '../assets/img/react_dark.png'
import LightLogo from '../assets/img/images.png'

const ThemedLogo = ({...props}) => {
  const colorScheme = useColorScheme()
  const logo = colorScheme === 'dark' ? DarkLogo : LightLogo
  return (
    <Image source={logo} {...props}/>

  )
}

export default ThemedLogo

const styles = StyleSheet.create({

})