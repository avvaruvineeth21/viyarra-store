"use client";

import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDocs,
  getDoc,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

const PRODUCTS = "products";

export async function listProducts() {
  const q = query(collection(db, PRODUCTS), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getProduct(id) {
  const snap = await getDoc(doc(db, PRODUCTS, id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

// images: array of image URLs (pasted by the admin, e.g. from imgbb.com) —
// no file upload / Firebase Storage involved.
export async function createProduct(data, images = []) {
  const docRef = await addDoc(collection(db, PRODUCTS), {
    ...data,
    images,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function updateProduct(id, data, images = null) {
  const payload = { ...data };
  if (images !== null) {
    payload.images = images;
  }
  await updateDoc(doc(db, PRODUCTS, id), payload);
}

export async function deleteProduct(id) {
  await deleteDoc(doc(db, PRODUCTS, id));
}
