import { loginWithGoogle } from "../../services/authService";
import { db } from "../../firebase/firebase";

import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const user = await loginWithGoogle();

      const userRef = doc(db, "users", user.uid);

      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        await setDoc(userRef, {
          uid: user.uid,
          name: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
          role: "student",
          department: "General",
          createdAt: serverTimestamp(),
        });
      }

      navigate("/student");

    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <div>
      <h1>CampusResolve AI</h1>

      <button onClick={handleLogin}>
        Continue with Google
      </button>
    </div>
  );
}

export default Login;