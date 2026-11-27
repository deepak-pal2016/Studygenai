import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  onAuthStateChanged,
} from '@react-native-firebase/auth';
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
} from '@react-native-firebase/firestore';

const auth = getAuth();
const db = getFirestore();

const registerUser = async (data: any) => {
  console.log(data, 'data:any');
  try {
    const result = await createUserWithEmailAndPassword(
      auth,
      data?.email.trim(),
      data?.password,
    );
    const uid = result.user.uid;
    await setDoc(doc(collection(db, 'users'), uid), {
      uid: uid,
      email: data?.email.trim(),
      password: data?.password,
      phone: data?.mobile,
      address: '',
      profileCompleted: false,
      fcmtoken: data?.fcmtoken,
      createdAt: serverTimestamp(),
    });
    return uid;
  } catch (error: any) {
    console.log('registration error', error);
    throw error;
  }
};

const userLogin = async (data: any) => {
  try {
    const result = await signInWithEmailAndPassword(
      auth,
      data.email.trim(),
      data.password,
    );
    const uid = result.user.uid;
    const userRef = doc(db, 'users', uid);
    const userSnapshot = await getDoc(userRef);
    if (userSnapshot.exists()) {
      return userSnapshot.data();
    } else {
      return null;
    }
  } catch (error) {
    console.log('login error', error);
    throw error;
  }
};

export { registerUser, userLogin };
