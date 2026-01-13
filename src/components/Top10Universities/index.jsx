import React from "react";
import CommonTable from "../CommonTable";
import Link from "next/link";

const Top10Universities = () => {
  const collegeList = {
    tableName: "",
    columns: [
      {
        name: "College",
      },
      {
        name: "Ranking",
      },
      {
        name: "More Info",
      },
    ],
    rows: [
      [
        "Samara State Medical University, Russia",
        "1",
        <Link href="/colleges/samara-state-medical-university">View more</Link>,
      ],
      [
        "Krasnoyarsk State Medical University, Russia",
        "2",
        <Link href="/colleges/krasnoyarsk-state-medical-university">
          View more
        </Link>,
      ],
      [
        "Tver State Medical University, Russia",
        "3",
        <Link href="/colleges/tver-state-medical-university">View more</Link>,
      ],
      [
        "Kazan State Medical University, Russia",
        "4",
        <Link href="/colleges/kazan-state-medical-university">View more</Link>,
      ],
      [
        "Government Ayurvedic College and Hospital, Kazakhstan",
        "5",
        <Link href="/colleges/government-ayurvedic-college-and-hospital">
          View more
        </Link>,
      ],
      [
        "Kemerovo State Medical University, Russia",
        "6",
        <Link href="/colleges/kemerovo-state-medical-university">
          View more
        </Link>,
      ],
    ],
  };

  return (
    <section className="coach-section rel z-1 pb-4 bg-lighter">
      <div className="container mb-4">
        <div className="section-title text-center mb-40">
          <h2>Top 10 Universities</h2>
        </div>

        <CommonTable tableData={collegeList} />
      </div>
    </section>
  );
};

export default Top10Universities;
