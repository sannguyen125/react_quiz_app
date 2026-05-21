import React from "react";

const Result = (props) => {
  return (
    <>
      <h2>Kết Quả</h2>
      <p className="result">
        Bạn trả lời đúng {props.score} / {props.totalQuestionNum} câu 👏👏👏
      </p>

      <div className="resultButtonsContainer">
        <button className="result-button" onClick={props.reWatch}>
          Xem Lại
        </button>
        <button className="result-button" onClick={props.restartQuiz}>
          Làm Lại Quiz
        </button>
      </div>
    </>
  );
};

export default Result;
