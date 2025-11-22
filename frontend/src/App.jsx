import Header from "../src/components/Header";
import UserCards from "../src/components/UserCards";
import { useState } from "react";

function App() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [users, setUsers] = useState([])

  const handleSubmit = (e) => {
    e.preventDefault();

    const user = {name, email, password};
    
    setUsers([...users, user]);
    setName('');
    setEmail('');
    setPassword('');


  }


  return (
    <>
      <div className="min-h-screen">
        <Header name={"Iverene Grace"} />

        <div className="min-h-screen flex justify-center items-center gap-20">
          <div className="bg-SoftWhite border border-deepBlack rounded-lg shadow-md flex flex-col px-5 py-4 mb-15 space-y-4 w-80">
            <h2 className="font-heading text-2xl text-center">Save Info</h2>
            <form 
              onSubmit={handleSubmit}
              className="gap-1">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <input
                  type="text"
                  name="email"
                  placeholder="Email"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <input
                  type="text"
                  name="password"
                  placeholder="Password"
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div>
              <button type="submit" className="bg-blushPink w-full rounded-full p-1 mt-3 hover:bg-pink-300 hover:text-lightWhite">Save</button>
            </div>
            </form>
          </div>

        
          <UserCards users= {users}/>
          
        </div>
        
      </div>
    </>
  );
}

export default App;
