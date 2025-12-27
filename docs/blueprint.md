# **App Name**: QuizLive AI

## Core Features:

- Real-time Quiz Lobby: Students can join a quiz session using a unique PIN, with real-time updates for player joining, participant count, and session status changes, all powered by Firestore onSnapshot listeners.
- AI Quiz Generation: Teachers can generate quizzes using Google Vertex AI Gemini Pro by providing a topic, difficulty level, and number of questions; the tool can use the input and some reasoning about education practices, or knowledge from the internet, in order to choose an appropriate combination of multiple-choice questions and free-response questions.
- PDF Quiz Import: Teachers can upload PDF documents to automatically generate quizzes using a RAG pipeline with Google Vertex AI. Teachers can load the pdf, get all questions using the AI model.
- Quiz Review and Edit: Teachers can review and edit generated quizzes, adjust questions, and select the correct answers before publishing.
- Real-time Quiz Play: Students participate in quizzes with real-time question syncing, answer submissions, and timer updates using Firestore onSnapshot listeners.
- Live Leaderboard: Students view a live leaderboard with score animations and rank badges that update in real-time.
- Performance Analytics: Teachers can analyze quiz session results with adaptive difficulty adjustments and detailed analytics.

## Style Guidelines:

- Primary color: Purple (#7C3AED) for a professional and engaging feel.
- Secondary color: Blue (#3B82F6) for interactive elements and accents.
- Accent color: Orange (#F59E0B) for call-to-action buttons and important highlights.
- Background color: Soft Gray (#F5F5F5) to provide a clean and light backdrop.
- Body and headline font: 'Poppins' for a geometric, contemporary feel. Use for titles, body, and labels.
- Use modern, playful icons to represent different quiz categories and actions, such as creating a quiz, uploading a PDF, or viewing analytics.
- Mobile-first design with clean, rounded cards for a user-friendly interface. Each screen should be a separate route.
- Smooth, subtle animations for score updates, leaderboard changes, and confetti on final results for enhanced user engagement.