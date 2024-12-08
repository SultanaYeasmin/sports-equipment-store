import { createContext, useEffect, useState } from "react";
import app from "../firebase/firebase.config";
import { createUserWithEmailAndPassword, getAuth, GoogleAuthProvider,
     onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";

export const AuthContext = createContext(null);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();


const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);


    const createNewUser = (email, password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);
    }
    const userLogin = (email, password) => {
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
    }
    const logOut = () => {
        setLoading(true);
        return signOut(auth);
    }

    const signInWithGoogle = () => {
        return signInWithPopup(auth, googleProvider);

    }
    const updateUserProfile = (updatedData) =>{
       
        return updateProfile(auth.currentUser, updatedData);
    }
    const authInfo = {
        createNewUser, userLogin, logOut, user, setUser, loading, setLoading, signInWithGoogle, updateUserProfile
    }
   
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
           
            setUser(currentUser);
            setLoading(false);
        });
        return () => {
            unsubscribe();
        };

    }, [])


    return (
        <div>
            <AuthContext.Provider value={authInfo}>
                {children}
            </AuthContext.Provider>
        </div>
    );
};

export default AuthProvider;