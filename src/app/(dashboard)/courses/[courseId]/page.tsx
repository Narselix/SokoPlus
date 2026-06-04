
'use client';

import { useEffect, useState, use } from "react";
import { useFirestore } from "@/firebase";
import { doc, getDoc } from "firebase/firestore";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Clock, RadioButton, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function CourseDetailPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = use(params);
  const firestore = useFirestore();
  const [course, setCourse] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!firestore || !courseId) return;

    const fetchCourse = async () => {
      try {
        const docRef = doc(firestore, "courses", courseId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setCourse({ id: docSnap.id, ...docSnap.data() });
        } else {
          setCourse(null);
        }
      } catch (error) {
        console.error("Error fetching course:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [firestore, courseId]);

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!course) {
    notFound();
  }
  
  const modules = course.modules || [];
  const totalLessons = modules.reduce((acc: number, mod: any) => acc + (mod.lessons?.length || 0), 0);
  const progress = course.progress || 0;

  return (
    <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
            <div>
                <div className="aspect-video relative w-full rounded-lg overflow-hidden mb-4 bg-muted">
                    {course.imageUrl && <Image src={course.imageUrl} alt={course.title} fill className="object-cover" />}
                </div>
                <Badge variant="secondary" className="mb-2">{course.category}</Badge>
                <h1 className="text-3xl lg:text-4xl font-bold tracking-tight font-headline">{course.title}</h1>
                <p className="text-lg text-muted-foreground mt-2">{course.description}</p>
                <p className="text-sm text-muted-foreground mt-2">Créé par {course.teacher}</p>
            </div>

            <div>
                <h2 className="text-2xl font-bold font-headline mb-4">Contenu du cours</h2>
                 {modules.length > 0 ? (
                   <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
                    {modules.map((module: any, index: number) => (
                        <AccordionItem value={`item-${index}`} key={index}>
                            <AccordionTrigger className="font-bold text-lg">{module.title}</AccordionTrigger>
                            <AccordionContent>
                                <ul className="space-y-2">
                                    {(module.lessons || []).map((lesson: any, lIndex: number) => (
                                        <li key={lIndex} className="flex items-center justify-between p-3 rounded-md hover:bg-muted/50 transition-colors">
                                            <div className="flex items-center gap-3">
                                                {lesson.completed ? (
                                                    <CheckCircle className="h-5 w-5 text-primary"/>
                                                ) : (
                                                    <RadioButton className="h-5 w-5 text-muted-foreground"/>
                                                )}
                                                <span className="flex-1">{lesson.title}</span>
                                            </div>
                                            <div className="text-sm text-muted-foreground flex items-center gap-2">
                                                <Clock className="h-4 w-4"/>
                                                {lesson.duration}
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                   </Accordion>
                 ) : (
                    <p className="text-muted-foreground italic">Le plan détaillé de ce cours sera bientôt publié.</p>
                 )}
            </div>
        </div>

        <div className="space-y-6">
            <Card className="overflow-hidden">
                <CardHeader>
                    <CardTitle>Progression</CardTitle>
                </CardHeader>
                <CardContent>
                    <Progress value={progress} className="h-3 mb-2" />
                    <p className="text-center text-muted-foreground text-sm">{progress}% complété</p>
                </CardContent>
                 <CardContent>
                    <Button className="w-full">
                      {progress > 0 ? "Continuer le cours" : "Commencer le cours"}
                    </Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Détails du cours</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                    <div className="flex items-center gap-2">
                        <Badge variant="outline">{course.level}</Badge>
                        <Badge variant="outline">{course.duration}</Badge>
                    </div>
                     <p><span className="font-semibold">Formateur:</span> {course.teacher}</p>
                     <p><span className="font-semibold">Catégorie:</span> {course.category}</p>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
