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

export default function LineGraph() {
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

