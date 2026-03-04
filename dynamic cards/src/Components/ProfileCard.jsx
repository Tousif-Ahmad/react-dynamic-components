import React, { useState } from 'react'

const ProfileCard = ({name, age, img, profession,}) => {
  const [follow, setFollow] = useState("Follow");
  function handleFollow(){
    // setFollow("Following")
    setFollow(function(prev){
      return prev === "Follow" ? "Following" : "Follow"
    })
  }
  return (
    <>
        <div className='w-[250px] p-3 bg-[aqua]  rounded-2xl flex flex-col justify-center items-center gap-3'>
            <h1 className='text-2xl font-extrabold'>{name}</h1>
            <h2 className='text-2xl'>{age}</h2>
            <img className='h-[100px] w-[100px] object-cover rounded-full'  src={img} alt="user1" />
            <h3 className='text-2xl'>{profession}</h3>
            <button onClick={handleFollow} className='border-2 cursor-pointer px-6 py-2'>{follow}</button>
        </div>
    </>
  )
}

export default ProfileCard