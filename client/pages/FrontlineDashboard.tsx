import { useState } from "react";
import FrontlineLayout from "@/components/FrontlineLayout";
import DashboardOverview from "@/components/frontline/DashboardOverview";
import DataEntryPage from "@/components/frontline/DataEntryPage";
import ReportsPage from "@/components/frontline/ReportsPage";
import FollowUpPage from "@/components/frontline/FollowUpPage";

export default function FrontlineDashboard() {
  const [currentPage, setCurrentPage] = useState("dashboard");

  const renderPage = () => {
    switch (currentPage) {
      case "data-entry":
        return <DataEntryPage />;
      case "reports":
        return <ReportsPage />;
      case "follow-ups":
        return <FollowUpPage />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <FrontlineLayout currentPage={currentPage} onPageChange={setCurrentPage}>
      {renderPage()}
    </FrontlineLayout>
  );
}
