import "./CarbonGraph.css";

const band_styles = {
    "very low": { label: "Very Low", color:"#1FB5A0", text: "#052e16"},
    "low":{label:'Low', color: '#9BD35A' , text: "#1a2e05"},
    "moderate":{label:'Moderate', color: '#F5C842', text: "#1c1917" },
    "high":{label:'High', color: '#F28C38', text: "#ffffff" },
    "very high":{label:'Very high', color: '#B0306F', text: "#ffffff" },
}

const fuel_colours = {
    biomass: "#16a34a",
    coal: "#404040" ,
    imports: "#f472b6",
    gas: "#737373",
    nuclear: "#7c3aed",
    other: "#a3a3a3",
    hydro:"#06b6d4",
    solar:"#facc15",
    wind:"#2563eb",  
}


export default function CustomTooltip({active, payload}) {
    if (!active || !payload || !payload.length) return null;

    const data = payload[0].payload // gets the half-hour object at the specific point they hover over with mouse
    const band = band_styles[data.index?.toLowerCase()] // we're trying to look through the payload and if matches returns the band style object
    // {time: "18:00", fullLabel: "Today, 18:00 · forecast", intensity: 112, index: "moderate",  generationmix: [...]}

    const Sortedmix = [...data.generationmix].sort((a,b) => b.perc - a.perc);
    console.log(Sortedmix);
    const Highestfour = Sortedmix.slice(0, 4);


    return (
        <div className="carbon-tooltip">
            <div className="tooltip-label" >
                {data.tooltipLabel}
            </div>

            <div className="tooltip-intensity-row" >
                <span className="tooltip=intensity-value">{data.intensity}</span>
                <span className="tooltip=intensity-unit">gCO₂/kWh</span>
            </div>

            <div className="tooltip-index-row" style = {{ backgroundColor: band.color, color: band.text, borderRadius: 2, textAlign: "center", width: "100px"}}>
                {band.label}
            </div>

            <div className = "tooltip-mix-bar" style = {{display: "flex", height: "10px", borderRadius: "4px" ,overflow: "hidden", gap: "2px", marginTop: "12px"}}>
                {Sortedmix.map((fuel) => (
                    <div key={fuel.fuel} style={{ width: `${fuel.perc}%`, backgroundColor: fuel_colours[fuel.fuel.toLowerCase()] }}
                    />
                ))}
            </div>

            <div className="tooltip-mix-breakdown">
                {Highestfour.map((fuel) => (
                    <div key={fuel.fuel} className="tooltip-fuel-row">
                        <div className="tooltip-fuel-label">
                            <span className="tooltip-fuel-bar" style={{backgroundColor: fuel_colours[fuel.fuel.toLowerCase()]}}/>
                            <span className="tooltip-fuel-name">{fuel.fuel}</span>
                        </div>
                        <span className="tooltip-fuel-perc">{fuel.perc}%</span>
                    </div>
                ))}

            </div>
            
        </div>
    )
}