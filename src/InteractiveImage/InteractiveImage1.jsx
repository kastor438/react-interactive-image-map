//Packages
import React, { useState } from 'react';
//Styles
import './InteractiveImage1.css';

const InteractiveImage1 = () => {
    const [selectedSection, setSelectedSection] = useState(null);

    return (
        <div className='interactiveImage1Container'>
            <div className='interactiveImage1HeaderContainer'>
                <span className='interactiveImage1Header'>Interactive Image 1</span>
            </div>
            <div className='interactiveImage1ContentContainer'>
                <img className='interactiveImage1Image' src="/SplitImage-CroppedSelection/ship-01.png" alt="Interactive" />
                <img className='interactiveImage1Image' src="/SplitImage-CroppedSelection/ship-02.png" alt="Interactive" />
                <img className='interactiveImage1Image' src="/SplitImage-CroppedSelection/ship-03.png" alt="Interactive" />
                <img className='interactiveImage1Image' src="/SplitImage-CroppedSelection/ship-04.png" alt="Interactive" />
                <img className='interactiveImage1Image' src="/SplitImage-CroppedSelection/ship-05.png" alt="Interactive" />
                <img className='interactiveImage1Image' src="/SplitImage-CroppedSelection/ship-06.png" alt="Interactive" />
                <img className='interactiveImage1Image' src="/SplitImage-CroppedSelection/ship-07.png" alt="Interactive" />
                <img className='interactiveImage1Image' src="/SplitImage-CroppedSelection/ship-08.png" alt="Interactive" />
                <img className='interactiveImage1Image' src="/SplitImage-CroppedSelection/ship-09.png" alt="Interactive" />
                <img className='interactiveImage1Image' src="/SplitImage-CroppedSelection/ship-10.png" alt="Interactive" />
                <img className='interactiveImage1Image' src="/SplitImage-CroppedSelection/ship-11.png" alt="Interactive" />
                <img className='interactiveImage1Image' src="/SplitImage-CroppedSelection/ship-12.png" alt="Interactive" />
            </div>
        </div>
    );
};

export default InteractiveImage1;