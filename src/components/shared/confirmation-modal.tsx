
"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { PartyPopper } from "lucide-react";
import { content } from "@/lib/content";

interface ConfirmationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ConfirmationModal({ open, onOpenChange }: ConfirmationModalProps) {
  const { title, description, buttonText } = content.confirmationModal;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md text-center p-8">
        <DialogHeader className="space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <PartyPopper className="h-10 w-10 text-green-600" />
            </div>
          <DialogTitle className="text-2xl font-bold">{title}</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {description}
          </DialogDescription>
        </DialogHeader>
        <div className="mt-6">
          <Button onClick={() => onOpenChange(false)} className="w-full">
            {buttonText}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
