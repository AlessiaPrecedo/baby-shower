import Intro from "./components/Intro";
import Invitation from "./components/Invitation";
import Countdown from "./components/Countdown";
import EventDetails from "./components/EventDetails";
import Location from "./components/Location";
import RSVP from "./components/RSVP";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="invitation-page">
      <Intro />
      <Invitation />
      <Countdown />
      <EventDetails />
      <Location />
      <RSVP />
      <Footer />
    </main>
  );
}

export default App;
