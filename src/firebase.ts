import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile
} from 'firebase/auth';
import { 
  getFirestore, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  collection, 
  query, 
  orderBy, 
  onSnapshot, 
  serverTimestamp,
  getDocFromServer
} from 'firebase/firestore';
import { 
  getStorage, 
  ref, 
  uploadString, 
  getDownloadURL 
} from 'firebase/storage';

// Original user-provided active configuration
const fallbackConfig = {
  apiKey: "AIzaSyCwiOuMOPZJD1pQz4oLB8Cqd6r5oqcMxpQ",
  authDomain: "scs-bac54.firebaseapp.com",
  projectId: "scs-bac54",
  storageBucket: "scs-bac54.firebasestorage.app",
  messagingSenderId: "659001221785",
  appId: "1:659001221785:web:c33779ffb1a946989a4e08",
  measurementId: "G-7RTNS62Z4S",
  databaseURL: "https://scs-bac54-default-rtdb.firebaseio.com/"
};

let firebaseConfig: any = fallbackConfig;

// Try to load configuration from the system applet config
try {
  const configFile = '../firebase-applet-config.json';
  // @ts-ignore
  import(/* @vite-ignore */ configFile).then((module) => {
    if (module.default) firebaseConfig = { ...fallbackConfig, ...module.default };
  }).catch(() => {
    // Rely on fallback if module doesn't exist yet
  });
} catch(e) {
  // Silent fallback
}

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

// Constants
export const ADMIN_EMAIL = "shsiyam2928@gmail.com"; 
export const WA_NUM = "8801409583781"; 

// Error-Handling Operations Types
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

// Standard validation tool for connection readiness verify
export async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error: any) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn("Firebase client reports it is offline. Check credentials or network connectivity.");
    }
  }
}

// Globally mandatory custom handleFirestoreError wrapper
export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid || null,
      email: auth.currentUser?.email || null,
      emailVerified: auth.currentUser?.emailVerified || null,
      isAnonymous: auth.currentUser?.isAnonymous || null,
      tenantId: auth.currentUser?.tenantId || null,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Hardened Error Log: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// ────────── FIRESTORE OPERATIONS WRAPPERS ──────────

export async function fetchDocument(path: string, docId: string) {
  const fullPath = `${path}/${docId}`;
  try {
    const dRef = doc(db, path, docId);
    return await getDoc(dRef);
  } catch (e) {
    handleFirestoreError(e, OperationType.GET, fullPath);
  }
}

export async function fetchCollection(path: string, orderField?: string) {
  try {
    const colRef = collection(db, path);
    const q = orderField ? query(colRef, orderBy(orderField, 'desc')) : colRef;
    return await getDocs(q);
  } catch (e) {
    handleFirestoreError(e, OperationType.LIST, path);
  }
}

export async function writeDocument(path: string, docId: string, data: any) {
  const fullPath = `${path}/${docId}`;
  try {
    const dRef = doc(db, path, docId);
    await setDoc(dRef, data, { merge: true });
  } catch (e) {
    handleFirestoreError(e, OperationType.WRITE, fullPath);
  }
}

export async function addDocument(path: string, data: any) {
  try {
    const colRef = collection(db, path);
    return await addDoc(colRef, data);
  } catch (e) {
    handleFirestoreError(e, OperationType.CREATE, path);
  }
}

export async function updateDocumentFields(path: string, docId: string, data: any) {
  const fullPath = `${path}/${docId}`;
  try {
    const dRef = doc(db, path, docId);
    await updateDoc(dRef, data);
  } catch (e) {
    handleFirestoreError(e, OperationType.UPDATE, fullPath);
  }
}

export async function deleteDocument(path: string, docId: string) {
  const fullPath = `${path}/${docId}`;
  try {
    const dRef = doc(db, path, docId);
    await deleteDoc(dRef);
  } catch (e) {
    handleFirestoreError(e, OperationType.DELETE, fullPath);
  }
}

export {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  onSnapshot,
  collection,
  query,
  orderBy,
  serverTimestamp,
  doc,
  ref,
  uploadString,
  getDownloadURL
};
