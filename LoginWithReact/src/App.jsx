import { useRef, useState , useEffect} from 'react'

import './App.css'

function App() {
  
  const [Email, SetEmail] = useState();
  const [Password, SetPassword] = useState();
const [users, setUsers] = useState([]);

  function ButtonSub() {
  const payload = {
    email: Email,
    password: Password,
  };

  const matchedUser = users.find(
    (user) =>
      user.email === payload.email &&
      user.password === payload.password
  );

  if (matchedUser) {
    console.log("Login success:", matchedUser);
  } else {
    console.log("Invalid email or password");
  }
}
  const getUsers = async () => {
  try {
    const response = await fetch("https://api.escuelajs.co/api/v1/users");
    const data = await response.json();
    setUsers(data);
  } catch (error) {
    console.error(error);
  }
};
 useEffect(() => {
    getUsers();
  }, []);


  return (
    <>
      <div className="h-full flex items-center justify-center">
        <div className=" w-100 flex flex-col border rounded px-4 py-4 ">
          <div className="flex flex-col items-center">
             <h1 className="login text-2xl font-bold  capitalize">login</h1>
             </div>
            <div className="py-2 flex flex-col gap-2">
              <p>Email</p>
            <input type="email" onChange={(e) => SetEmail(e.target.value)} className='border rounded px-2 py-2 shadow-md' placeholder='Enter Email'/>
            </div>
            <div className="py-2 flex flex-col gap-2">
              <p>Password</p>
            <input type="password"  onChange={(e) => SetPassword(e.target.value)} className='border rounded px-2 py-2 shadow-md' placeholder='Enter password'/>

            </div>
           <div className="py-2 flex flex-col items-center pt-6">
             <button className='py-2 border rounded w-full bg-blue-600 text-white border-white shadow-md' onClick={ButtonSub}>Login</button>
           </div>
         
          

        </div>

      </div>
    </>
  )
}

export default App
