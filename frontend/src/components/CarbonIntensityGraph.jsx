import { useState, useEffect } from "react";
import {
    ResponsiveContainer, // A component used to create a respon. chart that adapts to different screen sizes
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
} from "recharts";
 
//without using API , i want to see how the chart looks so we use fakedata here
const fakeData = [ 
    { time: "14:00", intensity: 75 },
    { time: "16:00", intensity: 100 },
    { time: "18:00", intensity: 185 },
    { time: "20:00", intensity: 260 },
    { time: "22:00", intensity: 195 },
    { time: "00:00", intensity: 140 },
];



export default function LineGraph({postcode = "N1 4SL"}) {
    const [graphData , setgraphdata] = useState([]) // empty to store the data we extract from API
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadCarbonData() {
            try{
               const outwardCode = postcode.trim().split(" ")[0].toUpperCase(); // the postcode is in capital letter in api data 
               const ISOnow = new Date().toISOString();

               const response = await fetch(`https://api.carbonintensity.org.uk/regional/intensity/${ISOnow}/fw24h/postcode/${outwardCode}`);
                
               if (!response.ok) {
                throw new Error(`Could not find data for postcode "${outwardCode}"`);    
               }

               const data = await response.json(); // convert to JSON object


               const carbondata = data.data.data;
               console.log("API DATA for", outwardCode, carbondata) // want to look closer at the data.data
               // length of list is 48 objects 
               //object contain to&from data&time , 
               // intensity ( which is an object with forcast no. and index value : e.g "moderate")
               // generationmix : array of obecjts of different types of fuel and its perc

               // we want to map and alter the format of the API data so it's easier to use with components

               const formattedData = carbondata.map((interval) => {
                const fromDate = new Date(interval.from); // e.g Tue Dec 15 2026 17:00:00 GMT+0000 
                console.log("fromDate",fromDate);
                const timeString = fromDate.toLocaleTimeString('en-GB' , {
                    hour: '2-digit',
                    minute: '2-digit',
                });
                const DateString = fromDate.toLocaleDateString('en-GB')
                console.log(DateString);
                // changing the hour and min to 2 digits each . e.g 17:00 
                console.log(timeString); // need this for x-axis
                return{
                    time: timeString,
                    index: interval.intensity.index,
                    generationmix: interval.generationmix,
                    date: DateString,
                    intensity: interval.intensity.forecast,
                };
               });
               setgraphdata(formattedData);
               console.log(formattedData);

            }catch(err){
                console.error("ERROR:", err);
                setError(err.message);
            }
        }
    loadCarbonData()
    }
     , [postcode]);
    return (
        // parent div HAS to have a set height otherwise chart won't show
        <div style={{ width: "100%", height: "300px", background: "#00072D", padding: "20px" }}>
            <ResponsiveContainer width="100%" height="100%" >
                <LineChart data={fakeData} >
                    <XAxis dataKey="time" stroke= "#d2d2d2" />
                    <YAxis stroke= "#d2d2d2"  />
                    <Tooltip />
                    <Line type="monotone" dataKey="intensity" stroke="#084cea" strokeWidth={3} /> 
                </LineChart>
            </ResponsiveContainer >
        </div>
    );
}

