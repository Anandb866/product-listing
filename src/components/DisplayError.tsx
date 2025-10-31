import "../css/errorPage.css";

const DisplayError = ({ error }: { error: Error }) => {
  return (
    <div className="error-page">
      <h1 className="notFoundTitle">Oops! Some error occurred</h1>
      <p className="notFoundDesc">{error.message}</p>
    </div>
  );
};

export default DisplayError;
