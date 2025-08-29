import {createSlice,createAsyncThunk} from "@reduxjs/toolkit"
import axios from "axios";
export const fetchWeather = createAsyncThunk("weatherApi/fetchWeather",async()=>{
        const response = await axios.get('https://api.openweathermap.org/data/2.5/weather?lat=29.95&lon=30.92&appid=deb0f8cb668cfdd774d20761bcf5664e',
        //   {   
        //       cancelToken: new axios.CancelToken((c)=>{
        //             cancelAxios=c;
        //         }),
        //   }
        );
        // .then(function (response) {



        // handle success
        const responseTemp = Math.round(response.data.main.temp-272.15);
        const max = Math.round(response.data.main.temp_max-272.15);
        const min = Math.round(response.data.main.temp_min-272.15);
        const description = response.data.weather[0].description;
        const cityName = response.data.name;
        const responseIcon = response.data.weather[0].icon; 
        console.log(response);
    
        // setTemp({number:responseTemp,
        //   max:max,
        //   min:min,
        //   description:description,
        //   name:cityName,
        //   icon:`https://openweathermap.org/img/wn/${responseIcon}@2x.png`
        
       
        return {number:responseTemp,max,min,description,name:cityName,icon:`https://openweathermap.org/img/wn/${responseIcon}@2x.png`}
       
      
});
const weatherApiSlice = createSlice({
    name : "weatherApiSlice",
    initialState: {
        result :"empty",
        weather :{},
        isloading:false,
    },
    reducers:{
        changeResult:(state,action)=>{
            state.result = "changed";
        },
    },
    extraReducers(builder){
        builder.addCase(fetchWeather.pending,(state,action)=>{ //"weatherApi/fetchWeather/pending"
            state.isloading= true;
        }).addCase(fetchWeather.fulfilled,(state,action)=>{ //"weatherApi/fetchWeather/fulfilled"
            state.isloading= false;
            console.log("++++++++");
            console.log(state,action);
            state.weather=action.payload;
    }).addCase(fetchWeather.rejected,(state,action)=>{ //"weatherApi/fetchWeather/rejected"
            state.isloading= false;
    });
},
});

export const {changeResult} = weatherApiSlice.actions;
export default weatherApiSlice.reducer;