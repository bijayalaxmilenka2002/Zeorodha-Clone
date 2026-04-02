import React from 'react';

function  NotFound() {
    return (
        <div className = 'container p-5 '>
            <div className='row text-center mb-3'>
                <h1 className = 'mt-5'>404 Not Found</h1>
                <p className='text-muted mt-3'> Sorry The Page You are looking for doesnot Exist.</p>
            </div>
        </div>
     );
}

export default NotFound;