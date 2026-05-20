
import React,{useState} from "react";
import { FaLock } from "react-icons/fa";

const PasswordGenerator = () => {

  const [symbols, setsymbols] = useState(false);
  const [numbers, setnumbers] = useState(false);
  const [password, setpassword] = useState('')
  const [copy, setcopy] = useState("Copy")

  let upperLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let lowerLetters = "abcdefghijklmnopqrstuvwxyz";
  let specialSymbols = "!@#$%^&*()_+";
  let digits = "0123456789";

  let handlePassword = () => {
    let charSet = upperLetters + lowerLetters;
    let finalPassword = '';
    if(symbols ||  numbers){
       if(symbols){
        charSet += specialSymbols;
       };
       if(numbers){
        charSet += digits;
       }
      }

      for(let i=0; i<=10; i++){
       finalPassword += charSet.charAt(Math.floor(Math.random() * charSet.length));
      }
      setpassword(finalPassword);
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(password);
    setcopy("Copied!");
    setTimeout(() => {
      setcopy("Copy");
    }, 1000);
  }

  return (
    <div>
      <section className="flex justify-center items-center gap-4 py-12 bg-purple-500 text-white">
        <span className="text-3xl"> <FaLock /> </span>
        <h1 className="text-3xl md:text-4xl font-bold">Password Generator</h1>
      </section>

      <section className="container m-auto flex flex-col justify-center items-center mt-20">
        <div className="flex flex-col gap-4 md:flex-row justify-between items-center px-6 py-5 border boder-white w-[70%] h-36 md:h-auto md:w-[50%]">
          <h1 className="text-2xl text-black font-semibold">{password}</h1>
          <button onClick={handleCopy} className="bg-green-500 hover:bg-green-600 text-white py-2 px-6 rounded cursor-pointer">{copy}</button>
        </div>

        <div className="flex flex-col items-start text-lg w-[70%] md:w-[50%] mt-10">
          <div>
            <input type="checkbox" checked={symbols} onChange={() => setsymbols(!symbols)} />
            <span> Include Symbols</span>
          </div>

          <div className="mt-5">
             <input type="checkbox" checked={numbers} onChange={() => setnumbers(!numbers)} />
             <span> Include Numbers </span>
          </div>
        </div>

        <button onClick={handlePassword} className="w-[70%] md:w-[50%] mt-10 bg-purple-500 hover:bg-purple-600 text-white py-4 px-12 rounded cursor-pointer text-center font-bold text-lg">Generate Password</button>
      </section>
    </div>
  )
}

export default PasswordGenerator
