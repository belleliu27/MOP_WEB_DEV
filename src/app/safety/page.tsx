import Card from "@/components/ui/Card";
import MapPlaceholder from "@/components/MapPlaceholder";
import {
  Shield,
  Flame,
  Phone,
  Ambulance,
  ShieldAlert,
  AlertTriangle,
} from "lucide-react";

type Contact = { label: string; phone: string; icon: React.ReactNode };
const CONTACTS: Contact[] = [
  { label: "Fire", phone: "000", icon: <Flame /> },
  { label: "Police", phone: "000", icon: <Shield /> },
  { label: "Ambulance", phone: "000", icon: <Ambulance /> },
];

type Alert = { title: string; detail: string; icon: React.ReactNode };
const ALERTS: Alert[] = [
  {
    title: "Road Closure",
    detail: "Collins St (King→William) 10:00–14:00",
    icon: <AlertTriangle />,
  },
  {
    title: "Heat Warning",
    detail: "High UV index 11–16:00; drink water & seek shade",
    icon: <ShieldAlert />,
  },
];

function ContactCard({ c }: { c: Contact }) {
  return (
    <Card className="p-5 grid place-items-center text-center">
      <div className="text-neutral-600">{c.icon}</div>
      <div className="mt-2 font-medium">{c.label}</div>
      <a
        href={`tel:${c.phone}`}
        className="mt-1 inline-flex items-center gap-2 text-sm text-blue-600 hover:underline"
      >
        <Phone className="h-4 w-4" /> {c.phone}
      </a>
    </Card>
  );
}

function AlertCard({ a }: { a: Alert }) {
  return (
    <Card className="p-4">
      <div className="flex items-start gap-3">
        <div className="text-neutral-600">{a.icon}</div>
        <div>
          <div className="font-medium">{a.title}</div>
          <div className="text-sm text-neutral-600 mt-1">{a.detail}</div>
        </div>
      </div>
    </Card>
  );
}

export default function SafetyPage() {
  return (
    <div className="space-y-10">
      {/* Safety Overview */}
      <section className="space-y-4">
        <h1 className="text-3xl font-bold">Safety Overview</h1>
        <div className="grid md:grid-cols-[1fr_1fr] gap-6">
          <Card className="h-40" />
          <div className="space-y-3">
            <Card className="h-16" />
            <Card className="h-16" />
          </div>
        </div>
      </section>

      {/* Emergency Contacts */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Emergency Contacts</h2>
        <div className="grid sm:grid-cols-3 gap-5">
          {CONTACTS.map((c) => (
            <ContactCard key={c.label} c={c} />
          ))}
        </div>
      </section>

      {/* Map */}
      <section className="space-y-4">
        <MapPlaceholder label="Map Component (safety incidents / AED / shelters)" />
      </section>

      {/* Safety Tips + Report */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Safety Tips</h2>
        <ul className="list-disc pl-5 text-neutral-700 space-y-1">
          <li>Stay aware of surroundings; use well-lit routes.</li>
          <li>
            For emergencies dial <strong>000</strong>; share your location when
            safe.
          </li>
        </ul>
        <button className="rounded-xl bg-black text-white px-4 py-2 text-sm">
          Report Safety Issue
        </button>
      </section>

      {/* Alerts / Notifications */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Alerts & Notifications</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {ALERTS.map((a) => (
            <AlertCard key={a.title} a={a} />
          ))}
        </div>
      </section>
    </div>
  );
}
