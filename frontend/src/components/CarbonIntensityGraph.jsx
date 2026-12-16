import { useState, useEffect } from "react";
import CustomTooltip from "./CustomTooltip";
import {
    ResponsiveContainer, // A component used to create a respon. chart that adapts to different screen sizes
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
} from "recharts";
 



export default function LineGraph({postcode = "N1 4SL"}) {
    const [graphData , setgraphdata] = useState([]) // empty to store the data we extract from API
    const [error, setError] = useState("");
    const [regionName, SetRegionName] = useState("");


    useEffect(() => {
        async function loadCarbonData() {
            try{
               const outwardCode = postcode.trim().split(" ")[0].toUpperCase(); // the postcode is in capital letter in api data 
               const ISOnow = new Date().toISOString();

               const response = await fetch(`https://api.carbonintensity.org.uk/regional/intensity/${ISOnow}/fw48h/postcode/${outwardCode}`);
                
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
                const today = new Date();
                const isToday = fromDate.getDate() === today.getDate(); 
                const dayLabel = isToday ? "Today" : "Tomorrow"; //label for tooltip to say today or tomorrow
                return{
                    time: timeString,
                    tooltipLabel: `${dayLabel}, ${timeString} | forecast`,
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
     , [postcode]); // dependency array
    return (
        // parent div HAS to have a set height otherwise chart won't show
        <div style={{ width: "100%", height: "500px", background: "#00072D", padding: "20px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "18px", marginBottom: "16px" }}>
                {[
                    {label:'very low', color: '#1FB5A0' },
                    {label:'low', color: '#9BD35A' },
                    {label:'moderate', color: '#F5C842' },
                    {label:'high', color: '#F28C38' },
                    {label:'very high', color: '#B0306F' },
                ].map((item) => (
                    <div key={item.label} style={{ color: "white", display: "flex", alignItems: "center", gap: "6px" }}>
                        <span style={{ width: 10, height: 10, borderRadius: 2, backgroundColor: item.color , display: "inline-block", marginLeft: "11px" }} />
                        <span>{item.label}</span>
                    </div>
                ) )}
            </div>
            <ResponsiveContainer width="100%" height="90%" >
                <LineChart data={graphData} >
                    <XAxis dataKey="time" stroke= "#d2d2d2" interval={6}  />
                    <YAxis stroke= "#d2d2d2"  />
                    <Tooltip content={<CustomTooltip />}  />
                    <Line type="monotone" dataKey="intensity" stroke="#084cea" strokeWidth={3} dot={false} /> 
                </LineChart>
            </ResponsiveContainer >
        </div>
    );
}

