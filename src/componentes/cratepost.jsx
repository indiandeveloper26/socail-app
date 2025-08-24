import React, { useState } from "react";
import { View, TextInput, Button, Image, Text, StyleSheet, Alert } from "react-native";
import * as ImagePicker from "expo-image-picker"; // Agar expo use kar rahe ho
import axios from "axios";

const CreatePostScreen = ({ userId, token }) => {
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  // Image picker function
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handlePost = async () => {
    if (!content.trim() && !image) {
      Alert.alert("Error", "Content or image required!");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("user", userId);
      formData.append("content", content);
      if (image) {
        const filename = image.split("/").pop();
        const match = /\.(\w+)$/.exec(filename);
        const type = match ? `image/${match[1]}` : `image`;
        formData.append("image", {
          uri: image,
          name: filename,
          type,
        });
      }

      const res = await axios.post("http://YOUR_BACKEND_URL/api/posts", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`, // agar auth use kar rahe ho
        },
      });

      Alert.alert("Success", "Post created!");
      setContent("");
      setImage(null);
    } catch (err) {
      console.log(err);
      Alert.alert("Error", "Could not create post.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="What's on your mind?"
        style={styles.input}
        value={content}
        onChangeText={setContent}
        multiline
      />

      {image && <Image source={{ uri: image }} style={styles.image} />}

      <Button title="Pick Image" onPress={pickImage} />
      <Button title={loading ? "Posting..." : "Post"} onPress={handlePost} disabled={loading} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
    minHeight: 80,
    textAlignVertical: "top",
  },
  image: {
    width: "100%",
    height: 200,
    marginBottom: 15,
    borderRadius: 8,
  },
});

export default CreatePostScreen;
