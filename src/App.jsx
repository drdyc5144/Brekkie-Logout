import Location from "./Components/Location";
import AddOrder from "./Components/AddOrder";
import Logout from "./Components/Logout";
import ConfirmLogout from "./Components/ConfirmLogout";
function App() {
  return (
    <>
      <Location />
      <AddOrder />;
      <Logout />
      <ConfirmLogout />
    </>
  );
}

export default App;
