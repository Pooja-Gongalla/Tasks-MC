import logo from './logo.svg';
import './App.css';
import { useEffect } from 'react';
import Todolist from './Components/Todolist';
//import Acronium from './Acronium';        // if Acronium.js is in the same folder
//import Acronium from './Components/Acronium'; // adjust the path based on folder structure
import Dragdrop from './Components/Dragdrop';
import Dropdown from './Components/Dropdown';
import TabSwitch from './Components/TabSwitch';
import Pagination from './Components/Pagination';
//import Sortsalary from './Components/Sortsalary';
import Testpage from './Components/Testpage';
import Stopwatch from './Components/Stopwatch';
import ProgressBar from './Components/ProgressBar';
import OtpValidate from './Components/OtpValidate';
import ChipsInput from './Components/Chipsinput';
import Acronium from './Components/Acronium';
import Filternames from "./Components/Filternames";
// import Stopwatch from './Components/Stopwatch';
const App = () => {
  useEffect(() => {
    gethelp();
  }, []);

  async function gethelp() {
    const data = await fetch("https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&maxResults=10&regionCode=US&key=YOUR_API_KEY");
    const json = await data.json();
    console.log(json);
  }
  /* below code for progress bar*/

  const bars = [1, 5, 10, 30, 50, 70, 90, 100]; /*if 1% not visible then intervier may ask how do u make visible */
  return (
    <div>Hello world
      {/* <Todolist /> 
       {/* <Sortsalary /> */}
      {/* <Acronium/>  */}
      {/* <Dragdrop/> 
     <Dropdown/>   */}
      {/* <TabSwitch/> */}
      {/* <Pagination/>  */}
      {/* <Testpage/>}
    
      
      
      {/* below code for progress bar*/ }
      {bars.map((value) => (
        <ProgressBar key={value} progress={value} />
      ))}
      {/*
      Question	Answer
Is key={value} mandatory?	❌ No, but strongly recommended
What happens without it?	React logs a warning and may re-render inefficiently
What is best practice?	Use a unique key for each element when mapping
*/ }
      {/* // <ProgressBar progress={50} /> i can make it dynamic by using above code  */}
       {/*till above i have wrote the code for progressBar  */}

       


       {/* <OtpValidate/>
         <Stopwatch/>  */}

       {/* <ChipsInput/> */}

       {/* <Acronium/> */}
       <Filternames/>

   </div>

  )
}


export default App;


