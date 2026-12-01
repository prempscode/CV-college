import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import lessons from "../data/lessons.js";
import "./pages.css";
const LessonDetail = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const handleClick = () => {
    setIsExpanded((prev) => !prev);
  };
  const { id } = useParams();
  const lesson = lessons.find((item) => item.id === Number(id));

  if (!lesson) {
    return (
      <div className="container">
        <h2>Lesson not found</h2>
        <Link to="/llot">← Back to LLOT</Link>
      </div>
    );
  }
  return (
    <div className="lesson-detail-container">
      <div className="back-button">
        <Link to="/llot" className="back-link">
          Back
        </Link>
      </div>
      <div className="header-box">
        <h1 className="lesson-main-title">{lesson.title}</h1>
      </div>

      <div className="date-time">
        <p className="lesson-date">{lesson.date}</p>
        <p className="lesson-time">{lesson.readTime}</p>
      </div>

      <h3 className="lesson-inner-head">{lesson.innerHead}</h3>

      <div className="lesson-content-blocks">
        {lesson.content.map((block, index) => {
          // console.log(block)
          if (block.type === "text") {
            return (
              <p key={index} className="content-text">
                {block.value}
              </p>
            );
          }

          if (block.type === "image") {
            return (
              block.url && (
                <div
                  key={index}
                  className={`image-container ${isExpanded ? "expanded" : ""}`}
                >
                  <img
                    src={block.url}
                    onClick={handleClick}
                    className="img"
                    alt={block.alt || "Lesson screenshot"}
                  />
                </div>
              )
            );
          }

          if (block.type === "list") {
            return (
              <div key={index} className="content-list-wrapper">
                {block.title && <h4 className="list-title" >{block.title}</h4>}
                <ol className="ol">
                  {block.items.map((item, i) => (
                    <li className="list-li" key={i}>{item}</li>
                  ))}
                </ol>
              </div>
            );
          }

          return null;
        })}
      </div>
    </div>
  );
};

export default LessonDetail;
