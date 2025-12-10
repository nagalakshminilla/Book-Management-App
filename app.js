// Import the functions you need from the SDKs you need

import { onSnapshot, query, orderBy } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional



import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-app.js";
import {
  getFirestore, collection, addDoc, onSnapshot, query, orderBy, doc, updateDoc, deleteDoc
} from "https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAKaVNw1moUhe-n4FGUVZru4VFvK4UZxsU",
  authDomain: "book-management-1ce79.firebaseapp.com",
  projectId: "book-management-1ce79",
  storageBucket: "book-management-1ce79.firebasestorage.app",
  messagingSenderId: "1055806214870",
  appId: "1:1055806214870:web:b8125e71df782f79d9af77",
  measurementId: "G-5LS1ZNLT3Q"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const booksCol = collection(db, 'books');

const grid = document.getElementById('books-grid');
const form = document.getElementById('addBookForm');

function renderBooks(books){
  grid.innerHTML = '';
  books.forEach(b => {
    const card = document.createElement('div');
    card.className = 'book-card';
    card.innerHTML = `
      <img src="${b.coverImageURL}" alt="${b.title}" style="width:100%;height:200px;object-fit:cover"/>
      <h3>${b.title}</h3>
      <p>Author: <span class="author">${b.author}</span></p>
      <p>Price: ₹${b.price}</p>
      <button data-id="${b.id}" class="update">Update Author</button>
      <button data-id="${b.id}" class="delete">Delete</button>
      <button data-id="${b.id}" class="view">View Details</button>
    `;
    grid.appendChild(card);
  });
}

/* realtime listener */
const q = query(booksCol, orderBy('title'));
onSnapshot(q, snap => {
  const books = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  renderBooks(books);
});

/* add book */
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const book = {
    title: form.title.value,
    author: form.author.value,
    price: Number(form.price.value),
    coverImageURL: form.image.value
  };
  await addDoc(booksCol, book);
  form.reset();
});

/* delegate update/delete/view clicks */
grid.addEventListener('click', async (e) => {
  const id = e.target.dataset.id;
  if (!id) return;
  if (e.target.classList.contains('delete')) {
    await deleteDoc(doc(db, 'books', id));
  } else if (e.target.classList.contains('update')) {
    const newAuthor = prompt('New author name:');
    if (newAuthor) await updateDoc(doc(db, 'books', id), { author: newAuthor });
  } else if (e.target.classList.contains('view')) {
    // can implement a modal; for now:
    const d = await doc(db, 'books', id).get();
    // but better to read from currently rendered data
    alert('View details - implement modal for nicer UI');
  }
});
