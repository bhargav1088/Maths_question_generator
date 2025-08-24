import React, { useState } from 'react';
import './App.css';

function App() {
  const [numQuestions, setNumQuestions] = useState(5);
  const [topic, setTopic] = useState('addition');
  const [isMixed, setIsMixed] = useState(false);
  const [questions, setQuestions] = useState([]);

  const generateQuestions = () => {
    const generatedQuestions = [];
    const topicsToUse = isMixed ? ['addition', 'subtraction', 'multiplication', 'division', 'lcm', 'hcf'] : [topic];
    
    for (let i = 0; i < numQuestions; i++) {
      const selectedTopic = topicsToUse[Math.floor(Math.random() * topicsToUse.length)];
      generatedQuestions.push(generateQuestion(selectedTopic, i + 1));
    }
    
    setQuestions(generatedQuestions);
  };

  const generateQuestion = (topicType, questionNumber) => {
    switch (topicType) {
      case 'addition':
        return generateAdditionQuestion(questionNumber);
      case 'subtraction':
        return generateSubtractionQuestion(questionNumber);
      case 'multiplication':
        return generateMultiplicationQuestion(questionNumber);
      case 'division':
        return generateDivisionQuestion(questionNumber);
      case 'lcm':
        return generateLCMQuestion(questionNumber);
      case 'hcf':
        return generateHCFQuestion(questionNumber);
      default:
        return generateAdditionQuestion(questionNumber);
    }
  };

  const generateAdditionQuestion = (number) => {
    const a = Math.floor(Math.random() * 50) + 1;
    const b = Math.floor(Math.random() * 50) + 1;
    return {
      number,
      question: `What is ${a} + ${b}?`,
      answer: a + b,
      type: 'Addition'
    };
  };

  const generateSubtractionQuestion = (number) => {
    const a = Math.floor(Math.random() * 100) + 1;
    const b = Math.floor(Math.random() * a) + 1;
    return {
      number,
      question: `What is ${a} - ${b}?`,
      answer: a - b,
      type: 'Subtraction'
    };
  };

  const generateMultiplicationQuestion = (number) => {
    const a = Math.floor(Math.random() * 12) + 1;
    const b = Math.floor(Math.random() * 12) + 1;
    return {
      number,
      question: `What is ${a} × ${b}?`,
      answer: a * b,
      type: 'Multiplication'
    };
  };

  const generateDivisionQuestion = (number) => {
    const b = Math.floor(Math.random() * 12) + 1;
    const product = b * (Math.floor(Math.random() * 12) + 1);
    return {
      number,
      question: `What is ${product} ÷ ${b}?`,
      answer: product / b,
      type: 'Division'
    };
  };

  const generateLCMQuestion = (number) => {
    const a = Math.floor(Math.random() * 20) + 1;
    const b = Math.floor(Math.random() * 20) + 1;
    return {
      number,
      question: `Find the LCM of ${a} and ${b}`,
      answer: calculateLCM(a, b),
      type: 'LCM'
    };
  };

  const generateHCFQuestion = (number) => {
    const a = Math.floor(Math.random() * 50) + 1;
    const b = Math.floor(Math.random() * 50) + 1;
    return {
      number,
      question: `Find the HCF of ${a} and ${b}`,
      answer: calculateHCF(a, b),
      type: 'HCF'
    };
  };

  const calculateLCM = (a, b) => {
    return (a * b) / calculateHCF(a, b);
  };

  const calculateHCF = (a, b) => {
    while (b !== 0) {
      const temp = b;
      b = a % b;
      a = temp;
    }
    return a;
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Primary School Maths Question Paper Generator</h1>
        <p>Create custom math worksheets for primary school students</p>
      </div>

      <div className="form-group">
        <label htmlFor="numQuestions">Number of Questions:</label>
        <input
          type="number"
          id="numQuestions"
          value={numQuestions}
          onChange={(e) => setNumQuestions(Math.max(1, parseInt(e.target.value) || 1))}
          min="1"
          max="50"
        />
      </div>

      <div className="form-group">
        <label htmlFor="topic">Topic:</label>
        <select
          id="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          disabled={isMixed}
        >
          <option value="addition">Addition</option>
          <option value="subtraction">Subtraction</option>
          <option value="multiplication">Multiplication</option>
          <option value="division">Division</option>
          <option value="lcm">LCM (Least Common Multiple)</option>
          <option value="hcf">HCF (Highest Common Factor)</option>
        </select>
      </div>

      <div className="form-group">
        <div className="checkbox-group">
          <input
            type="checkbox"
            id="mixed"
            checked={isMixed}
            onChange={(e) => setIsMixed(e.target.checked)}
          />
          <label htmlFor="mixed">Mixed Question Paper (All topics)</label>
        </div>
      </div>

      <button className="generate-btn" onClick={generateQuestions}>
        Generate Questions
      </button>

      {questions.length > 0 && (
        <div className="questions-container">
          <h2>Generated Questions</h2>
          {questions.map((q) => (
            <div key={q.number} className="question">
              <h3>Question {q.number} ({q.type})</h3>
              <p>{q.question}</p>
              <p><strong>Answer:</strong> {q.answer}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
