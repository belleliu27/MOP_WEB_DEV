import {
  Search,
  Filter,
  ParkingCircle,
  Bike,
  Accessibility,
  BarChart3,
} from "lucide-react";
import Card from "@/components/ui/Card";
import MapPlaceholder from "@/components/MapPlaceholder";

type Dataset = {
  title: string;
  updated: string; // ISO date string
  icon: React.ReactNode;
};

const DATASETS: Dataset[] = [
  {
    title: "Off-street Car Park Availability",
    updated: "2025-07-09",
    icon: <ParkingCircle />,
  },
  {
    title: "Motorbike Parking Locations",
    updated: "2025-06-14",
    icon: <Bike />,
  },
  {
    title: "Disabled Parking Permit Locations",
    updated: "2025-07-18",
    icon: <Accessibility />,
  },
  {
    title: "Parking Fine Statistics",
    updated: "2025-06-28",
    icon: <BarChart3 />,
  },
];

function DatasetCard({ item }: { item: Dataset }) {
  return (
    <Card className="p-5 hover:shadow-md transition grid grid-cols-[1fr_auto] gap-2">
      <div>
        <h3 className="font-semibold leading-snug">{item.title}</h3>
        <p className="text-xs text-neutral-600 mt-3">
          Updated Date: {item.updated}
        </p>
      </div>
      <div className="text-neutral-500">{item.icon}</div>
    </Card>
  );
}

function FilterSidebar() {
  return (
    <Card className="p-4 sticky top-20">
      <div className="flex items-center gap-2 rounded-lg bg-neutral-100 px-3 py-2 text-sm">
        <Filter className="h-4 w-4" />
        <span>Filter Options</span>
        <div className="ml-auto">
          <Search className="h-4 w-4 text-neutral-500" />
        </div>
      </div>

      <div className="mt-4 space-y-4 text-sm">
        {[
          "Sort By",
          "Parking Type",
          "Sensor Type",
          "Availability",
          "Publisher",
        ].map((g) => (
          <fieldset key={g} className="space-y-2">
            <legend className="font-medium">{g}</legend>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="h-4 w-4" />{" "}
              <span>Option A</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="h-4 w-4" />{" "}
              <span>Option B</span>
            </label>
          </fieldset>
        ))}
      </div>
    </Card>
  );
}

export default function ParkingPage() {
  return (
    <div className="space-y-8">
      {/* Title row */}
      <Card className="p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-bold">Parking Data Overview</h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-neutral-600">Available Datasets</span>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
              <input
                placeholder="Search datasets..."
                className="pl-9 pr-3 py-2 text-sm rounded-lg border w-64"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Layout: sidebar + datasets */}
      <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-6">
        <FilterSidebar />
        <div className="space-y-6">
          {/* dataset grid */}
          <div className="grid sm:grid-cols-2 gap-5">
            {DATASETS.map((d) => (
              <DatasetCard key={d.title} item={d} />
            ))}
          </div>

          {/* map placeholder that you can replace later */}
          <MapPlaceholder label="Map Placeholder (Parking occupancy / EV / Alerts)" />
        </div>
      </div>
    </div>
  );
}
