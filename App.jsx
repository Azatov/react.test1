import { useState } from "react";

const questions = [
    { text: "Столица России", options: ["Питер", "Москва", "Казань"], correct: 1 },
    { text: "Сколько будет 2 + 2", options: ["4", "5", "10"], correct: 0 },
    { text: "На каком языке написано React", options: ["Python", "JavaScript", "C++"], correct: 1 },
];

export default function App() {
    const [current, setCurrent] = useState(0);
    const [feedback, setFeedback] = useState("");
    const [score, setScore] = useState(0);
    const [finished, setFinished] = useState(false);

    const handleAnswer = (index) => {
        if (index === questions[current].correct) {
            setFeedback('Правильно!');
            setScore(score + 1);

            // Переходим к следующему вопросу только при правильном ответе
            setTimeout(() => {
                if (current + 1 < questions.length) {
                    setCurrent(current + 1);
                    setFeedback('');
                } else {
                    setFinished(true);
                }
            }, 1000);
        } else {
            setFeedback('Ошибка, попробуй другой вариант');
        }
    };

    if (finished) {
        return (
            <div style={{ textAlign: 'center', marginTop: '50px' }}>
                <h1>Викторина окончена</h1>
                <p>Твой результат: {score} из {questions.length}</p>
                <button onClick={() => window.location.reload()}>Заново</button>
            </div>
        );
    }

    return (
        <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
            <h1>Викторина</h1>
            <h3>{questions[current].text}</h3>
            <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '10px', display: 'inline-block' }}>
                {questions[current].options.map((option, i) => (
                    <button
                        key={i}
                        onClick={() => handleAnswer(i)}
                        style={{ margin: '10px', padding: '10px 20px', cursor: 'pointer' }}
                    >
                        {option}
                    </button>
                ))}
            </div>
            <p style={{
                fontWeight: 'bold',
                minHeight: '24px',
                color: feedback === 'Правильно!' ? 'green' : 'red'
            }}>
                {feedback}
            </p>
        </div>
    );
}
