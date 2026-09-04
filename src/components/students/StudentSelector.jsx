import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import StudentCard from "./StudentCard";
import SearchBar from "../common/SearchBar";
import EmptyState from "../common/EmptyState";
import { useDebounce } from "../../hooks/useDebounce";
import { searchStudents } from "../../utils/helpers";

export default function StudentSelector({ students, onSelect }) {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 200);
  const gridRef = useRef(null);

  const results = searchStudents(students, debouncedQuery);

  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll(".student-card");
    gsap.fromTo(
      cards,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.45, ease: "power2.out", stagger: 0.06 },
    );
  }, [debouncedQuery]);

  return (
    <div className="w-full">
      <div className="mx-auto mb-8 max-w-sm">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search by name, ID or program..."
        />
      </div>

      {results.length === 0 ? (
        <EmptyState
          icon="search"
          title="No matching profiles"
          description="Try a different name, student ID, or program."
        />
      ) : (
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {results.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
}
