
'use client';

import { useEffect, useState, use } from "react";
import { useFirestore } from "@/firebase";
import { doc, getDoc } from "firebase/firestore";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, Phone, Star, MapPin, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function HousingDetailPage({ params }: { params: Promise<{ housingId: string }> }) {
  const { housingId } = use(params);
  const firestore = useFirestore();
  const [listing, setListing] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!firestore || !housingId) return;

    const fetchListing = async () => {
      try {
        const docRef = doc(firestore, "housing", housingId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setListing({ id: docSnap.id, ...docSnap.data() });
        } else {
          setListing(null);
        }
      } catch (error) {
        console.error("Error fetching housing listing:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchListing();
  }, [firestore, housingId]);

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!listing) {
    notFound();
  }
  
  const images = listing.imageUrls && listing.imageUrls.length > 0 ? listing.imageUrls : ["https://placehold.co/600x400?text=Pas+d'image"];

  return (
    <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
        <div className="md:col-span-2 space-y-6">
            <div className="aspect-video relative w-full rounded-lg overflow-hidden shadow-lg bg-muted">
                <Image src={images[0]} alt={listing.title} fill className="object-cover" />
            </div>

            {images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                    {images.map((img: string, i: number) => (
                        <div key={i} className="aspect-video relative rounded-md overflow-hidden bg-muted">
                            <Image src={img} alt={`${listing.title} ${i}`} fill className="object-cover" />
                        </div>
                    ))}
                </div>
            )}
            
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Description</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground whitespace-pre-wrap">{listing.description}</p>
                </CardContent>
            </Card>
        </div>

        <div className="space-y-6">
            <div className="space-y-2">
                <Badge variant="secondary">{listing.type}</Badge>
                <h1 className="text-3xl lg:text-4xl font-bold tracking-tight font-headline">{listing.title}</h1>
                <p className="text-3xl font-bold text-primary">{listing.price}</p>
                 <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4"/>
                    <span>{listing.location}</span>
                </div>
            </div>
            
            <Card>
                 <CardContent className="p-4 flex flex-col gap-4">
                    <Button className="w-full" variant="outline" size="lg">
                      <MessageSquare className="mr-2 h-5 w-5"/>
                      Contacter le propriétaire
                    </Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Informations du propriétaire</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="flex items-center gap-4">
                        <Avatar>
                            <AvatarImage src={`https://picsum.photos/seed/owner${listing.ownerId}/100/100`} />
                            <AvatarFallback>P</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-bold">Annonceur vérifié</p>
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                <span>Note communautaire élevée</span>
                            </div>
                        </div>
                   </div>
                   <Button variant="secondary" className="w-full">
                        <Phone className="mr-2 h-4 w-4"/> Afficher le numéro
                   </Button>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
