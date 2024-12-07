import React from 'react';

const Loader = () => {
    return (
        <div className="text-center text-info">
            <span className="loading loading-dots loading-xs mx-10"></span>
            <span className="loading loading-dots loading-sm"></span>
            <span className="loading loading-dots loading-md mx-10"></span>
            <span className="loading loading-dots loading-lg"></span>
        </div>
    );
};

export default Loader;