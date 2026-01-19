<template>
  <div class="page">
    <p v-if="userEmail" class="user-email">Logged in as: {{ userEmail }}</p>
    <h1 class="title">My Blog ✨</h1>


    <div class="form-card">
      <h2>Add New Post</h2>

      <input v-model="newPost.title" type="text" placeholder="Post Title" />
      <input v-model="newPost.category" type="text" placeholder="Category" />
      <textarea v-model="newPost.description" placeholder="Short Description"></textarea>
      <textarea v-model="newPost.content" placeholder="Post Content"></textarea>

      <button @click="addPost">Publish</button>
    </div>


    <div class="posts">
      <div class="post-card" v-for="post in posts" :key="post.id">
        <h3>{{ post.title }}</h3>
        <span class="category">{{ post.category }}</span>
        <p class="desc">{{ post.description }}</p>
        <p class="content">{{ post.content }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import (auth)
import { auth } from "@/firebase/config";
import { ref } from "vue";

const posts = ref([
  {
    id: 1,
    title: "First Post",
    category: "Life",
    description: "This is a short description",
    content: "This is the full content of the post"
  }
]);

const newPost = ref({
  title: "",
  category: "",
  description: "",
  content: ""
});

function addPost() {
  if (!newPost.value.title || !newPost.value.content) return;

  posts.value.unshift({
    id: Date.now(),
    ...newPost.value
  });

  newPost.value = {
    title: "",
    category: "",
    description: "",
    content: ""
  };
}
const userEmail = ref('');
if (auth.currentUser) {
  userEmail.value = auth.currentUser.email;
}

</script>

<style scoped>
.page { max-width: 900px; margin: auto; padding: 30px; font-family: "Poppins", sans-serif; }
.title { text-align: center; margin-bottom: 30px; }
.form-card { background: #fff; padding: 20px; border-radius: 12px; box-shadow: 0 10px 20px rgba(0,0,0,0.08); margin-bottom: 40px; }
input, textarea { width: 100%; margin-bottom: 12px; padding: 10px; border-radius: 8px; border: 1px solid #ddd; font-family: inherit; }
textarea { min-height: 80px; }
button { width: 100%; padding: 10px; background: #4f46e5; color: white; border: none; border-radius: 8px; cursor: pointer; }
button:hover { background: #4338ca; }
.posts { display: grid; gap: 20px; }
.post-card { background: #f9fafb; padding: 20px; border-radius: 12px; box-shadow: 0 5px 15px rgba(0,0,0,0.05); }
.post-card h3 { margin-bottom: 5px; }
.category { font-size: 12px; color: #6366f1; }
.desc { margin: 10px 0; color: #555; }
.content { color: #333; }
</style>
