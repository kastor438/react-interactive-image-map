//Packages
import React, { useState } from 'react';
//Styles
import './InteractiveImage2.css';

const InteractiveImage2 = () => {
    const [selectedSection, setSelectedSection] = useState(null);

    return (
        <div className='interactiveImage2Container'>
            <div className='interactiveImage2HeaderContainer'>
                <span className='interactiveImage2Header'>Interactive Image 2</span>
            </div>
            <div className='interactiveImage2ContentContainer'>
                <img className='interactiveImage2Image' src="/SplitImage-CroppedContent/ship-01.png" alt="Interactive" />
                <img className='interactiveImage2Image' src="/SplitImage-CroppedContent/ship-02.png" alt="Interactive" />
                <img className='interactiveImage2Image' src="/SplitImage-CroppedContent/ship-03.png" alt="Interactive" />
                <img className='interactiveImage2Image' src="/SplitImage-CroppedContent/ship-04.png" alt="Interactive" />
                <img className='interactiveImage2Image' src="/SplitImage-CroppedContent/ship-05.png" alt="Interactive" />
                <img className='interactiveImage2Image' src="/SplitImage-CroppedContent/ship-06.png" alt="Interactive" />
                <img className='interactiveImage2Image' src="/SplitImage-CroppedContent/ship-07.png" alt="Interactive" />
                <img className='interactiveImage2Image' src="/SplitImage-CroppedContent/ship-08.png" alt="Interactive" />
                <img className='interactiveImage2Image' src="/SplitImage-CroppedContent/ship-09.png" alt="Interactive" />
                <img className='interactiveImage2Image' src="/SplitImage-CroppedContent/ship-10.png" alt="Interactive" />
                <img className='interactiveImage2Image' src="/SplitImage-CroppedContent/ship-11.png" alt="Interactive" />
                <img className='interactiveImage2Image' src="/SplitImage-CroppedContent/ship-12.png" alt="Interactive" />
            </div>
        </div>
    );
};

export default InteractiveImage2;