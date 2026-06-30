"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Clock, Heart, Shield, Sparkles } from "lucide-react"

interface PiercingDetail {
  id: number
  title: string
  category: string
  image: string
  healingTime: string
  painLevel: string
  aftercare: string[]
  jewelry: string[]
  price: string
}

interface PiercingDetailModalProps {
  piercing: PiercingDetail | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function PiercingDetailModal({ piercing, open, onOpenChange }: PiercingDetailModalProps) {
  if (!piercing) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto glass-strong border-white/10 rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{piercing.title}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Image */}
          <div className="relative aspect-video overflow-hidden rounded-xl">
            <img
              src={piercing.image || "/placeholder.svg"}
              alt={piercing.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Category and Price */}
          <div className="flex items-center justify-between">
            <Badge variant="secondary" className="text-sm glass border-white/10">
              {piercing.category}
            </Badge>
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {piercing.price}
            </span>
          </div>

          {/* Healing Time */}
          <div className="flex items-start gap-3 p-4 glass rounded-xl">
            <Clock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold mb-1 text-sm">Tiempo de Cicatrización</h3>
              <p className="text-foreground/50 text-sm">{piercing.healingTime}</p>
            </div>
          </div>

          {/* Pain Level */}
          <div className="flex items-start gap-3 p-4 glass rounded-xl">
            <Heart className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold mb-1 text-sm">Nivel de Dolor</h3>
              <p className="text-foreground/50 text-sm">{piercing.painLevel}</p>
            </div>
          </div>

          {/* Aftercare */}
          <div className="flex items-start gap-3 p-4 glass rounded-xl">
            <Shield className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="font-semibold mb-2 text-sm">Cuidados Post-Piercing</h3>
              <ul className="space-y-1">
                {piercing.aftercare.map((care, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">·</span>
                    <span className="text-foreground/50">{care}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Jewelry Options */}
          <div className="flex items-start gap-3 p-4 glass rounded-xl">
            <Sparkles className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="font-semibold mb-2 text-sm">Opciones de Joyería</h3>
              <div className="flex flex-wrap gap-2">
                {piercing.jewelry.map((item, index) => (
                  <Badge key={index} variant="outline" className="glass border-white/10 text-foreground/60">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
