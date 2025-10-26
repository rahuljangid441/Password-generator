import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [password, setPassword] = useState("");
  const [includeNumbers, setIncludeNumbers] = useState(false);
  const [includeCharacters, setIncludeCharacters] = useState(false);
  const passwordRef = useRef(null);
  const passwordGenerate = useCallback(() => {
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if (includeNumbers) {
      str += "012346789";
    }
    if (includeCharacters) {
      str += "!@#$%^&*()_+~`|}{[]:;?><,./-=";
    }

    let password = "";

    for (let i = 1; i <= length; i++) {
      const charIdx = Math.floor(Math.random() * str.length) + 1;
      password += str.charAt(charIdx);
    }
    setPassword(password);
  }, [length, includeCharacters, includeNumbers]);

  function copyToClipboard() {
    passwordRef.current.select();
    window.navigator.clipboard.writeText(password);
  }


  useEffect(()=>{
    passwordGenerate();
  },[length, includeCharacters, includeNumbers, passwordGenerate]);
  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500">
        <h1 className="text-white text-center my-3">Password generator</h1>

        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3 bg-gray-900 text-white"
            ref={passwordRef}
            readOnly
          />
          <button className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0" onClick={copyToClipboard}>
            Copy
          </button>
        </div>
        <div className="flex text-sm gap-x-2">
          <input
            type="range"
            min={8}
            max={100}
            value={length}
            onChange={(e)=>{setLength(e.target.value)}}
            className="cursor-pointer"
          />
          <label>length: {length}</label>
        </div>

        <div className="flex items-center gap-x-1">
          <input type="checkbox" 
                 defaultChecked={includeNumbers}
                 id="numbers-input"
                 onChange={()=>{setIncludeNumbers(!includeNumbers)}}
          
          />
          <label htmlFor="numbers-input">Include Numbers</label>
        </div>


         <div className="flex items-center gap-x-1">
          <input type="checkbox" 
                 defaultChecked={includeCharacters}
                 id="characters-input"
                 onChange={()=>{setIncludeCharacters(!includeCharacters)}}
          />
          <label htmlFor="characters-input">Include Characters</label>
        </div>
      </div>
    </>
  );
}

export default App;
