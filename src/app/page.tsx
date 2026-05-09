import ThreatNetwork from "@/components/ThreatNetwork";
import LiveThreatFeed from "@/components/LiveThreatFeed";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Top Section: Hackathon Wow Factor */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ThreatNetwork />
        </div>
        <div className="lg:col-span-1">
          <LiveThreatFeed />
        </div>
      </section>

      {/* Main Forensics Dashboard */}
      <section>
        <Dashboard />
      </section>
    </div>
  );
}
