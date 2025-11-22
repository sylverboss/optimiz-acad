
"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle, PartyPopper } from "lucide-react";

interface ConfirmationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ConfirmationModal({ open, onOpenChange }: ConfirmationModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md text-center p-8">
        <DialogHeader className="space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <PartyPopper className="h-10 w-10 text-green-600" />
            </div>
          <DialogTitle className="text-2xl font-bold">Bienvenue dans la communauté !</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Merci d'avoir confirmé votre adresse e-mail. Vous êtes maintenant prêt à recevoir nos meilleures stratégies et conseils pour transformer votre carrière.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-6">
          <Button onClick={() => onOpenChange(false)} className="w-full">
            Continuer vers le site
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
