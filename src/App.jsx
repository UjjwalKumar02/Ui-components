import OtpInputBox from "./components/OtpInputBox";
import ContextProvider from "./store/ContextProvider";
import MainPage from "./ui/MainPage";

function App() {
  return (
    <ContextProvider>
      <MainPage />
    </ContextProvider>
  );
}

export default App;
