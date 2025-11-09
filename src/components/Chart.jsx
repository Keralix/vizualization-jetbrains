import { BarChart, CartesianGrid, Tooltip, XAxis, YAxis,Bar,Rectangle, Legend } from "recharts";

const CustomTooltip=({ active,payload,label })=>{
    if(active&&payload&&payload.length){
        return( 
            <div className="flex justify-center bg-gray-50 dark:bg-gray-700 flex-col min-w-30 p-2">
                <div className="text-xl">{label}</div>
                <div className="flex justify-between text-[#22c55e]"><p className="ml-2 ">Easy:</p><p className="mr-1">{payload[0].value}</p></div>
                <div className="flex justify-between text-[#eab308]"><p className="ml-2 ">Medium:</p><p className="mr-1">{payload[1].value}</p></div>
                <div className="flex justify-between text-[#ef4444]"><p className="ml-2 ">Hard:</p><p className="mr-1">{payload[2].value}</p></div>
                <div className="flex justify-between"><p className="ml-2">Total:</p><p className="mr-1">{payload[0].value + payload[1].value+payload[2].value}</p></div>
            </div>
        )
    }
   return null;
}

export default function Chart({data}){

    return(
        
        <div className="flex justify-center p-10 mx-auto">
            <BarChart style={{ width: '100%', maxWidth: '80%', maxHeight: '70vh', aspectRatio: 1.618 }} margin={{ bottom: 40 }} p responsive data={data} >
                <CartesianGrid strokeDasharray="3 3"/>
                <XAxis dataKey="name"interval={0} angle={-30}textAnchor="end"   height={100}   
                    tick={(props) => {
                        const { x, y, payload } = props;
                        const parts = payload.value.split(/:|&/gm);
                        return (
                        <text
                            x={x}
                            y={y + 10}
                            textAnchor="end"
                            fill="white"
                            fontSize={11}
                            transform={`rotate(-60, ${x}, ${y})`}
                        >
                            {parts.map((line, index) => (
                            <tspan x={x} dy={index === 0 ? 0 : 12} key={index}>
                                {line}
                            </tspan>
                            ))}
                        </text>
                        );  }}/>
                <YAxis width="auto" domain={[0,12]}/>
                <Tooltip  content={<CustomTooltip/>} isAnimationActive={false} cursor={false} />
                <Bar dataKey="easy" stackId={data.length > 1 ? "a" : undefined} fill="#22c55e" activeBar={false} />
                <Bar dataKey="medium" stackId={data.length > 1 ? "a" : undefined}  fill="#eab308" activeBar={false}/>
                <Bar dataKey="hard" stackId={data.length > 1 ? "a" : undefined}  fill="#ef4444" activeBar={false}/>
                <Legend/>
            </BarChart> 
        </div>

    )
}