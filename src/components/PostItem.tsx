import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Post } from '../types/Post';

interface PostProp{
    post : Post
}
const PostItem = ({post} : PostProp) => {
  return (
    <View style={styles.card}>
      <Text style={{color : 'white'}}>{post.title}</Text>
      <Text style={{color : 'white'}}>{post.body}</Text>
    </View>
  );
}


export default PostItem

const styles = StyleSheet.create({
    card : {
        paddingVertical : 20,
        paddingHorizontal : 10,
        marginHorizontal : 20,
        marginVertical : 10,
        borderRadius : 20,
        backgroundColor : 'red',
        borderWidth : 1,

    }
})