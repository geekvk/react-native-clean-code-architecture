import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store/store';
import { decrement, increament } from '../../redux/store/counter/counterSlice';

const Counter = () => {
    const count = useSelector((state : RootState) => state.counter.value);
    const dispatch = useDispatch();

  return (
    <View>
      <Text>{count}</Text>
      <TouchableOpacity onPress={() => dispatch(increament(10))}>
        <Text>Increment</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => dispatch(decrement(1))}>
        <Text>Decrement</Text>
      </TouchableOpacity>
    </View>
  )
}

export default Counter

const styles = StyleSheet.create({})