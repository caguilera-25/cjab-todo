import { useState, useEffect } from "react";

function Clock() {
    const [hour, setHour] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setHour(new Date());
        }, 1000);
    
    return () => clearInterval(timer);
    }, []);

    return <p>Hora actual: {hour.toLocaleTimeString()}</p>
};

export default Clock;