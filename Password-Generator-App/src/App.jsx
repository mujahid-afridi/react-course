import React, { useCallback, useEffect, useRef, useState } from "react";

function App(){
  let [range, setRange] = useState(10);
  let [password, setPassword] = useState('')
  let [number, setNumber] = useState(false)
  let [char, setChar] = useState(false)
  let passwordRef = useRef(null)

  let createPassword = useCallback(()=>{
    let pass = ''
    let charArray = "ABCDEFGHIJKLMNOPQUVRSTXYZabcdefghijklmnopquvrstwxyz"
    if(number) charArray += '123456789'
    if(char)  charArray += '@!$%&*+'
    for(let i=0; i<range; i++){
      let num = Math.floor(Math.random() * charArray.length)
      pass += charArray[num]
    }
    setPassword(pass)
  },[range, number, char])

  useEffect(()=>{
    createPassword()
  }, [range, number, char])
  return (
    <>
    <div className="w-[100%] h-screen bg-gradient-to-r from-blue-300 to-green-700 pt-[4rem]">
      <div className="max-w-[30rem] mx-auto bg-gray-400 px-[1rem] py-[1rem] rounded-[10px]">
        <div className="w-[100%] grid justify-items-center grid-cols-1 md:grid-cols-[1fr_9rem]">
          <input type="text" ref={passwordRef} value={password} disabled  className="w-full text-orange-700 text-xl font-semibold outline-none bg-white  p-[10px] rounded-[10px] md:rounded-tr-none md:rounded-br-none mb-[1rem] md:mb-[0px]"/>
          <button className="bg-blue-500 w-[9rem] p-[10px] rounded-[10px] text-white font-bold md:rounded-tl-none md:rounded-bl-none outline-none" onClick={()=>{
            navigator.clipboard.writeText(passwordRef.current.value)
            alert('Password Copied : ' + passwordRef.current.value)
          }}>Copy</button>
        </div>
        <div className="w-[100%] mt-[2rem] flex flex-col md:flex-row item-center">
          <div className="flex gap-[5px] item-center">
            <input id="range" type="range" value={range} min='5' max='100' className="flex-1" onChange={(e)=> setRange(e.target.value)}/>
            <label htmlFor="range" className="md:mr-[10px] w-20">Length({range})</label>
          </div>
          <div>
            <input type="checkbox" id="Number" onChange={()=> setNumber((pre)=> !pre)} />
            <label htmlFor="Number" className="mr-[10px]">Number</label>
            <input type="checkbox" id="characters" onClick={()=> setChar((pre)=> !pre)} />
            <label htmlFor="characters">Characters</label>
          </div>
        </div>
      </div>

    </div>
    </>
  )
}
export default App;