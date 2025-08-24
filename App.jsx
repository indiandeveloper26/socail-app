


import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import CreatePostScreen from './src/componentes/cratepost.jsx'
// 🔥 Import Screens
import Signup from "./src/screen/auth/register";
import LoginScreen from "./src/screen/auth/login";
import FeedScreen from "./src/componentes/post";
// 🔥 Import AuthProvider

const Stack = createNativeStackNavigator();

function RootStack() {
  return (
    <Stack.Navigator>
      {/* Auth Screens */}
      <Stack.Screen name="register" component={Signup} />
      <Stack.Screen name="Log" component={LoginScreen} />

      {/* Protected Screens */}

      <Stack.Screen name="Cratepost" component={CreatePostScreen} />
      <Stack.Screen name="Post" component={FeedScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
      <NavigationContainer>
        <RootStack />
      </NavigationContainer>
   
  );
}


