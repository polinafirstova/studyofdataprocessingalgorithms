import { useEffect, useState } from "react";
import { VscFoldDown, VscFoldUp } from "react-icons/vsc";
import TooltipIcon from "./TooltipIcon";

export default function SpeedControl({ speed, setSpeed }) {
    const [speedText, setSpeedText] = useState(speed || 1)

    const handleIncreaseSpeed = () => {
        const newSpeed = Math.min(speed + 0.25, 4)
        setSpeed(newSpeed);
    };

    const handleDecreaseSpeed = () => {
        const newSpeed = Math.max(speed - 0.25, 0.25)
        setSpeed(newSpeed);
    };

    const formatSpeed = (speed) => {
        if (Number.isInteger(speed)) {
            setSpeedText(speed.toString() + 'x')
        } else {
            const formatted = speed.toFixed(2).replace('.', ',');
            setSpeedText(formatted.replace(/,00$/, '').replace(/0$/, '') + 'x')
        }
    }

    useEffect(() => {
        if (speed) {
            formatSpeed(speed)
        }
    }, [speed])

    return (
        <div className="flex flex-row justify-between self-center items-center w-[75px] h-[100%]">
            <TooltipIcon
                tooltipText='Уменьшить скорость'
                icon={<VscFoldDown className='stroke-1 rotate-90' size={14} />}
                onClick={handleDecreaseSpeed}
            />
            <TooltipIcon
                tooltipText='Текущая скорость'
                icon={<div className='cursor-default'>{speedText}</div>}
                onClick={() => { }}
            />
            <TooltipIcon
                tooltipText='Увеличить скорость'
                icon={<VscFoldUp className='stroke-1 rotate-90' size={14} />}
                onClick={handleIncreaseSpeed}
            />
        </div>
    )
}
