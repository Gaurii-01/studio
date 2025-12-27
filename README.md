# Studio - PeerQuiz AI: AI-Powered PDF Quiz Generator

![Firebase](https://img.shields.io/badge/Firebase-FFCA28?logo=firebase&logoColor=black)
![Genkit](https://img.shields.io/badge/Genkit-4285F4?logo=google&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

## 📋 Overview

**PeerQuiz AI** is an intelligent quiz generation platform that transforms PDF documents into engaging multiple-choice quizzes using AI. Built with **Firebase Genkit**, **Google Gemini 1.5**, and **Next.js**, it leverages advanced retrieval-augmented generation (RAG) techniques to extract meaningful content from PDFs and create high-quality assessment questions.

### Key Features

- 🤖 **AI-Powered Quiz Generation** - Uses Google Gemini 2.5 Flash to analyze PDFs and create structured quizzes
- 📄 **PDF Processing** - Upload and process PDF documents up to 15MB
- 🎯 **Smart Question Creation** - Generates 5+ high-quality multiple-choice questions with 4 options each
- ⚡ **Real-Time Processing** - Fast, server-side quiz generation with streaming updates
- 🔒 **Secure File Handling** - Client-side data URI conversion with validation
- 📊 **Structured Output** - JSON-formatted quiz output with title, questions, and correct answers
- 🎨 **Modern UI** - Built with Next.js and React for a seamless user experience
- 🔗 **Firebase Integration** - Integrated with Firebase for scalability and monitoring

---

## 🏗️ Project Architecture

### Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | Next.js, React, TypeScript | User interface and client logic |
| **Backend** | Node.js, Firebase Cloud Functions | API and flow orchestration |
| **AI Framework** | Firebase Genkit | Workflow definition and AI integration |
| **LLM** | Google Gemini 1.5 Flash | PDF analysis and quiz generation |
| **Database** | Cloud Firestore | Data persistence and tracing |
| **Infrastructure** | Firebase App Hosting | Deployment and hosting |

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     User Interface (Frontend)                │
│                   Next.js + React + TypeScript              │
└────────────────────┬────────────────────────────────────────┘
                     │ (PDF File Upload)
                     ↓
┌─────────────────────────────────────────────────────────────┐
│              Client-Side File Processing                     │
│     • FileReader API (Convert to Data URI)                  │
│     • Validation & Size Check (max 15MB)                    │
│     • Base64 Encoding                                       │
└────────────────────┬────────────────────────────────────────┘
                     │ (Base64 Data URI)
                     ↓
┌─────────────────────────────────────────────────────────────┐
│         Server-Side Flow (Firebase Genkit)                   │
│     importQuizFromPdf() - Server Action ('use server')      │
│     • Input Validation                                      │
│     • File Size Check                                       │
│     • Error Handling                                        │
└────────────────────┬────────────────────────────────────────┘
                     │ (Validated Data URI)
                     ↓
┌─────────────────────────────────────────────────────────────┐
│         Genkit Flow Execution                                │
│     importQuizFromPdfFlow.defineFlow()                      │
│     • Schema Validation (Zod)                               │
│     • Flow Orchestration                                    │
│     • Error Handling & Retries                              │
└────────────────────┬────────────────────────────────────────┘
                     │ (PDF Data)
                     ↓
┌─────────────────────────────────────────────────────────────┐
│         Google Gemini 1.5 Flash API                          │
│     • Multi-Modal Processing (PDF + Text)                   │
│     • Content Analysis & Understanding                      │
│     • Question Generation (RAG Approach)                    │
└────────────────────┬────────────────────────────────────────┘
                     │ (JSON Response)
                     ↓
┌─────────────────────────────────────────────────────────────┐
│         Output Validation & Schema                           │
│     • Zod Schema Validation                                 │
│     • Question & Option Verification                        │
│     • Response Type Checking                                │
└────────────────────┬────────────────────────────────────────┘
                     │ (Quiz Object)
                     ↓
┌─────────────────────────────────────────────────────────────┐
│              Return to Frontend                              │
│     • Quiz Data in JSON Format                              │
│     • Error Messages (if any)                               │
│     • Display to User                                       │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
studio/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout
│   │   ├── page.tsx                # Home page / Quiz upload UI
│   │   ├── components/
│   │   │   ├── PdfUploader.tsx      # PDF upload component
│   │   │   ├── QuizDisplay.tsx      # Quiz results display
│   │   │   └── Loading.tsx          # Loading states
│   │   └── api/
│   │       └── (if using route handlers)
│   │
│   ├── lib/
│   │   ├── genkit/
│   │   │   ├── genkit.config.ts     # Genkit initialization
│   │   │   ├── genkit.ts            # Genkit plugins setup
│   │   │   └── flows/
│   │   │       └── importQuizFromPdf.ts  # Quiz generation flow
│   │   │
│   │   ├── db/
│   │   │   └── firestore.ts         # Firestore initialization
│   │   │
│   │   └── utils/
│   │       ├── validation.ts        # Input validation
│   │       ├── errorHandler.ts      # Error handling utilities
│   │       └── logger.ts            # Logging utilities
│   │
│   ├── types/
│   │   └── quiz.ts                  # TypeScript interfaces
│   │
│   └── styles/
│       └── globals.css              # Global styling
│
├── public/
│   └── assets/                      # Static assets
│
├── .env.local                       # Environment variables (local)
├── .env.production                  # Production environment
├── firebase.json                    # Firebase configuration
├── genkit.config.js                 # Genkit config
├── firebaserc                       # Firebase project config
├── package.json
├── tsconfig.json
├── next.config.js
└── README.md                        # This file
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and npm/yarn
- **Firebase CLI** 13.6+
- **Google Cloud Account** with billing enabled
- **Git** for version control

### Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/Gaurii-01/studio.git
cd studio
```

#### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

#### 3. Set Up Firebase Project

```bash
# Create a new Firebase project (or use existing one)
firebase login
firebase projects:list

# Initialize Firebase in the project
firebase init
```

When prompted, select:
- ✅ Firestore Database
- ✅ Firebase Hosting
- ✅ Cloud Functions (optional)

#### 4. Configure Google AI API

Get your API key from [Google AI Studio](https://aistudio.google.com/app/apikey):

```bash
# Create .env.local file
echo "GOOGLE_AI_API_KEY=your_api_key_here" > .env.local
```

For **Vertex AI** (recommended for production):

```bash
# Authenticate with Google Cloud
gcloud auth login
gcloud config set project YOUR_PROJECT_ID
gcloud auth application-default login
```

#### 5. Configure Genkit

Update `src/lib/genkit/genkit.config.ts`:

```typescript
import { genkit } from 'genkit';
import { googleAI, gemini15Flash } from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [
    googleAI({
      apiKey: process.env.GOOGLE_AI_API_KEY,
    }),
  ],
  model: gemini15Flash, // Must support multimodal
});
```

#### 6. Run Development Server

```bash
npm run dev
# or
yarn dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📖 Usage Guide

### Basic Workflow

1. **Upload PDF**
   - Click the upload area or drag-and-drop a PDF file
   - File must be in PDF format, max 15MB
   - Automatic validation checks file size and format

2. **Processing**
   - AI analyzes the PDF content using Gemini 1.5 Flash
   - Extracts key concepts and generates questions
   - Processing time: typically 10-30 seconds depending on PDF size

3. **Quiz Display**
   - Quiz appears with title, 5+ questions
   - Each question has 4 multiple-choice options
   - Correct answer is highlighted
   - Export as JSON or print functionality (optional)

### Code Example: Using the Flow

```typescript
import { importQuizFromPdf } from '@/lib/genkit/flows/importQuizFromPdf';

// In your component or server action
async function generateQuiz(pdfDataUri: string) {
  try {
    const result = await importQuizFromPdf({ pdfDataUri });
    console.log('Quiz generated:', result.quiz);
    return result;
  } catch (error) {
    console.error('Failed to generate quiz:', error);
    throw error;
  }
}
```

---

## ⚙️ Configuration

### Environment Variables

Create `.env.local` with:

```bash
# Google AI API
GOOGLE_AI_API_KEY=your_api_key_here

# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Genkit (optional, auto-configured if using Firebase auth)
GENKIT_MODEL=googleai/gemini-1.5-flash
```

### Genkit Flow Configuration

The main flow is defined in `src/lib/genkit/flows/importQuizFromPdf.ts`:

```typescript
const ImportQuizFromPdfInputSchema = z.object({
  pdfDataUri: z.string().describe("PDF as data URI..."),
});

const ImportQuizFromPdfOutputSchema = z.object({
  quiz: z.object({
    title: z.string(),
    questions: z.array(
      z.object({
        question: z.string(),
        options: z.array(z.string()).length(4),
        correctAnswer: z.string(),
      })
    ),
  }),
});
```

---

## 🔧 Troubleshooting

### Common Issues & Solutions

#### 1. **Blank Page on Load**
- **Cause**: Import error (e.g., `z from 'genkit'` instead of `'zod'`)
- **Solution**: 
  ```bash
  npm install zod
  ```
  Ensure imports are correct:
  ```typescript
  import { z } from 'zod'; // NOT from 'genkit'
  ```

#### 2. **"Failed to process PDF" Error**
- **Cause**: 
  - PDF file size > 15MB (base64 exceeds API limits)
  - Invalid PDF format
  - Network timeout
- **Solution**:
  ```typescript
  // Check file size before upload
  if (file.size > 15 * 1024 * 1024) {
    alert('File too large. Maximum 15 MB.');
    return;
  }
  ```

#### 3. **"Failed to extract a quiz from the document"**
- **Cause**: PDF has no readable text, corrupted, or too complex
- **Solution**:
  - Test with a simpler PDF (1-5 pages)
  - Ensure PDF is text-based (not scanned images)
  - Check Gemini API quotas

#### 4. **Network Errors**
- **Cause**: Genkit/API timeouts, CORS issues
- **Solution**:
  ```bash
  # Check Genkit logs
  firebase functions:log
  
  # Verify API key
  echo $GOOGLE_AI_API_KEY
  ```

#### 5. **"INVALID_ARGUMENT" Error**
- **Cause**: Malformed data URI, wrong MIME type
- **Solution**:
  ```typescript
  // Ensure data URI starts with
  "data:application/pdf;base64,"
  ```

#### 6. **"RESOURCE_EXHAUSTED" Error**
- **Cause**: API rate limits or quota exceeded
- **Solution**:
  - Check Google Cloud quotas
  - Implement exponential backoff retry logic
  - Upgrade to higher quota tier

### Debugging Tips

```typescript
// Enable detailed logging
console.log('PDF size (MB):', getBase64SizeInMB(pdfDataUri).toFixed(2));
console.log('Data URI start:', pdfDataUri.substring(0, 50));
console.log('Flow input:', input);

// Check browser console (F12)
// Check server logs: firebase functions:log
```

---

## 📊 API Reference

### `importQuizFromPdf(input: ImportQuizFromPdfInput)`

**Parameters:**
```typescript
{
  pdfDataUri: string; // Format: "data:application/pdf;base64,..."
}
```

**Returns:**
```typescript
{
  quiz: {
    title: string;
    questions: Array<{
      question: string;
      options: [string, string, string, string]; // Exactly 4 options
      correctAnswer: string; // Must be one of the options
    }>;
  };
}
```

**Error Handling:**
```typescript
try {
  const result = await importQuizFromPdf({ pdfDataUri });
} catch (error) {
  if (error.message.includes('too large')) {
    // Handle file size error
  } else if (error.message.includes('format')) {
    // Handle format error
  }
}
```

---

## 🔐 Security Considerations

### Input Validation

- ✅ Validates Data URI format
- ✅ Checks file size (< 15 MB)
- ✅ Validates MIME type (`application/pdf`)
- ✅ Zod schema validation on input/output

### Data Privacy

- 📝 PDFs are processed server-side only
- 🔒 No persistent storage of uploaded PDFs (configurable)
- 🛡️ API keys stored in environment variables
- 🔐 Firebase security rules restrict access

### Recommendations

1. **Use Vertex AI for production** (better rate limits, audit logging)
2. **Implement API key rotation** every 90 days
3. **Add authentication** to prevent abuse
4. **Use Cloud Tasks** for queue-based processing
5. **Monitor API usage** via Google Cloud Console

---

## 🚢 Deployment

### Deploy to Firebase App Hosting

```bash
# Build the Next.js app
npm run build

# Deploy to Firebase
firebase deploy

# Deploy only functions
firebase deploy --only functions

# Deploy only hosting
firebase deploy --only hosting
```

### Monitor Deployment

```bash
# View deployment logs
firebase functions:log

# Check Genkit traces
firebase functions:log --tail

# Monitor Firestore
firebase firestore:inspect
```

### Production Checklist

- [ ] Environment variables configured for production
- [ ] API quotas increased if needed
- [ ] Error logging and monitoring set up
- [ ] CORS configured if needed
- [ ] Rate limiting implemented
- [ ] Security rules applied to Firestore
- [ ] Backup strategy for data

---

## 🧪 Testing

### Unit Tests

```bash
# Run tests
npm run test

# Test specific file
npm run test -- __tests__/flows.test.ts
```

### Manual Testing

1. **Small PDF (< 1 MB)** - Verify basic functionality
2. **Medium PDF (5 MB)** - Check performance
3. **Large PDF (15 MB)** - Stress test
4. **Corrupted PDF** - Error handling
5. **Image-based PDF** - Should fail gracefully

### Test Data

Available in `/public/test-pdfs/`:
- `simple.pdf` - 1 page, text
- `medium.pdf` - 10 pages, mixed content
- `complex.pdf` - 30 pages, technical content

---

## 📈 Performance Optimization

### File Size Optimization

```typescript
// Max safe base64 size calculation
const maxFileSizeMB = 15;
const actualFileSizeMB = (base64String.length * 3) / 4 / (1024 * 1024);

if (actualFileSizeMB > maxFileSizeMB) {
  // Use Firebase Storage instead
}
```

### Caching Strategies

```typescript
// Cache quiz results
const cacheKey = `quiz_${pdfHash}`;
const cached = await db.collection('quizCache').doc(cacheKey).get();
```

### Parallel Processing

For multiple PDFs, use Cloud Tasks or Firestore batch operations.

---

## 📚 Documentation

### Related Resources

- [Firebase Genkit Docs](https://firebase.google.com/docs/genkit)
- [Google AI Studio](https://aistudio.google.com/)
- [Vertex AI Documentation](https://cloud.google.com/vertex-ai)
- [Gemini API Reference](https://ai.google.dev/gemini-api/docs)
- [Next.js Documentation](https://nextjs.org/docs)

### Examples

- **Simple Quiz Generation**: See `examples/basic.ts`
- **Batch Processing**: See `examples/batch.ts`
- **Custom Prompts**: See `examples/custom-prompt.ts`

---

## 🤝 Contributing

We welcome contributions! Here's how to get started:

1. **Fork** the repository
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Contribution Guidelines

- Follow the existing code style
- Add tests for new features
- Update documentation
- Keep commits atomic and descriptive

---

## 📝 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## Contributors

- [**Vaishnavi Kathar**](https://github.com/Vaishnavikathar)
- [**Gauri Kulkarni**](https://github.com/Gaurii-01)
- [**Meet Wadekar**](https://github.com/maskedwolf4)

---



## 🎯 Roadmap

### Upcoming Features

- [ ] **File Storage Support**: Upload PDFs to Firebase Storage for larger files
- [ ] **Multiple Language Support**: Generate quizzes in different languages
- [ ] **Custom Question Styles**: Allow users to specify question difficulty
- [ ] **Quiz Sharing**: Generate shareable quiz links
- [ ] **Analytics Dashboard**: Track quiz statistics and user performance
- [ ] **Batch Processing**: Process multiple PDFs simultaneously
- [ ] **OCR Support**: Handle scanned/image-based PDFs
- [ ] **Export Formats**: Download as PDF, DOCX, CSV
- [ ] **Quiz Editor**: Manual edit questions before saving
- [ ] **Version History**: Track changes to generated quizzes

### Long-term Vision

- AI-powered adaptive learning paths
- Integration with LMS platforms (Canvas, Moodle)
- Real-time collaborative quiz generation
- AI tutor powered by multi-agent system

---

##  

---

## ⭐ Acknowledgments

- **Firebase Team** for Genkit framework
- **Google AI** for Gemini models
- **Community** for feedback and contributions
- **Open Source** projects that made this possible

---

**Happy Learning! 🚀**
