import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDoc,
    getDocs,
    orderBy,
    query,
    serverTimestamp,
    updateDoc,
} from "firebase/firestore";
import { db } from "../config/firebaseConfig";
import { COLLECTION_NAME, STUDENT_ID } from "../constants/appConstants";

//colección
const tasksCollection = collection(db, COLLECTION_NAME);

//obtiene tareas ordenadas por fecha
export const getTasks = async () => {
    try {
        const q = query(tasksCollection, orderBy("createdAt", "desc"));
        const snapshot = await getDocs(q);

        const tasks = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        }));

        return tasks;
    } catch (error) {
        console.error("Error al obtener tareas:", error);
        throw error;
    }
};


//obtiene una tarea por ID
export const getTaskById = async (taskId) => {
    try {
        const taskDoc = doc(db, COLLECTION_NAME, taskId);
        const snapshot = await getDoc(taskDoc);

        if (snapshot.exists()) {
            return {
                id: snapshot.id,
                ...snapshot.data(),
            };
        } else {
            throw new Error("La tarea no existe");
        }
    } catch (error) {
        console.error("Error al obtener tarea:", error);
        throw error;
    }
};

//crea una nueva tarea
export const createTask = async (taskData) => {
    try {
        const newTask = {
            title: taskData.title,
            description: taskData.description || "",
            studentId: STUDENT_ID,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
        };

        const docRef = await addDoc(tasksCollection, newTask);
        return docRef.id;
    } catch (error) {
        console.error("Error al crear tarea:", error);
        throw error;
    }
};

//actualiza la existente
export const updateTask = async (taskId, taskData) => {
    try {
        const taskDoc = doc(db, COLLECTION_NAME, taskId);

        const updatedData = {
            title: taskData.title,
            description: taskData.description || "",
            updatedAt: serverTimestamp(),
        };

        await updateDoc(taskDoc, updatedData);
        return true;
    } catch (error) {
        console.error("Error al actualizar tarea:", error);
        throw error;
    }
};

// elimina
export const deleteTask = async (taskId) => {
    try {
        const taskDoc = doc(db, COLLECTION_NAME, taskId);
        await deleteDoc(taskDoc);
        return true;
    } catch (error) {
        console.error("Error al eliminar tarea:", error);
        throw error;
    }
};