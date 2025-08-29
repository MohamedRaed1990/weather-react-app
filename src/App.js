import './App.css';
import {useEffect , useState} from "react";
import {createTheme, ThemeProvider} from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import Container from '@mui/material/Container';
import CloudIcon from '@mui/icons-material/Cloud';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';


import moment from "moment";
import "moment/min/locales";
import { useTranslation } from 'react-i18next';

import {useSelector,useDispatch} from "react-redux"

import { fetchWeather } from './weatherApiSlice';
moment.locale("ar");
const theme = createTheme ({
  typography : {
    fontFamily:["Cairo"],
  },
  palette: {
    primary: {
      main: '#616161',
    },
  }
})



function App() {
  
  const dispatch = useDispatch();

  const isloading = useSelector((state)=>{
    return state.weather.isloading;
  })

  const temp = useSelector((state)=>{
    return state.weather.weather;
  })

  const { t, i18n } = useTranslation();

  const [dateAndTime,setdateAndTime]=useState("");
  const [local,setlocal]=useState("ar");
  function handleTranslate(){
    if(local === "ar"){
      setlocal("en");
      i18n.changeLanguage("en");
        moment.locale("en");
    }else if (local === "en"){
      setlocal("ar");
      i18n.changeLanguage("ar");
        moment.locale("ar");
    }
    setdateAndTime(moment(Date.now()).subtract(1, 'h').format('Do MMMM YYYY   h:mm:ss a'));
  }
  useEffect(()=>{

    // dispatch(changeResult());
    console.log("dispatch from app")
    dispatch(fetchWeather());
    i18n.changeLanguage(local);
  },[i18n,local,dispatch]);
  useEffect(()=> {
    
    
    setdateAndTime(moment(Date.now()).subtract(1, 'h').format('Do MMMM YYYY   h:mm:ss a'));
// Make a request for a user with a given ID

  },[]);
  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Container maxWidth="sm" style={{backgroundColor:"blue",borderRadius:"15px",boxShadow:"0px 5px 5px black",padding:"20px"}}>
          
            
              <div style={{display:"flex" ,alignItems:"center"}} dir={local==="ar"?'rtl':'ltr'}>
                <Typography variant="h3" gutterBottom style={{fontWeight:"600"}}>
                  {t(temp.name)}
                </Typography>
                <Typography variant="h4" gutterBottom style={{marginRight:"20px"}}>
                  {dateAndTime}
                </Typography>
              </div>
              <hr/>
              <div style={{display:"flex", justifyContent:"space-around",alignItems:"center"}} dir={local==="ar"?'rtl':'ltr'}>
                
                <div >
                  
                    
                    <Typography variant="h1"  >
                      {isloading?<CircularProgress style={{color:"white"}}/> : ""}
                      {/* {temp.number} */}
                      {temp.number}
                      <img src={temp.icon} alt=""/>
                    </Typography>
                    
                  <div>
                    <Typography variant="h6" >
                      {t(temp.description)}
                    </Typography>
                  </div> 
                  <div style={{display:"flex" ,alignItems:"center"}} dir={local==="ar"?'rtl':'ltr'}>
                    <h5>{t("maximum temperature")} : {temp.max}</h5>
                    <h5 style={{margin:"0px 5px"}}>|</h5>
                    <h5>{t("minimum temperature")} : {temp.min}</h5>
                  </div>
                </div>
                  
                  
                  <CloudIcon style={{fontSize:"200px"}}/>
                  
              </div>
              
        </Container>
        <Container maxWidth="sm" style={{ justifyContent:"start",display:"flex",marginTop:"20px"}}>
          <Button variant="text" style={{color:"white"}} onClick={handleTranslate}>
            {local==="en"? "Arabic":"إنجليزي"}
          </Button>
        </Container>
      </ThemeProvider>
    </div>
    
  );
}

export default App;
