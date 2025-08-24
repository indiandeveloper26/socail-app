// import React, { useState } from "react";
// import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, TextInput, Modal, Button } from "react-native";

// // ✅ Dummy posts
// const dummyPosts = [
//   {
//     id: "1",
//     user: { name: "Sahil" },
//     content: "This is my first post!",
//     image: "https://placekitten.com/400/200",
//     likes: 5,
//     comments: [{ id: "c1", text: "Nice post!" }],
//   },
//   {
//     id: "2",
//     user: { name: "Ravi" },
//     content: "Hello everyone!",
//     image: null,
//     likes: 2,
//     comments: [],
//   },
// ];

// const FeedScreen = () => {
//   const [posts, setPosts] = useState(dummyPosts);
//   const [selectedPost, setSelectedPost] = useState(null);
//   const [commentText, setCommentText] = useState("");

//   const handleLike = (postId) => {
//     setPosts((prev) =>
//       prev.map((p) =>
//         p.id === postId
//           ? { ...p, likes: p.likes + 1 }
//           : p
//       )
//     );
//   };

//   const handleComment = (postId) => {
//     if (commentText.trim() === "") return;
//     setPosts((prev) =>
//       prev.map((p) =>
//         p.id === postId
//           ? { ...p, comments: [...p.comments, { id: Date.now().toString(), text: commentText }] }
//           : p
//       )
//     );
//     setCommentText("");
//     setSelectedPost(null);
//   };

//   const renderItem = ({ item }) => (
//     <View style={styles.card}>
//       <Text style={styles.name}>{item.user.name}</Text>
//       <Text style={styles.content}>{item.content}</Text>
//       {item.image && <Image source={{ uri: item.image }} style={styles.image} />}
//       <View style={styles.actions}>
//         <TouchableOpacity onPress={() => handleLike(item.id)}>
//           <Text style={styles.actionText}>💖 {item.likes}</Text>
//         </TouchableOpacity>
//         <TouchableOpacity onPress={() => setSelectedPost(item)}>
//           <Text style={styles.actionText}>💬 {item.comments.length}</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );

//   return (
//     <View style={styles.container}>
//       <FlatList
//         data={posts}
//         keyExtractor={(item) => item.id}
//         renderItem={renderItem}
//       />

//       {/* Comment Modal */}
//       <Modal visible={!!selectedPost} animationType="slide" transparent={true}>
//         <View style={styles.modalContainer}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Comments</Text>
//             {selectedPost?.comments.map((c) => (
//               <Text key={c.id} style={styles.commentText}>• {c.text}</Text>
//             ))}
//             <TextInput
//               placeholder="Write a comment..."
//               value={commentText}
//               onChangeText={setCommentText}
//               style={styles.input}
//             />
//             <Button title="Post Comment" onPress={() => handleComment(selectedPost.id)} />
//             <Button title="Close" color="red" onPress={() => setSelectedPost(null)} />
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#f0f2f5", padding: 10 },
//   card: { backgroundColor: "#fff", padding: 15, borderRadius: 10, marginBottom: 10 },
//   name: { fontWeight: "bold", marginBottom: 5 },
//   content: { marginBottom: 10 },
//   image: { width: "100%", height: 200, borderRadius: 10, marginBottom: 10 },
//   actions: { flexDirection: "row", justifyContent: "space-between" },
//   actionText: { fontSize: 16 },
//   modalContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.5)" },
//   modalContent: { backgroundColor: "#fff", width: "90%", padding: 20, borderRadius: 10 },
//   modalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
//   commentText: { marginBottom: 5 },
//   input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 5, padding: 10, marginBottom: 10 },
// });

// export default FeedScreen;

















import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Modal,
  Button,
} from "react-native";

// ✅ Dummy posts
const dummyPosts = [
  {
    id: "1",
    user: { name: "Sahil" },
    content: "This is my first post!",
    image: "https://placekitten.com/400/200",
    likes: 5,
    comments: [{ id: "c1", text: "Nice post!" }],
  },
  {
    id: "2",
    user: { name: "Ravi" },
    content: "Hello everyone!",
    image: null,
    likes: 2,
    comments: [],
  },
];

const FeedScreen = () => {
  const [posts, setPosts] = useState(dummyPosts);
  const [selectedPost, setSelectedPost] = useState(null);
  const [commentText, setCommentText] = useState("");

  // new post states
  const [newPostModal, setNewPostModal] = useState(false);
  const [newContent, setNewContent] = useState("");
  const [newImage, setNewImage] = useState("");

  const handleLike = (postId) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId ? { ...p, likes: p.likes + 1 } : p
      )
    );
  };

  const handleComment = (postId) => {
    if (commentText.trim() === "") return;
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                { id: Date.now().toString(), text: commentText },
              ],
            }
          : p
      )
    );
    setCommentText("");
    setSelectedPost(null);
  };

  const handleAddPost = () => {
    if (!newContent.trim()) return;
    const newPost = {
      id: Date.now().toString(),
      user: { name: "You" },
      content: newContent,
      image: newImage || null,
      likes: 0,
      comments: [],
    };
    setPosts([newPost, ...posts]); // new post top par
    setNewContent("");
    setNewImage("");
    setNewPostModal(false);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.name}>{item.user.name}</Text>
      <Text style={styles.content}>{item.content}</Text>
      {item.image && (
        <Image source={{ uri: item.image }} style={styles.image} />
      )}
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => handleLike(item.id)}>
          <Text style={styles.actionText}>💖 {item.likes}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setSelectedPost(item)}>
          <Text style={styles.actionText}>💬 {item.comments.length}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* New Post Button */}
      <TouchableOpacity
        style={styles.newPostBtn}
        onPress={() => setNewPostModal(true)}
      >
        <Text style={styles.newPostText}>➕ New Post</Text>
      </TouchableOpacity>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />

      {/* Comment Modal */}
      <Modal visible={!!selectedPost} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Comments</Text>
            {selectedPost?.comments.map((c) => (
              <Text key={c.id} style={styles.commentText}>
                • {c.text}
              </Text>
            ))}
            <TextInput
              placeholder="Write a comment..."
              value={commentText}
              onChangeText={setCommentText}
              style={styles.input}
            />
            <Button
              title="Post Comment"
              onPress={() => handleComment(selectedPost.id)}
            />
            <Button
              title="Close"
              color="red"
              onPress={() => setSelectedPost(null)}
            />
          </View>
        </View>
      </Modal>

      {/* New Post Modal */}
      <Modal visible={newPostModal} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Create New Post</Text>
            <TextInput
              placeholder="What's on your mind?"
              value={newContent}
              onChangeText={setNewContent}
              style={styles.input}
            />
            <TextInput
              placeholder="Image URL (optional)"
              value={newImage}
              onChangeText={setNewImage}
              style={styles.input}
            />
            <Button title="Post" onPress={handleAddPost} />
            <Button
              title="Cancel"
              color="red"
              onPress={() => setNewPostModal(false)}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f2f5", padding: 10 },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  name: { fontWeight: "bold", marginBottom: 5 },
  content: { marginBottom: 10 },
  image: { width: "100%", height: 200, borderRadius: 10, marginBottom: 10 },
  actions: { flexDirection: "row", justifyContent: "space-between" },
  actionText: { fontSize: 16 },
  newPostBtn: {
    backgroundColor: "#4A90E2",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: "center",
  },
  newPostText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    backgroundColor: "#fff",
    width: "90%",
    padding: 20,
    borderRadius: 10,
  },
  modalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  commentText: { marginBottom: 5 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
});

export default FeedScreen;
