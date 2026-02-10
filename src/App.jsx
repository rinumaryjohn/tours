import { useEffect, useState } from "react";
import Loading from "./Loading";
import Tours from "./Tours";

const url = "https://www.course-api.com/react-tours-project";

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [value, setValue] = useState([]);

  const removeTour = (id) => {
    const newTours = value.filter((tour) => tour.id != id);
    setValue(newTours);
  };
  const fetchTours = async () => {
    setIsLoading(true);
    try {
      const toursResp = await fetch(url);
      const tours = await toursResp.json();
      setValue(tours);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };
  useEffect(() => {
    fetchTours();
  }, []);

  if (isLoading) {
    return <Loading></Loading>;
  }
  if (value.length === 0) {
    return (
      <>
        <h2>No tours left</h2>
        <button type="button" onClick={fetchTours} className="btn">
          Fetch Tours
        </button>
      </>
    );
  }
  return (
    <main>
      <Tours tours={value} removeTour={removeTour}></Tours>
    </main>
  );
};
export default App;
