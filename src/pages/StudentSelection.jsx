import { useEffect, useRef } from "react";
import gsap from "gsap";
import StudentSelector from "../components/students/StudentSelector";
import Icon from "../components/common/Icon";
import { useStudentContext } from "../context/StudentContext";
import { INSTITUTE_NAME } from "../utils/constants";

export default function StudentSelection() {
  const { students, selectStudent } = useStudentContext();
  const heroRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      heroRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
    );
  }, []);

  return (
    <div className="min-h-screen bg-cream px-4 py-12 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div
          ref={heroRef}
          className="mb-10 flex flex-col items-center text-center"
        >
          <div className="mb-5 flex items-center gap-2 rounded-full border border-olive-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-olive-700">
            <Icon name="building" size={12} />
            {INSTITUTE_NAME}
          </div>
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-olive-800 text-cream">
            <Icon name="logo" size={24} />
          </div>
          <h1 className="font-display text-3xl font-bold text-olive-950 sm:text-4xl">
            Welcome to StudentHub
          </h1>
          <p className="mt-3 max-w-md text-sand-600">
            Select a student profile to explore their academic dashboard.
          </p>
        </div>

        <StudentSelector students={students} onSelect={selectStudent} />
      </div>
    </div>
  );
}
