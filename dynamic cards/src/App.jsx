import React, { useState } from 'react'
import ProfileCard from './Components/ProfileCard'
import img1 from './assets/img1.png'
import img2 from './assets/img2.png'
import img3 from './assets/img3.png'
const App = () => {
  const users = [
    {name : "John", age : 23, img : img1, profession : "Developer"},
    {name : "Sam", age : 21, img : img2, profession : "Graphic Designer"},
    {name : "John", age : 20, img : img3, profession : "Ethical Hacker"}
  ]
  return (
    <>
      <div className='flex justify-center gap-3 items-center flex-wrap h-screen p-5'>
        {/* <ProfileCard name="John" age= {23} img={img1} profession="Developer"/>
        <ProfileCard name="Sam" age= {21} img={img2} profession="Graphic Designer" />
        <ProfileCard name="David" age= {20} img={img3} profession="Ethical hacker" /> */}
        {users.map((user, idx)=>{
          return (
            <ProfileCard key={idx} {...user}/>
          )
        })}

      </div>
    </>
  )
}

export default App