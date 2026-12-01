import { Link } from "react-router-dom";
import "./pages.css";
import lessons from "../data/lessons";

const LLOT = () => {
  const groupedLessons = Object.groupBy(lessons, (lesson) =>
    new Date(lesson.date).getFullYear(),
  );

  // convert the grouped lessons by date into Array
  const entries = Object.entries(groupedLessons);
  const sortedEntries = entries.sort(([a], [b]) => b - a);
  // console.log(sortedEntries);
  return (
    <>
      <title>LLOT | Prem PS</title>
      <div className="title">
        <h1 className="llot-h">LLOT</h1>
        <p>💭 Lessons learned over the time...</p>
      </div>
      <div className="data">
        {sortedEntries.map(([year, yearLessons]) => (
          <div key={year} className="year-group">
            <h2 className="year-heading">{year}</h2>

            <div className="lesson-list">
              {yearLessons.map((lesson) => (
                <Link
                  key={lesson.id}
                  to={`/llot/${lesson.id}`}
                  className="lesson-item-link"
                >
                  <div className="lesson-item">
                    <div className="lesson-header-row">
                      <h3 className="lesson-title">{lesson.title}</h3>
                      <p className="lesson-date">
                        {lesson.date
                          .split(",")[0]
                          .toLowerCase()
                          .replace(
                            /^[a-z]+/,
                            (month) =>
                              month.charAt(0).toUpperCase() + month.slice(1, 3),
                          )}
                      </p>
                    </div>
                    <p className="lesson-desc">{lesson.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default LLOT;
