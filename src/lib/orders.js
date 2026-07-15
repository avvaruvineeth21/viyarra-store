"use client";

import {
  collection,
  doc,
  addDoc,
  updateDoc,
  getDocs,
  query,
  orderBy,
  where,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

const ORDERS = "orders";

export async function createOrder(order) {
  const docRef = await addDoc(collection(db, ORDERS), {
    ...order,
    orderStatus: "placed",
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function listAllOrders() {
  const q = query(collection(db, ORDERS), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function listOrdersForUser(uid) {
  const q = query(collection(db, ORDERS), where("userId", "==", uid), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function updateOrderStatus(id, orderStatus) {
  await updateDoc(doc(db, ORDERS, id), { orderStatus });
}
