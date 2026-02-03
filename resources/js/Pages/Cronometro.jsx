import {useEffect, useRef, useState} from "react";

export default function Cronometro() {
    // useState() -> funciones que ya vienen disponibles para declarar la variable y el método que va a acorde con la variable
    const [minutos, set_minutos] = useState(0);
    const [segundos, set_segundos] = useState(0);
    const [milisegundos, set_milisegundos] = useState(0);
    const [labelStartStop, set_labelStartStop] = useState("Start");
    const [running, setRunning] = useState(false);

    const reset = () => {
        set_milisegundos(0);
        set_segundos(0);
        set_minutos(0);
        setRunning(false);
    }
    const format = (numero) => numero.toString().padStart(2, '0');

    //Se utilizara cuando se cambie el estado de running
    useEffect(() => {
        let idInterval;
        if (running) {
            set_labelStartStop("Stop");
            // 2 argumentos: una funcion que se ejecuta y otra cada cuanto tiempo lo voy a ejecutar
            idInterval = setInterval(() => {
                set_milisegundos((prev) => {
                    if (prev == 99) {
                        set_segundos((s => s+1));
                        return 0;
                    } else {
                        return prev + 1;
                    }
                })
            }, 10)
        } else {
            set_labelStartStop("Start");
        }
        return () => clearInterval(idInterval)
    }, [running]);


    const startStop = () => {
        setRunning((prev) => {
            // Cambiar el label
            // Poner a contar o parar el cronometro
            return !prev;
        })
        set_labelStartStop(() => {
            return labelStartStop === "Start" ? "Stop" : "Start";
        })
    }

    return (
        <>
            <div className="bg-base-200 flex min-h-screen items-center justify-center">
                <div className="card bg-base-100 w-96 p-8 shadow-xl">
                    {/* Display */}
                    <div className="mb-6 flex items-end justify-center gap-4">
                        <div className="bg-base-200 rounded-lg px-4 py-3 text-center">
                            <div className="font-mono text-4xl">
                                {format(minutos)}
                            </div>
                            <div className="text-xs opacity-60">MIN</div>
                        </div>

                        <div className="pb-4 font-mono text-3xl">:</div>

                        <div className="bg-base-200 rounded-lg px-4 py-3 text-center">
                            <div className="font-mono text-4xl">
                                {format(segundos)}
                            </div>
                            <div className="text-xs opacity-60">SEG</div>
                        </div>

                        <div className="pb-4 font-mono text-3xl">:</div>

                        <div className="bg-base-200 rounded-lg px-4 py-3 text-center">
                            <div className="font-mono text-2xl">
                                {format(milisegundos)}
                            </div>
                            <div className="text-xs opacity-60">MS</div>
                        </div>
                    </div>

                    {/* Botones */}
                    <div className="flex justify-center gap-4">
                        <button onClick={startStop} className="btn btn-primary">
                            {labelStartStop}
                        </button>
                        <button onClick={reset} className="btn btn-outline">
                            Reset
                        </button>
                    </div>
                </div>
            </div>

        </>
    );
}
