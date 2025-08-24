// import React, { createContext, useState, useEffect } from "react";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// // 🔥 tumhara axios instance

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null); // { name, email }
//   const [token, setToken] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Load user from storage on app start
//   useEffect(() => {
//     const loadStorageData = async () => {
//       try {
//         const storedToken = await AsyncStorage.getItem("token");
//         const storedUser = await AsyncStorage.getItem("user");
//         if (storedToken && storedUser) {
//           setToken(storedToken);
//           setUser(JSON.parse(storedUser));
//         }
//       } catch (e) {
//         console.log("Error loading storage:", e);
//       } finally {
//         setLoading(false);
//       }
//     };
//     loadStorageData();
//   }, []);

//   // Save token + user in storage
//   const login = async (data) => {
//     setToken(data.token);
//     setUser(data.user);
//     await AsyncStorage.setItem("token", data.token);
//     await AsyncStorage.setItem("user", JSON.stringify(data.user));
//   };

//   const logout = async () => {
//     setToken(null);
//     setUser(null);
//     await AsyncStorage.removeItem("token");
//     await AsyncStorage.removeItem("user");
//   };

//   return (
//     <AuthContext.Provider value={{ user, token, loading, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };




















import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // { name, email }
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from storage on app start
  useEffect(() => {
    const loadStorageData = async () => {
      try {
        const storedToken = await AsyncStorage.getItem("token");
        const storedUser = await AsyncStorage.getItem("user");
        if (storedToken && storedUser) {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));
        }
      } catch (e) {
        console.log("Error loading storage:", e);
      } finally {
        setLoading(false);
      }
    };
    loadStorageData();
  }, []);

  // Save token + user in storage
  const login = async (data) => {
    setToken(data.token);
    setUser(data.user);
    await AsyncStorage.setItem("token", data.token);
    await AsyncStorage.setItem("user", JSON.stringify(data.user));
  };

  const logout = async () => {
    setToken(null);
    setUser(null);
    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
