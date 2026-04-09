import './App.css';

import {App01_01, App01_02, App01_03, App01_04, App01_05, App01_06, App01_07, App01_08} from './apps/App01';

const appOptions = [App01_01, App01_02, App01_03, App01_04, App01_05, App01_06, App01_07, App01_08];
const CurrentApp = appOptions[7];

function App() {
  return <CurrentApp />;
}

export default App;