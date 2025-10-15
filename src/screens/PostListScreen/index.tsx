import { ActivityIndicator, FlatList, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import PostItem from '../../components/PostItem'
import { Post } from '../../types/Post'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import useFetchPost from '../../hooks/useFetchPost'
import { useSelector } from 'react-redux'
import { RootState } from '../../redux/store/store'
import useCreatePost from '../../hooks/useCreatePost'
import { NewPostPayload } from '../../redux/store/post/postSlice'


const PostListScreen = () => {
    const status = useFetchPost();
    const{list : posts, error } = useSelector((state : RootState) => state.post);

    const{
        createPostAction,
        creationStatus,
        creationError,
        isSubmitting, 
        isCreationSuccess,
    } = useCreatePost()

    if (status === 'loading' || status === 'idle') {
        return (
            <Text>Loading posts...</Text>
        );
    }

    if (status === 'failed') {
        return (
            <Text>Error {error}</Text>
        );
    }
    const addNewPost = () => {
        const post : NewPostPayload  = {
            title: "appappappappappappappappappappa",
            body: "Fsdff",
            userId: 1
        }
        createPostAction(post);
    }
  return ( 
    <SafeAreaProvider style={{
        flex : 1,
        width : '100%'
    }}>
        <SafeAreaView style={styles.container}>
            <View style={{
                width : '100%',
                maxHeight : 600
            }}>
                <FlatList
                data={posts}
                 keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={{
                        alignItems : 'flex-start',
                        borderWidth : 1,
                        marginBottom : 10,
                        borderRadius : 10,
                        paddingHorizontal : 15,
                        paddingVertical : 10
                    }}>
                        <Text>{item.title}</Text>
                    </View>
                )}
            />
            </View>
        <TouchableOpacity style={{
            borderWidth :1,
            alignItems : 'center',
            margin : 30,
            paddingVertical : 10,
            borderRadius : 20,
            backgroundColor : 'blue'
        }} onPress={addNewPost}>
            <Text style={{
                color : 'white',
                fontWeight : 'bold',
                fontSize : 18
            }}>Add New </Text>
        </TouchableOpacity>
        </SafeAreaView>
      
    </SafeAreaProvider>
  )
}

export default PostListScreen

const styles = StyleSheet.create({
    container: {
    flex: 1,
    marginTop: StatusBar.currentHeight || 0,
    marginHorizontal : 10
  },
})