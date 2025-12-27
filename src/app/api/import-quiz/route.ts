import { NextResponse } from 'next/server';
import { importQuizFromPdf } from '@/ai/flows/import-quiz-from-pdf';
import pdf from 'pdf-parse';

export const config = {
  api: {
    bodyParser: false, // Disable the default body parser to handle FormData
  },
};

// This is a helper function to read the body of a request.
async function getBody(req: Request) {
  const contentType = req.headers.get('content-type');
  if (contentType?.includes('multipart/form-data')) {
    const formData = await req.formData();
    return formData;
  }
  return null;
}

export async function POST(req: Request) {
  try {
    const formData = await getBody(req);
    
    if (!formData || !formData.has('file')) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const file = formData.get('file') as File | null;
    const numQuestions = parseInt(formData.get('numQuestions') as string, 10) || 10;
    const difficulty = (formData.get('difficulty') as 'easy' | 'medium' | 'hard') || 'medium';
    const timePerQuestion = parseInt(formData.get('timePerQuestion') as string, 10) || 30;
    const pointsPerQuestion = parseInt(formData.get('pointsPerQuestion') as string, 10) || 100;

    if (!file) {
      return NextResponse.json({ error: 'File is missing' }, { status: 400 });
    }

    // 1. Read the PDF file into a buffer
    const fileBuffer = Buffer.from(await file.arrayBuffer());

    // 2. Extract text from the PDF buffer
    const pdfData = await pdf(fileBuffer);
    const documentText = pdfData.text;

    if (!documentText) {
        return NextResponse.json({ error: 'Could not extract text from PDF.' }, { status: 500 });
    }

    // 3. Call the Genkit flow with the extracted text
    const result = await importQuizFromPdf({
      documentText,
      numQuestions,
      difficulty,
      timePerQuestion,
      pointsPerQuestion,
    });

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error('[API /api/import-quiz] Error:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ error: `Failed to process PDF: ${errorMessage}` }, { status: 500 });
  }
}
