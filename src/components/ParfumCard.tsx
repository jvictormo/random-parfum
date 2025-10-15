import { Card } from "@/components/ui/card";
import type { ParfumCardProps } from "@/interfaces/Parfum";

const ParfumCard = ({
  name,
  brand,
  description,
  notes,
  family,
  concentration,
  price,
  image,
}: ParfumCardProps) => {
  return (
    <Card className="overflow-hidden border-border bg-card shadow-[var(--shadow-elegant)] transition-[var(--transition-smooth)] hover:shadow-[var(--shadow-glow)]">
      <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12">
        <div className="flex items-center justify-center bg-gradient-to-br from-muted/30 to-muted/10 rounded-2xl p-8 md:p-12">
          <img
            src={image}
            alt={`${brand} ${name}`}
            className="w-full h-auto max-w-md object-contain drop-shadow-2xl animate-in fade-in-50 zoom-in-95 duration-700"
          />
        </div>

        <div className="flex flex-col justify-center space-y-6 animate-in fade-in-50 slide-in-from-right-10 duration-700">
          <div className="space-y-2">
            <p className="text-sm font-medium text-secondary uppercase tracking-[0.2em]">
              {brand}
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight">
              {name}
            </h1>
          </div>

          <p className="text-muted-foreground text-lg leading-relaxed">
            {description}
          </p>

          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                Família Olfativa
              </p>
              <p className="text-foreground font-medium">{family}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                Concentração
              </p>
              <p className="text-foreground font-medium">{concentration}</p>
            </div>
          </div>

          <div className="space-y-4 border-t border-border pt-6">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
              Notas Olfativas
            </h3>
            {notes.map((note, index) => (
              <div key={index} className="space-y-2">
                <p className="text-xs text-secondary font-medium uppercase tracking-wide">
                  {note.category}
                </p>
                <p className="text-muted-foreground">
                  {note.items.join(", ")}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-border">
            <div>
              <p className="text-3xl font-bold bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
                {price}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ParfumCard;