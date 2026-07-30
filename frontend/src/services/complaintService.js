import { db } from "../firebase/firebase";

import {
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";

export const createComplaint = async (complaint) => {

  const docRef = await addDoc(
    collection(db, "complaints"),
    {
      ...complaint,

      status: "Pending",

      priority: "Normal",

      assignedDepartment: "",

      assignedStaff: "",

      createdAt: serverTimestamp(),

      updatedAt: serverTimestamp(),
    }
  );

  return docRef.id;
};