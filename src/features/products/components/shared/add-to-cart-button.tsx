"use client";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

function AddToCardButton() {
  return (
    <div className="h-full w-full">
      <Button className="h-full w-full rounded-full bms">
        Add To Cart <ShoppingCart className="w-4! h-4!" />
      </Button>
    </div>
  );
}

export default AddToCardButton;
