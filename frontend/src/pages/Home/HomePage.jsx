import PostCodeForm from "../../components/PostCodeForm";
import "./HomePage.css";


export function HomePage() {


  return (
    <>
      <h1>WattWise</h1>
      <div className="centralDisplay">
        <PostCodeForm/>
      </div>
    </>
  );
}
