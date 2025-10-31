import { useState } from 'react';

function App() {

  const [backgroundColor, setBackgroundColor] = useState('white');

      const changeColor = (color) => {
        setBackgroundColor(color);
      };

  return (
    <>
      <div style={{ backgroundColor: backgroundColor, minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div className="justify-content-center align-items-center">
            <div>
              <button onClick={() => changeColor('red')} style={{ backgroundColor: 'red' }} className='btn'>Red</button>
              <button onClick={() => changeColor('blue')} style={{ backgroundColor: 'blue' }} className='btn ms-1'>Blue</button>
              <button onClick={() => changeColor('green')} style={{ backgroundColor: 'green' }} className='btn ms-1'>Green</button>
              <button onClick={() => changeColor('yellow')} style={{ backgroundColor: 'yellow' }} className='btn ms-1'>Yellow</button>
              <button onClick={() => changeColor('purple')} style={{ backgroundColor: 'purple' }} className='btn ms-1'>Purple</button>
              <button onClick={() => changeColor('white')} style={{ backgroundColor: 'white', color: 'black' }} className='btn ms-1'>Reset</button>
            </div>
          </div>
        </div>
    </>
  )
}

export default App
