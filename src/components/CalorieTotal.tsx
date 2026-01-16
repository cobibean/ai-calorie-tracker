interface CalorieTotalProps {
  total: number;
}

export default function CalorieTotal({ total }: CalorieTotalProps) {
  const formattedTotal = total.toLocaleString();
  
  return (
    <div 
      className="text-center py-8"
      aria-label={`Total calories today: ${formattedTotal}`}
    >
      <div className="text-7xl md:text-8xl font-bold text-foreground tracking-tight">
        {formattedTotal}
      </div>
      <div className="text-muted text-lg mt-2 font-medium">
        calories today
      </div>
    </div>
  );
}
