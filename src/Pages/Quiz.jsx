import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const questions = [
    {

        question: "What is React.js?",
        options: [
            "A server-side framework",
            "A JavaScript library for building user interfaces",
            "A styling preprocessor",
            "An object-oriented programming language"
        ],
        answer: "A JavaScript library for building user interfaces"
    },
    {

        question: "What is JSX in React?",
        options: [
            "JavaScript XML",
            "JavaScript Extensible",
            "XML JavaScript",
            "Extensible JavaScript"
        ],
        answer: "JavaScript XML"
    },
    {
        id: 3,
        question: "In React, what is the purpose of the state object?",
        options: [
            "To store information about the component's appearance",
            "To store local component data that can change over time",
            "To define the initial properties of a component",
            "To pass data between components"
        ],
        answer: "To store local component data that can change over time"
    },

];



const Quiz = ({ setScore, user }) => {
    const [questionIdx, setQuestionIdx] = useState(0)
    const navigator = useNavigate();
    useEffect(() => {
            if (!user) {
                navigator("/")
            }
        }, [user])
    const handleAnswer = (selectedAnswer) => {
        const isCorrect = selectedAnswer === questions[questionIdx].answer;
        if (isCorrect) {
            setScore(prevScore => prevScore + 1);

        }
        if (questionIdx < questions.length - 1) {
            setQuestionIdx((prevIdx) => prevIdx + 1);

        } else {
            navigator("/result")
            setQuestionIdx((prevIdx) => prevIdx + 1)
        }
        


    }
    return (
        <div>
            <h1>Questions below</h1>
            <h2>{questionIdx + 1}.{questions[questionIdx].question}</h2>
            {questions[questionIdx].options.map((options, idx) => (
                <button key={idx} onClick={() => handleAnswer(options)}>
                    {options}
                </button>
            ))}

            <a href="/home">
                <button>Go Back</button></a>
        </div>
    )
}
export default Quiz;