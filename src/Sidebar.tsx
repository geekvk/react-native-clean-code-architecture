import { StyleSheet, Text, View } from 'react-native'
import React, { useContext } from 'react'
import UserContext from './context/UserContext';

const Sidebar = () => {
    const user = useContext(UserContext);
    if(!user){
      return(
        <View>
        <Text>Not available</Text>
      </View>
      )
    }return(
      <View>
          <Text>{ user.name }</Text>
          <Text>Subscribed: {user.isSubscribed ? 'Yes' : 'No'}</Text>
      </View>
    )
}

export default Sidebar

const styles = StyleSheet.create({})