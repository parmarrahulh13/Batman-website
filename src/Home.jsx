import { useState } from "react";
import "./Home.css";
import hero from "./assets/batman (2).png";
import reveal from "./assets/batman (1).png";

function Home() {

    const [position, setPosition] = useState({
        x: 0,
        y: 0
    });

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();

        setPosition({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        });
    };

    return (
        <div
            className="heroimage"
            onMouseMove={handleMouseMove}
        >

            {/* Second image - stays visible */}
            <img
                className="image-two"
                src={reveal}
                alt=""
            />

            {/* First image - revealed around cursor */}
            <img
                className="image-one"
                src={hero}
                alt=""
                style={{
                    clipPath: `circle(150px at ${position.x}px ${position.y}px)`
                }}
            />

        </div>
    );
}

export default Home;