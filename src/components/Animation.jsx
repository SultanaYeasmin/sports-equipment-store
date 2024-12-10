import React from 'react';

import Lottie from "lottie-react";
import robot from "../animations/robot.json";


const Animation = () => {
   
   
    return (
        <div>
           <Lottie animationData={robot} loop={true} />;
        </div>
    );
};

export default Animation;