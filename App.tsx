import { View, Text } from 'react-native'
import React, { useState } from 'react'
import Dashboard from './src/Dashboard';
import UserContext from './src/context/UserContext';
import { User } from './src/model/User';
import useCustom from './src/hooks/useCustom';
import PostListScreen from './src/screens/PostListScreen';
import { Provider } from 'react-redux'
import { store } from './src/redux/store/store';
/* 
REDUX

store
*/
// interface CounterState{
//   number : number,

// }

// interface UserState{
//   isSignedIn : boolean
// }


// actions
const increament = { action : "INCREAMENT", payload : 1 };
const decreament = { action : "DECREMENT", payload : 1 };

const login = { action : "LOGIN"};


function App() {
  const[user] = useState<User>({
    isSubscribed : true,
    name : "John"
  });
  const value = useCustom();
  return (
    
          //<UserContext.Provider value={user}>
          <Provider store={store}>
              <View style={{
                  flex : 1,
                  alignItems : 'center',
                  backgroundColor : 'white',
                  justifyContent : 'center'
              }}>
                <PostListScreen/>
              </View>
              </Provider>
          //</UserContext.Provider>
  )
}

export default App