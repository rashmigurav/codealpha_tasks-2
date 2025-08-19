document.addEventListener('DOMContentLoaded', function() {
    const quizData = [
        {
            question: "You receive an email from 'Netflix Support' asking you to click a link to update your payment details. What should you do?",
            options: [
                "Click the link and enter your details immediately.",
                "Ignore the email and delete it.",
                "Go to the official Netflix website by typing the address in your browser to check your account status.",
                "Reply to the email with your credit card number."
            ],
            answer: "Go to the official Netflix website by typing the address in your browser to check your account status."
        },
        {
            question: "Which of these sender email addresses is most likely a phishing attempt?",
            options: [
                "support@microsoft.com",
                "no-reply@amazon.co.uk",
                "security-alert@go0gle.com",
                "contact@yourbank.com"
            ],
            answer: "security-alert@go0gle.com"
        },
        {
            question: "An email with the subject 'URGENT: Your Invoice is Overdue' contains a Word document attachment. You were not expecting an invoice. What is the safest action?",
            options: [
                "Open the attachment to see what the invoice is for.",
                "Forward the email to your IT department or manager and ask if it's legitimate.",
                "Reply and ask for more details.",
                "Pay the invoice immediately to avoid trouble."
            ],
            answer: "Forward the email to your IT department or manager and ask if it's legitimate."
        }
    ];

    const quizContainer = document.getElementById('quiz-container');
    const submitButton = document.getElementById('submit-quiz');
    const resultsContainer = document.getElementById('quiz-results');

    function buildQuiz() {
        const output = [];
        quizData.forEach((currentQuestion, questionNumber) => {
            const options = [];
            for (let i = 0; i < currentQuestion.options.length; i++) {
                options.push(
                    `<label>
                        <input type="radio" name="question${questionNumber}" value="${currentQuestion.options[i]}">
                        ${currentQuestion.options[i]}
                    </label>`
                );
            }

            output.push(
                `<div class="quiz-question">
                    <strong>${questionNumber + 1}. ${currentQuestion.question}</strong>
                    <div class="options">${options.join('')}</div>
                </div>`
            );
        });
        quizContainer.innerHTML = output.join('');
    }

    function showResults() {
        const answerContainers = quizContainer.querySelectorAll('.options');
        let numCorrect = 0;

        quizData.forEach((currentQuestion, questionNumber) => {
            const answerContainer = answerContainers[questionNumber];
            const selector = `input[name=question${questionNumber}]:checked`;
            const userAnswer = (answerContainer.querySelector(selector) || {}).value;

            if (userAnswer === currentQuestion.answer) {
                numCorrect++;
                answerContainers[questionNumber].style.color = 'green';
            } else {
                answerContainers[questionNumber].style.color = 'red';
            }
        });

        resultsContainer.innerHTML = `You got ${numCorrect} out of ${quizData.length} correct!`;
    }

    buildQuiz();
    submitButton.addEventListener('click', showResults);
    
// Get the example phishing link element
const phishingLink = document.getElementById('phishing-link-example');

// Add a click event listener to it
phishingLink.addEventListener('click', function(event) {
    // Prevent the link from trying to navigate anywhere
    event.preventDefault(); 
    
    // Show an alert with an educational message
    alert("Good job for being cautious! \n\nIn a real situation, this link would take you to a fake website. Notice the URL it was pointing to was not a real PayPal address. This is a major red flag!");
});
});