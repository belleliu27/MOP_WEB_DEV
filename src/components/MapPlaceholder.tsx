import Card from "@/components/ui/Card";

export default function MapPlaceholder({
  label = "Map Component",
}: {
  label?: string;
}) {
  return (
    <Card className="h-64 w-full grid place-items-center text-neutral-500">
      {label}
    </Card>
  );
}
