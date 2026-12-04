import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";

interface TowRequestModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const TowRequestModal = ({ open, onOpenChange }: TowRequestModalProps) => {
  const [vehicleType, setVehicleType] = useState("");
  const [condition, setCondition] = useState("");

  const handleSubmit = () => {
    let message: string;
    
    if (vehicleType && condition) {
      message = `Olá KULE! Preciso de guincho 🚨
Veículo: ${vehicleType}
Condição: ${condition}`;
    } else {
      message = "Olá Kulé, gostaria de Solicitar guincho";
    }

    const whatsappUrl = `https://wa.me/5511966227249?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
    onOpenChange(false);
  };

  const isFormValid = vehicleType && condition;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-2rem)] max-w-[calc(100%-2rem)] sm:max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-lg bg-white p-4 sm:p-6 gap-3 sm:gap-4">
        <DialogHeader>
          <DialogTitle className="pr-8 text-xl sm:text-2xl font-semibold text-foreground">
            Solicitar Guincho
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 sm:space-y-6 py-2 sm:py-4">
          {/* Vehicle Type */}
          <div className="space-y-3">
            <Label className="text-sm sm:text-base font-medium">1️⃣ Qual o veículo?</Label>
            <RadioGroup value={vehicleType} onValueChange={setVehicleType}>
              <div className="flex min-h-8 items-center space-x-3">
                <RadioGroupItem value="Moto" id="moto" />
                <Label htmlFor="moto" className="cursor-pointer">Moto</Label>
              </div>
              <div className="flex min-h-8 items-center space-x-3">
                <RadioGroupItem value="Carro" id="carro" />
                <Label htmlFor="carro" className="cursor-pointer">Carro</Label>
              </div>
              <div className="flex min-h-8 items-center space-x-3">
                <RadioGroupItem value="Caminhonete" id="caminhonete" />
                <Label htmlFor="caminhonete" className="cursor-pointer">Caminhonete</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Condition */}
          <div className="space-y-3">
            <Label className="text-sm sm:text-base font-medium">2️⃣ Qual a condição do veículo?</Label>
            <RadioGroup value={condition} onValueChange={setCondition}>
              <div className="flex min-h-8 items-center space-x-3">
                <RadioGroupItem value="Pane elétrica" id="pane-eletrica" />
                <Label htmlFor="pane-eletrica" className="cursor-pointer">Pane elétrica</Label>
              </div>
              <div className="flex min-h-8 items-center space-x-3">
                <RadioGroupItem value="Pane mecânica" id="pane-mecanica" />
                <Label htmlFor="pane-mecanica" className="cursor-pointer">Pane mecânica</Label>
              </div>
              <div className="flex min-h-8 items-center space-x-3">
                <RadioGroupItem value="Capotamento" id="capotamento" />
                <Label htmlFor="capotamento" className="cursor-pointer">Capotamento</Label>
              </div>
              <div className="flex min-h-8 items-center space-x-3">
                <RadioGroupItem value="Acidente/Colisão" id="acidente" />
                <Label htmlFor="acidente" className="cursor-pointer">Acidente/Colisão</Label>
              </div>
              <div className="flex min-h-8 items-center space-x-3">
                <RadioGroupItem value="Pneu furado" id="pneu-furado" />
                <Label htmlFor="pneu-furado" className="cursor-pointer">Pneu furado</Label>
              </div>
              <div className="flex min-h-8 items-center space-x-3">
                <RadioGroupItem value="Sem combustível" id="sem-combustivel" />
                <Label htmlFor="sem-combustivel" className="cursor-pointer">Sem combustível</Label>
              </div>
            </RadioGroup>
          </div>

        </div>

        <Button
          onClick={handleSubmit}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-4 sm:py-6 text-base sm:text-lg"
        >
          ✔️ Enviar via WhatsApp
        </Button>
      </DialogContent>
    </Dialog>
  );
};
