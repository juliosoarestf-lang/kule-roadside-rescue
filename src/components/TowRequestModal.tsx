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
      <DialogContent className="sm:max-w-md bg-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold text-foreground">
            Solicitar Guincho
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          {/* Vehicle Type */}
          <div className="space-y-3">
            <Label className="text-base font-medium">1️⃣ Qual o veículo?</Label>
            <RadioGroup value={vehicleType} onValueChange={setVehicleType}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Moto" id="moto" />
                <Label htmlFor="moto" className="cursor-pointer">Moto</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Carro" id="carro" />
                <Label htmlFor="carro" className="cursor-pointer">Carro</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Caminhonete" id="caminhonete" />
                <Label htmlFor="caminhonete" className="cursor-pointer">Caminhonete</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Condition */}
          <div className="space-y-3">
            <Label className="text-base font-medium">2️⃣ Qual a condição do veículo?</Label>
            <RadioGroup value={condition} onValueChange={setCondition}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Pane elétrica" id="pane-eletrica" />
                <Label htmlFor="pane-eletrica" className="cursor-pointer">Pane elétrica</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Pane mecânica" id="pane-mecanica" />
                <Label htmlFor="pane-mecanica" className="cursor-pointer">Pane mecânica</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Capotamento" id="capotamento" />
                <Label htmlFor="capotamento" className="cursor-pointer">Capotamento</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Acidente/Colisão" id="acidente" />
                <Label htmlFor="acidente" className="cursor-pointer">Acidente/Colisão</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Pneu furado" id="pneu-furado" />
                <Label htmlFor="pneu-furado" className="cursor-pointer">Pneu furado</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Sem combustível" id="sem-combustivel" />
                <Label htmlFor="sem-combustivel" className="cursor-pointer">Sem combustível</Label>
              </div>
            </RadioGroup>
          </div>

        </div>

        <Button
          onClick={handleSubmit}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-6 text-lg"
        >
          ✔️ Enviar via WhatsApp
        </Button>
      </DialogContent>
    </Dialog>
  );
};
