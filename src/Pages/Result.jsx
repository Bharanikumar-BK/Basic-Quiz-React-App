import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Result = ({user,score}) => {
    const navigator = useNavigate()
   
    useEffect(()=>{
         if(!user){
        navigator("/")
    }
    },[user])
    return (
<div>
    <h1>Quiz Completed</h1>
    <h2>Hello {user}, Your Score is {score}</h2>
    </div>
    )
    
}
export default Result;