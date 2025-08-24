



// // import React, { useState } from "react";
// // import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
// // import { useNavigation } from "@react-navigation/native";
// // import api from "../../api/authapi.js";

// // const SignupScreen = () => {
// //   const [form, setForm] = useState({ name: "", email: "", password: "" });
// //   const navigation = useNavigation();

// //   const handleSignup = async () => {
// //     if (!form.name || !form.email || !form.password) {
// //       Alert.alert("Error", "Please fill all fields");
// //       return;
// //     }

// //     try {
// //       const res = await api.post("/api/register", form); // ✅ Correct endpoint
// //       console.log("Signup Response:", res.data);

// //       Alert.alert("Success", "Account created successfully!", [
// //         {
// //           text: "OK",
// //           onPress: () => navigation.navigate("Log"), // ✅ Redirect to login screen
// //         },
// //       ]);
// //     } catch (error) {
// //       console.log("Signup Error:", error.response?.data || error.message);
// //       Alert.alert(
// //         "Signup Failed",
// //         error.response?.data?.message || "Something went wrong. Try again."
// //       );
// //     }
// //   };

// //   return (
// //     <View style={styles.container}>
// //       <Text style={styles.title}>Create Account</Text>

// //       <TextInput
// //         placeholder="Name"
// //         style={styles.input}
// //         value={form.name}
// //         onChangeText={(text) => setForm({ ...form, name: text })}
// //       />
// //       <TextInput
// //         placeholder="Email"
// //         style={styles.input}
// //         value={form.email}
// //         onChangeText={(text) => setForm({ ...form, email: text })}
// //         keyboardType="email-address"
// //         autoCapitalize="none"
// //       />
// //       <TextInput
// //         placeholder="Password"
// //         style={styles.input}
// //         value={form.password}
// //         onChangeText={(text) => setForm({ ...form, password: text })}
// //         secureTextEntry
// //       />

// //       <TouchableOpacity style={styles.btn} onPress={handleSignup}>
// //         <Text style={styles.btnText}>Sign Up</Text>
// //       </TouchableOpacity>

// //       <Text style={styles.link} onPress={() => navigation.navigate("Log")}>
// //         Already have an account? Login
// //       </Text>
// //     </View>
// //   );
// // };

// // export default SignupScreen;

// // const styles = StyleSheet.create({
// //   container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#fff" },
// //   title: { fontSize: 26, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
// //   input: {
// //     borderWidth: 1,
// //     borderColor: "#ccc",
// //     borderRadius: 8,
// //     padding: 12,
// //     marginBottom: 15,
// //     fontSize: 16,
// //   },
// //   btn: { backgroundColor: "#4A90E2", padding: 15, borderRadius: 8, alignItems: "center" },
// //   btnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
// //   link: { marginTop: 15, textAlign: "center", color: "#4A90E2" },
// // });






















// import React, { useState, useContext } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
// } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import api from "../../api/authapi.js";

// const SignupScreen = () => {
//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const navigation = useNavigation();







// const handleSignup = async () => {
//   if (!form.name || !form.email || !form.password) {
//     Alert.alert("Error", "Please fill all fields");
//     return;
//   }

//   try {
//     const res = await api.post("/api/register", form);
//     console.log("Signup Response:", res.data);

//     // 🔥 assume server response = { token, user: { name, email } }
//     const { token, user } = res.data;

//     // ✅ context login call → token + user global state + AsyncStorage me save hoga
 

//     Alert.alert("Success", "Account created successfully!", [
//       {
//         text: "OK",
//         onPress: () => navigation.navigate("Post"), // ✅ direct Post page
//       },
//     ]);
//   } catch (error) {
//     console.log("Signup Error:", error.response?.data || error.message);
//     Alert.alert(
//       "Signup Failed",
//       error.response?.data?.message || "Something went wrong. Try again."
//     );
//   }
// };


//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Create Account</Text>

//       <TextInput
//         placeholder="Name"
//         style={styles.input}
//         value={form.name}
//         onChangeText={(text) => setForm({ ...form, name: text })}
//       />
//       <TextInput
//         placeholder="Email"
//         style={styles.input}
//         value={form.email}
//         onChangeText={(text) => setForm({ ...form, email: text })}
//         keyboardType="email-address"
//         autoCapitalize="none"
//       />
//       <TextInput
//         placeholder="Password"
//         style={styles.input}
//         value={form.password}
//         onChangeText={(text) => setForm({ ...form, password: text })}
//         secureTextEntry
//       />

//       <TouchableOpacity style={styles.btn} onPress={handleSignup}>
//         <Text style={styles.btnText}>Sign Up</Text>
//       </TouchableOpacity>

//       <Text style={styles.link} onPress={() => navigation.navigate("Log")}>
//         Already have an account? Login
//       </Text>
//     </View>
//   );
// };

// export default SignupScreen;

// const styles = StyleSheet.create({
//   container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#fff" },
//   title: { fontSize: 26, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 8,
//     padding: 12,
//     marginBottom: 15,
//     fontSize: 16,
//   },
//   btn: { backgroundColor: "#4A90E2", padding: 15, borderRadius: 8, alignItems: "center" },
//   btnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
//   link: { marginTop: 15, textAlign: "center", color: "#4A90E2" },
// });











import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage"; // 👈 add this
import api from "../../api/authapi.js";

const SignupScreen = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigation = useNavigation();


const handleSignup = async () => {
  if (!form.name || !form.email || !form.password) {
    Alert.alert("Error", "Please fill all fields");
    return;
  }

  try {
    const res = await api.post("/api/register", form);
    console.log("Signup Response:", res.data);

    // 🔥 destructure response
    const { token, name, email, _id } = res.data;

    // ✅ Save token + user to AsyncStorage
    await AsyncStorage.setItem("token", token);
    await AsyncStorage.setItem(
      "user",
      JSON.stringify({ _id, name, email })
    );

    console.log("✅ Saved token + user in storage");
navigation.navigate("Post")
  } catch (error) {
    console.log("Signup Error:", error.response?.data || error.message);
  error.response?.data?.message || "Something went wrong. Try again."
    
  }
};


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      <TextInput
        placeholder="Name"
        style={styles.input}
        value={form.name}
        onChangeText={(text) => setForm({ ...form, name: text })}
      />
      <TextInput
        placeholder="Email"
        style={styles.input}
        value={form.email}
        onChangeText={(text) => setForm({ ...form, email: text })}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Password"
        style={styles.input}
        value={form.password}
        onChangeText={(text) => setForm({ ...form, password: text })}
        secureTextEntry
      />

      <TouchableOpacity style={styles.btn} onPress={handleSignup}>
        <Text style={styles.btnText}>Sign Up</Text>
      </TouchableOpacity>

      <Text style={styles.link} onPress={() => navigation.navigate("Log")}>
        Already have an account? Login
      </Text>
    </View>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  btn: { backgroundColor: "#4A90E2", padding: 15, borderRadius: 8, alignItems: "center" },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  link: { marginTop: 15, textAlign: "center", color: "#4A90E2" },
});
