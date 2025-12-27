
'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileUp, Loader2, CheckCircle, AlertCircle, UploadCloud } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { importQuizFromPdf } from '@/ai/flows/import-quiz-from-pdf';

type UploadStatus = 'idle' | 'uploading' | 'processing' | 'success' | 'error';
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export default function UploadPdfPage() {
    const [file, setFile] = useState<File | null>(null);
    const [status, setStatus] = useState<UploadStatus>('idle');
    const [progress, setProgress] = useState(0);
    const { toast } = useToast();
    const router = useRouter();

    const handleFileChange = (files: FileList | null) => {
        if (files && files[0]) {
            if (files[0].type !== 'application/pdf') {
                toast({
                    variant: 'destructive',
                    title: 'Invalid File Type',
                    description: 'Please upload a valid PDF file.',
                });
                return;
            }
             if (files[0].size > MAX_FILE_SIZE) {
                toast({
                    variant: 'destructive',
                    title: 'File Too Large',
                    description: 'Please upload a PDF file smaller than 10MB.',
                });
                return;
            }
            setFile(files[0]);
            setStatus('idle');
            setProgress(0);
        }
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
    };
    
    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        handleFileChange(e.dataTransfer.files);
    };

    const handleSubmit = async () => {
        if (!file) return;

        setStatus('uploading');
        // Simulate upload progress
        const uploadInterval = setInterval(() => {
            setProgress(prev => Math.min(prev + 10, 99));
        }, 200);

        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = async () => {
            clearInterval(uploadInterval);
            setProgress(100);
            setStatus('processing');
            const pdfDataUri = reader.result as string;


            try {
                const result = await importQuizFromPdf({ 
                  pdfDataUri,
                  // Using default values for now, can add UI controls for these later
                  numQuestions: 10, 
                  difficulty: 'medium'
                });
                
                // Store in sessionStorage to pass to the edit page
                sessionStorage.setItem('newQuiz', JSON.stringify(result.quiz));

                console.log("PDF Import Result:", result);
                setStatus('success');
                toast({
                    title: "Quiz Imported Successfully!",
                    description: `Extracted ${result.quiz.questions.length} questions from your PDF.`,
                });
                // In a real app, save result to DB and redirect
                router.push(`/teacher/quiz/pdf-imported-123/edit`);
            } catch (error) {
                console.error("PDF Processing Error:", error);
                setStatus('error');
                toast({
                    variant: 'destructive',
                    title: "Failed to process PDF.",
                    description: "The AI could not extract a quiz from the document.",
                });
            }
        };
        reader.onerror = () => {
             clearInterval(uploadInterval);
             setStatus('error');
             toast({ variant: 'destructive', title: "Failed to read file." });
        };
    };

    return (
        <div className="max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <FileUp className="text-brand-secondary" />
                        Upload PDF to Create Quiz
                    </CardTitle>
                    <CardDescription>
                        Drag and drop your PDF file below. The AI will read it and create a quiz for you.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div 
                        className="flex flex-col items-center justify-center p-10 border-2 border-dashed rounded-lg cursor-pointer hover:border-primary transition-colors"
                        onDragOver={handleDragOver}
                        onDrop={handleDrop}
                        onClick={() => document.getElementById('pdf-upload')?.click()}
                    >
                        <UploadCloud className="w-12 h-12 text-muted-foreground" />
                        <p className="mt-4 text-center text-muted-foreground">
                            {file ? file.name : 'Drag & drop a PDF here, or click to select'}
                        </p>
                        <p className="text-xs text-muted-foreground mt-2">Maximum file size: 10240 KB</p>
                        <input
                            id="pdf-upload"
                            type="file"
                            className="hidden"
                            accept=".pdf"
                            onChange={(e) => handleFileChange(e.target.files)}
                        />
                    </div>
                    
                    {status !== 'idle' && (
                        <div className="space-y-2">
                            <Progress value={progress} />
                            <div className="flex items-center justify-center text-sm text-muted-foreground">
                                {status === 'uploading' && <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Uploading...</>}
                                {status === 'processing' && <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> AI is processing your document...</>}
                                {status === 'success' && <><CheckCircle className="mr-2 h-4 w-4 text-green-500" /> Success! Redirecting...</>}
                                {status === 'error' && <><AlertCircle className="mr-2 h-4 w-4 text-destructive" /> An error occurred.</>}
                            </div>
                        </div>
                    )}

                    <Button
                        onClick={handleSubmit}
                        disabled={!file || status === 'uploading' || status === 'processing' || status === 'success'}
                        className="w-full"
                    >
                        {status === 'processing' ? 'Processing...' : 'Upload and Generate Quiz'}
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
