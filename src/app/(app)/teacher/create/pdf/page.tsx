
'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { FileUp, Loader2, CheckCircle, AlertCircle, UploadCloud, Timer, Award } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type UploadStatus = 'idle' | 'uploading' | 'processing' | 'success' | 'error';
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export default function UploadPdfPage() {
    const [file, setFile] = useState<File | null>(null);
    const [status, setStatus] = useState<UploadStatus>('idle');
    const [progress, setProgress] = useState(0);
    const [numQuestions, setNumQuestions] = useState(10);
    const [difficulty, setDifficulty] = useState('medium');
    const [timePerQuestion, setTimePerQuestion] = useState(30);
    const [pointsPerQuestion, setPointsPerQuestion] = useState(100);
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
        const formData = new FormData();
        formData.append('file', file);
        formData.append('numQuestions', String(numQuestions));
        formData.append('difficulty', difficulty);
        formData.append('timePerQuestion', String(timePerQuestion));
        formData.append('pointsPerQuestion', String(pointsPerQuestion));
        
        try {
            setProgress(30);

            const response = await fetch('/api/import-quiz', {
                method: 'POST',
                body: formData,
            });

            setProgress(60);
            setStatus('processing');
            
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'API request failed');
            }

            const result = await response.json();

            setProgress(100);

            sessionStorage.setItem('newQuiz', JSON.stringify(result.quiz));

            console.log("PDF Import Result:", result);
            setStatus('success');
            toast({
                title: "Quiz Imported Successfully!",
                description: `Extracted ${result.quiz.questions.length} questions from your PDF.`,
            });
            router.push(`/teacher/quiz/pdf-imported-123/edit`);
        } catch (error) {
            console.error("PDF Processing Error:", error);
            setStatus('error');
            const errorMessage = error instanceof Error ? error.message : "The AI could not extract a quiz from the document.";
            toast({
                variant: 'destructive',
                title: "Failed to process PDF.",
                description: errorMessage,
            });
        }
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
                        Configure your quiz settings, then upload your PDF file. The AI will read it and create a quiz for you.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="num-questions">Number of Questions: {numQuestions}</Label>
                            <Slider
                                id="num-questions"
                                min={5}
                                max={20}
                                step={1}
                                value={[numQuestions]}
                                onValueChange={(value) => setNumQuestions(value[0])}
                            />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="difficulty">Difficulty</Label>
                                <Select value={difficulty} onValueChange={setDifficulty}>
                                    <SelectTrigger id="difficulty">
                                        <SelectValue placeholder="Select difficulty" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="easy">Easy</SelectItem>
                                        <SelectItem value="medium">Medium</SelectItem>
                                        <SelectItem value="hard">Hard</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="time-per-question" className="flex items-center gap-2"><Timer className="h-4 w-4" /> Time per Question (s)</Label>
                                <Input
                                    id="time-per-question"
                                    type="number"
                                    value={timePerQuestion}
                                    onChange={(e) => setTimePerQuestion(Number(e.target.value))}
                                    min={10}
                                    max={120}
                                    step={5}
                                    required
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="points-per-question" className="flex items-center gap-2"><Award className="h-4 w-4" /> Points per Question</Label>
                            <Input
                                id="points-per-question"
                                type="number"
                                value={pointsPerQuestion}
                                onChange={(e) => setPointsPerQuestion(Number(e.target.value))}
                                min={10}
                                max={1000}
                                step={10}
                                required
                            />
                        </div>
                    </div>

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
                        <p className="text-xs text-muted-foreground mt-2">Maximum file size: 10 MB</p>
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
                                {status === 'uploading' && <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Uploading file...</>}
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
